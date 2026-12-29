# Analyse und Designrichtung: Steffisrat

Stand: 29.12.2026. Phasen 1 bis 3 des Skills `individualize-web`. Stand vor dem Umbau.

> **Umgesetzt auf dem Branch `design/roter-faden`, abweichend vom Vorschlag unten:** Die Inhalte bleiben unverändert, nur der
> §-11-Hinweis heißt jetzt „Erlaubnis nach § 11 TierSchG“. Die Leine ist rot statt lederbraun; die Farben stammen aus dem
> Wiesenfoto: Rot (Shirt), Senfgelb (Jacke), Schwarz-Weiß (Hunde). Schriften: Schibsted Grotesk und Literata.
> Die Teilstücke der Leine zeichnet `src/components/ui/Leash.tsx`.

Geprüft: Live-Startseite bei 1440 × 900 und 390 × 844, übrige Seiten im Quellcode.

## 1. Bestand, der beim Umbau erhalten bleibt

**Seiten:** `/`, `/ueber-mich`, `/trainingsangebote`, `/anfrage`, `/faq`, `/kontakt`, `/feedback` (noindex, nur im
Footer), `/impressum`, `/datenschutz`, 404, Sitemap, robots.txt.

**Funktionen**
- Links `/anfrage?angebot=<id>` wählen das Angebot vor; „Seminare“ führt extern zur Hundeteamschule.
- Anfrageformular in drei Schritten: Angebot, Zeit (Tage, Tageszeiten, Start, Hinweis), Angaben zu Mensch und Hund
  samt Zusatzfragen je Angebot. Dazu Einwilligung, Live-Vorschau der E-Mail und die Bestätigungsseite.
- Kontaktformular, Feedbackformular mit Sternen, Versandweiche in `src/config/hosting.ts`, Spamschutz.
- Bewertungen: Karussell mit Pfeilen, Punkten, Tastatur und Wischen; Durchschnitte werden berechnet; Prüfhinweis.
- FAQ mit `<details>`, Mobilmenü mit Escape und Scroll-Sperre.

**Zugänglichkeit und SEO:** Skip-Link, Landmarken, `aria-labelledby` je Abschnitt, Fehlermeldungen mit `role="alert"`,
sichtbarer Fokus, `prefers-reduced-motion`, eine H1 je Seite, Metadaten, JSON-LD (LocalBusiness, WebSite, FAQPage).

**Überschriften der Startseite:** 1 × H1, 6 × H2, 10 × H3.
**Maße der Startseite:** 7.635 px hoch auf dem Desktop, 12.552 px auf dem Handy. Kein seitliches Scrollen.

## 2. Vergleich

| Bereich | Befund | Urteil |
| --- | --- | --- |
| Bleistiftzeichnung von Elli und Milla | Unverwechselbar, aber nur 48 bis 52 px groß im Logo zu sehen | behalten, groß machen |
| Texte zu Elli („die Ruhe in mir“) und Milla („wie das Feuer“) | Stärkste Texte der Website, erst weit unten auf „Über mich“ | behalten, nach vorn |
| „Vielleicht hast du schon alles versucht“ | Konkrete Alltagsszenen, beginnt mit „Die Leine ist angespannt.“ | behalten, zum Einstieg machen |
| Offene Preise, Anfrage ohne Kalender | Ehrlich und ungewöhnlich praktisch | behalten |
| Wiesenfoto mit beiden Hunden | Echt, zeigt Arbeitskleidung und Lederleine | behalten, größer zeigen |
| Creme + Salbeigrün + Cormorant kursiv + Inter | Das derzeit häufigste „warm und natürlich“-Schema | ändern |
| Hero: Text links, rundes Foto rechts, zwei Pillen-Buttons | Wolf's Instinkte (Göppingen) hat denselben Aufbau, ebenfalls in Grün | ändern |
| Sechs gleiche Karten mit Icon im Kreis und Häkchen | Standardbaustein; auf dem Handy allein 2.525 px | ändern |
| Drei gleiche Angebotskarten mit 01 / 02 / 03 | Die Nummern bedeuten nichts, es gibt keine Reihenfolge | ändern |
| Weichgezeichnete Farbflecken (5 ×), gesperrte Mini-Überschriften | Dekoration ohne Aussage | entfernen |
| Fast alles rund: 30 × `rounded-full`, 29 × große Radien | Keine Form hebt sich ab | reduzieren |
| Grünes Zitatband und grüne Abschlussbox | Zwei ähnliche Blöcke kurz nacheinander | einen streichen |

Die Hundeteamschule Anita Balser tritt in Violett, mit Schreibschrift und stimmungsvollen Hundefotos auf. Steffi sollte sich
fachlich darauf beziehen, optisch aber eigenständig bleiben.

**Der eigene Ansatz:** Mitbewerber zeigen das fertige, harmonische Team. Steffisrat kann den Weg dorthin zeigen, von der
gespannten zur lockeren Leine. Motiv, Text und Foto dafür sind bereits vorhanden.

## 3. Inhaltliche Funde

1. **§ 11:** Im Hero steht „Geprüft nach §11 TSchG“. Die gebräuchliche Abkürzung ist **TierSchG**, und laut Impressum liegt
   eine *Erlaubnis* vor. Vorschlag: „Erlaubnis nach § 11 TierSchG“.
2. **Kostenloses Erstgespräch (ca. 10 Minuten)** steht nur in der FAQ. Es ist der leichteste erste Schritt und gehört in den Hero.
3. **„Ein Tag, der viel bewegt“:** Der Einzelintensivtag dauert 3 Stunden, der Gruppenintensivtag 4. Die Überschrift weckt
   eine andere Erwartung.
4. **„HTS“, „INT“ und „GINT“** sind auf der Startseite nicht erklärt.
5. **Hero-Foto:** Die Datei ist nur 615 px breit und wirkt auf scharfen Displays weich. Für das Vorschaubild beim Teilen gilt dasselbe.
6. **Handy:** Der erste Button beginnt bei 772 px, das erste Foto bei 982 px, also unterhalb des ersten Bildschirms.
7. **Kontrast:** Die Ziffern 01 bis 03 auf „Über mich“ erreichen 4,1 : 1 (Ziel 4,5 : 1).
8. **Die sechs Grundbedürfnisse** stehen auf drei Seiten.

## 4. Designrichtung

**Leitgedanke:** Eine gezeichnete Leine führt durch die Startseite, oben straff, unten locker.

### Farben (fünf, mehr nicht)

| Name | Wert | Herkunft | Einsatz | Kontrast auf Papier |
| --- | --- | --- | --- | --- |
| Papier | `#F7F8F5` | Zeichenpapier | Hintergrund | – |
| Graphit | `#1E2220` | Bleistiftzeichnung, Fell | Text, dunkle Fläche, Hauptbutton | 15,1 : 1 |
| Grau | `#555C57` | Schraffur | Nebentext | 6,5 : 1 |
| Wiese | `#2C5A33` | Foto | Links, Fokus, Auswahl | 7,5 : 1 |
| Leder | `#8A4B22` | Führleine im Foto | nur die Leine und die Sterne | 6,3 : 1 |

Farbe kommt vor allem aus den Fotos. Keine Verläufe, keine Farbflecken, keine Schatten auf ruhenden Flächen.

### Schrift
- **Schibsted Grotesk** (600/700) für Überschriften, Navigation, Preise und Formulare: klar und direkt.
- **Literata** (400/400 kursiv) für alles, was Steffi in der Ich-Form sagt: liest sich wie ein Brief.
- Größen im Verhältnis 1,25 ab 18 px; H1 bis 72 px auf dem Desktop, 40 px auf dem Handy.
- Keine Mini-Überschriften in gesperrten Großbuchstaben, kein einzelnes kursives Wort in Überschriften.
- Beide über `next/font` selbst gehostet. Umlaute und „ß“ im Entwurf prüfen.

### Aufbau der Startseite
1. **Einstieg:** „Die Leine ist angespannt.“ groß, darunter der Satz „Du machst nichts falsch.“ Das Wiesenfoto randlos. „Hundetraining in
   Ebersbach an der Fils“ steht in der H1 oder direkt daran. Ein Hauptbutton „Termin anfragen“, daneben die Telefonnummer mit „10 Minuten,
   kostenlos“. Die Erlaubnis nach § 11 als Textzeile mit Haken.
2. **Alltag und Ansatz:** eine schmale Textspalte statt Text plus Box. Hier lockert sich die Leine.
3. **Elli und Milla:** die Zeichnung groß, die beiden Charaktertexte links und rechts. Der heutige
   Teaser „Über mich“ geht in diesem Abschnitt auf.
4. **Angebote als Preisliste:** Zeilen mit Name, für wen, Dauer, Preis, Anfragen. Der Intensivtag ist hervorgehoben.
5. **Grundbedürfnisse:** sechs Zeilen als kompakte Liste, ausführlich nur auf „Trainingsangebote“.
6. **Stimmen:** ein Zitat groß, Gesamtwert als eine Zeile. Karussell und Berechnung bleiben.
7. **Abschluss:** Die Leine endet locker am Anfrage-Button. Das grüne Zitatband entfällt, der Leitsatz wandert zu „Über mich“.

### Rhythmus und Form
- Raster mit 12 Spalten; Text bewusst links versetzt, Fotos dürfen bis an den Rand. Höchstens ein zentrierter Abschnitt.
- Abstände wechseln zwischen 64, 96 und 160 px statt überall 112 px.
- Radius 4 px für Felder und Buttons, 0 für Fotos. Rund bleibt nur das Logo.
- Ziel auf dem Handy: Startseite unter 8.000 px, erstes Foto und Hauptbutton im ersten Bildschirm.

### Bewegung
- Nur die Leine bewegt sich: Sie zeichnet sich beim Scrollen. Ohne Unterstützung oder bei `prefers-reduced-motion` ist sie einfach da.
- Das Einblenden der Abschnitte und das Anheben der Karten entfallen. Hover ändert nur Farbe oder Unterstreichung.

## 5. Annahmen und Risiken
- Name, Logo, Du-Ansprache und Steffis eigene Texte bleiben. Neue Sätze sind Vorschläge und brauchen Steffis Freigabe.
- Die Zeichnung liegt nur mit 320 × 320 px vor. Für die große Darstellung wird eine Datei mit mindestens 1.600 px gebraucht.
- Die Leine darf nie Text kreuzen und ist für Screenreader unsichtbar.
- Die H1 muss „Hundetraining“ und den Ort weiter enthalten, sonst leidet die Auffindbarkeit.
- Der regionale Vergleich beruht auf einem Mitbewerber und der Hundeteamschule, er ist keine Marktanalyse.

## 6. Reihenfolge für den Umbau
1. Eigener Branch, damit die Live-Seite unverändert bleibt (jeder Push auf `main` veröffentlicht).
2. Farben, Schriften, Radien, Buttons; danach die Startseite.
3. Freigabe der Startseite auf Desktop und Handy.
4. Unterseiten, zuletzt die Formulare (nur Aussehen, keine Logik).
5. Prüfung gegen Abschnitt 1: Formulare, Tastatur, Kontrast, Überlauf, `npm run check`.
