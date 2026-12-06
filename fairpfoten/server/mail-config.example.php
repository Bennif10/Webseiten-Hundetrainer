<?php
/**
 * Vorlage. Auf dem Webspace als `mail-config.php` EINE EBENE ÜBER dem
 * Webverzeichnis ablegen und dort ausfüllen. Niemals ins Git-Repository.
 */
return [
    'origins' => ['https://www.steffisrat-hundetraining.de'],
    // Lange Zufallszeichenfolge (mind. 32 Zeichen) für die Missbrauchsbremse
    'rate_secret' => 'HIER-ZUFALLSWERT-EINTRAGEN',
    'smtp' => [
        'host' => 'smtp.beispiel-hoster.de',
        'port' => 465, // SSL/TLS
        'user' => 'anfrage@steffisrat-hundetraining.de',
        'password' => 'HIER-POSTFACH-PASSWORT',
        'from' => 'anfrage@steffisrat-hundetraining.de',
        'to' => 'steffi@hundeteamschule.de',
    ],
];
