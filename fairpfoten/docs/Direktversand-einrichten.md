# Direktversand einrichten (deutscher Webspace)

Bis alle Schritte erledigt sind, läuft die Website unverändert über GitHub Pages und öffnet das E-Mail-Programm.
Passwörter nie in Git, Chat oder E-Mail – nur direkt beim Hoster eintragen.

## 1. Webspace buchen
- [ ] Apache mit **PHP 8.1 oder neuer** (Erweiterungen `mbstring`, `openssl`), Server in Deutschland
- [ ] SSL-Zertifikat für `www.steffisrat-hundetraining.de` und `steffisrat-hundetraining.de`
- [ ] Postfach, SMTP über SSL/TLS auf Port 465, ausgehende Verbindungen aus PHP erlaubt
- [ ] **Auftragsverarbeitungsvertrag** abschließen
- [ ] Vertragspartner klären: verantwortlich für die Website ist Stefanie Rathmer

## 2. Postfach
- [ ] `anfrage@steffisrat-hundetraining.de` anlegen, dafür bei INWX die MX-, SPF- und DKIM-Einträge des Hosters setzen
- [ ] Steffi bestätigt `steffi@hundeteamschule.de` als Empfänger
- [ ] Im Postfach keine „Gesendet“-Kopien aufbewahren

## 3. Zugangsdaten auf dem Webspace
- [ ] `server/mail-config.example.php` als `mail-config.php` **eine Ebene über** dem Webverzeichnis ablegen und ausfüllen
- [ ] `rate_secret`: lange Zufallszeichenfolge (mindestens 32 Zeichen)

## 4. Website bauen und hochladen
- [ ] `src/config/hosting.ts` → `webspaceProvider` ausfüllen (Firma, Anschrift, Datenschutz-Link, Log-Dauer)
- [ ] Datum `LAST_UPDATED` in `src/app/datenschutz/page.tsx` anpassen, Text rechtlich prüfen lassen
- [ ] `npm run build:webspace`, dann den Inhalt von `out/` **inklusive `.htaccess`** per SFTP hochladen

## 5. Testen, bevor die Domain umzieht
Das Skript nimmt nur Anfragen von `https://www.steffisrat-hundetraining.de` an, und `.htaccess` leitet dorthin weiter.
Vor dem Umzug deshalb auf dem eigenen PC per `hosts`-Datei auf den neuen Server zeigen und prüfen:
- [ ] Alle Seiten, 404-Seite, Bilder
- [ ] Anfrage und Kontakt kommen bei Steffi an (auch Spam-Ordner), „Antworten“ geht an den Anfragenden
- [ ] `https://www.steffisrat-hundetraining.de/mail-config.php` ist nicht erreichbar

## 6. Domain umstellen (INWX)
- [ ] A-/AAAA-Einträge und `www` auf den Webspace zeigen lassen
- [ ] `google-site-verification` **behalten**, MX/SPF/DKIM nicht überschreiben
- [ ] GitHub: Pages-Domain entfernen und den Deploy-Workflow deaktivieren

## Was der Server speichert
Keine Formularinhalte. Nur die Missbrauchsbremse legt einen HMAC der IP-Adresse mit Uhrzeit ab (1 Stunde gültig,
höchstens 5 Anfragen pro Stunde und IP, 40 insgesamt). Die E-Mail selbst liegt in Steffis Postfach: Erledigte
Anfragen regelmäßig löschen.

Auch das Feedbackformular sendet direkt. Wer der Veröffentlichung zustimmt, gibt dafür eine E-Mail-Adresse an: Die
Feedback-E-Mails mit Zustimmung aufbewahren, solange die Bewertung online ist. Sie sind der Nachweis für Echtheit und
Einwilligung.
