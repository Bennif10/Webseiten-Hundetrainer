<?php
/**
 * Nimmt Anfragen aus dem Anfrage- und Kontaktformular entgegen und leitet sie
 * per SMTP an eine FESTE Empfängeradresse weiter.
 *
 * Datenschutz: keine Datenbank, keine Datei und kein Log mit Formularinhalten.
 * Nur für die Missbrauchsbremse wird ein HMAC der IP-Adresse mit Zeitstempel
 * abgelegt (1 Stunde gültig, beim nächsten Aufruf danach gelöscht).
 *
 * Zugangsdaten: siehe server/mail-config.example.php
 */
declare(strict_types=1);

ini_set('display_errors', '0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

const MAX_BYTES = 20000;
const MAX_PER_HOUR_PER_IP = 5;
const MAX_PER_HOUR_TOTAL = 40;

function respond(int $status, string $code): never
{
    http_response_code($status);
    echo json_encode(['ok' => $status === 200, 'code' => $code]);
    exit;
}

/** Liest die Konfiguration, bevorzugt außerhalb des öffentlich erreichbaren Ordners. */
function load_config(): array
{
    $candidates = [
        getenv('FAIRPFOTEN_MAIL_CONFIG') ?: '',
        dirname(__DIR__, 2) . '/mail-config.php', // eine Ebene über dem Webverzeichnis
        __DIR__ . '/mail-config.php',             // Notlösung, per .htaccess gesperrt
    ];
    foreach ($candidates as $file) {
        if ($file !== '' && is_file($file)) {
            $config = require $file;
            if (is_array($config)) {
                return $config;
            }
        }
    }
    error_log('anfrage.php: mail-config.php fehlt');
    respond(500, 'config');
}

/** true = erlaubt. Speichert nur HMAC + Zeitstempel, nie die IP-Adresse selbst. */
function rate_limit_ok(string $secret): bool
{
    $file = sys_get_temp_dir() . '/fairpfoten-' . substr(hash('sha256', $secret), 0, 16) . '.json';
    $handle = @fopen($file, 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        error_log('anfrage.php: Missbrauchsbremse nicht verfuegbar');
        return true;
    }
    @chmod($file, 0600);
    $now = time();
    $entries = json_decode(stream_get_contents($handle) ?: '[]', true);
    $entries = array_values(array_filter(
        is_array($entries) ? $entries : [],
        static fn ($e) => is_array($e) && ($e[1] ?? 0) > $now - 3600
    ));
    $key = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $secret);
    $own = count(array_filter($entries, static fn ($e) => $e[0] === $key));
    $allowed = $own < MAX_PER_HOUR_PER_IP && count($entries) < MAX_PER_HOUR_TOTAL;
    if ($allowed) {
        $entries[] = [$key, $now];
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($entries));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);
    return $allowed;
}

/** Liefert bei Fehlern eine kurze technische Stufe OHNE personenbezogene Daten, sonst null. */
function smtp_send(array $c, string $replyTo, string $subject, string $body): ?string
{
    $scheme = ($c['insecure_test'] ?? false) ? 'tcp' : 'ssl';
    $context = stream_context_create(['ssl' => [
        'verify_peer' => true,
        'verify_peer_name' => true,
        'peer_name' => $c['host'],
    ]]);
    $s = @stream_socket_client("$scheme://{$c['host']}:{$c['port']}", $no, $err, 10, STREAM_CLIENT_CONNECT, $context);
    if ($s === false) {
        return 'connect';
    }
    stream_set_timeout($s, 10);

    $read = static function () use ($s): int {
        do {
            $line = fgets($s, 1024);
            if ($line === false) {
                return 0;
            }
        } while (isset($line[3]) && $line[3] === '-');
        return (int) substr($line, 0, 3);
    };
    $cmd = static function (string $line, array $expect) use ($s, $read): bool {
        fwrite($s, $line . "\r\n");
        return in_array($read(), $expect, true);
    };

    $domain = substr(strrchr($c['from'], '@'), 1);
    $fail = static function (string $stage) use ($s): string {
        fclose($s);
        return $stage;
    };

    if ($read() !== 220) return $fail('greeting');
    if (!$cmd("EHLO $domain", [250])) return $fail('ehlo');
    if (($c['user'] ?? '') !== '') {
        if (!$cmd('AUTH LOGIN', [334])) return $fail('auth');
        if (!$cmd(base64_encode($c['user']), [334])) return $fail('auth-user');
        if (!$cmd(base64_encode($c['password']), [235])) return $fail('auth-password');
    }
    if (!$cmd("MAIL FROM:<{$c['from']}>", [250])) return $fail('from');
    if (!$cmd("RCPT TO:<{$c['to']}>", [250, 251])) return $fail('rcpt');
    if (!$cmd('DATA', [354])) return $fail('data');

    $message = implode("\r\n", [
        'Date: ' . date(DATE_RFC2822),
        "From: Steffis Rat Website <{$c['from']}>",
        "To: <{$c['to']}>",
        "Reply-To: <$replyTo>",
        // Mehrere encoded-words, damit keine Kopfzeile zu lang wird
        'Subject: ' . mb_encode_mimeheader($subject, 'UTF-8', 'B', "\r\n", 9),
        'Message-ID: <' . bin2hex(random_bytes(16)) . "@$domain>",
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        // base64-Zeilen beginnen nie mit einem Punkt – kein Dot-Stuffing nötig
        rtrim(chunk_split(base64_encode($body), 76, "\r\n")),
    ]);
    if (!$cmd($message . "\r\n.", [250])) return $fail('message');
    $cmd('QUIT', [221]);
    fclose($s);
    return null;
}

/* ---------- Ablauf ---------- */

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, 'method');
}
$config = load_config();
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', $config['origins'], true)) {
    respond(403, 'origin');
}
if (!str_starts_with(strtolower($_SERVER['CONTENT_TYPE'] ?? ''), 'application/json')) {
    respond(415, 'type');
}
$raw = file_get_contents('php://input', false, null, 0, MAX_BYTES + 1);
if ($raw === false || strlen($raw) > MAX_BYTES) {
    respond(413, 'size');
}
$data = json_decode($raw, true, 4);
if (!is_array($data)) {
    respond(400, 'json');
}
foreach (['replyTo', 'subject', 'body'] as $field) {
    if (!is_string($data[$field] ?? null)) {
        respond(422, 'fields');
    }
}
if (($data['website'] ?? '') !== '') { // unsichtbares Feld, das nur Bots ausfüllen
    respond(422, 'spam');
}
$replyTo = trim($data['replyTo']);
$subject = trim((string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $data['subject']));
$body = trim(str_replace(["\r\n", "\r"], "\n", $data['body']));
if (strlen($replyTo) > 254 || filter_var($replyTo, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, 'email');
}
if ($subject === '' || mb_strlen($subject) > 200 || $body === '' || mb_strlen($body) > 8000) {
    respond(422, 'length');
}
if (!rate_limit_ok($config['rate_secret'])) {
    respond(429, 'rate');
}
$error = smtp_send($config['smtp'], $replyTo, $subject, str_replace("\n", "\r\n", $body));
if ($error !== null) {
    error_log("anfrage.php: SMTP-Stufe $error fehlgeschlagen");
    respond(502, 'smtp');
}
respond(200, 'sent');
