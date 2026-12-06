# Steffis Rat Hundetraining – Website (Ordner `fairpfoten/`)

Website für **Fairpfoten Hundetraining – mit Herz und Haltung.**
Moderner, ruhiger Auftritt als Personal Brand mit Anfrageformular, das eine fertige E-Mail vorbereitet.

- **Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Lucide React · ESLint 9
- **Seiten:** Start, Über mich, Trainingsangebote, Anfrage, FAQ, Kontakt, Impressum, Datenschutz
- **Datenschutz:** keine Cookies, kein Tracking, Schriften selbst gehostet, keine externen Requests zur Laufzeit

> **Inhaltliche Grundlage** ist das Plakat „Was Hunde für ein gutes Leben brauchen“
> (`docs/referenz-plakat.jpg`). Alle darüber hinausgehenden Informationen fehlen noch
> und sind als **Platzhalter** gekennzeichnet (siehe [Offene Informationen](#offene-informationen)).

---

## Voraussetzungen

- [Node.js](https://nodejs.org) **20.9 oder neuer** (getestet mit Node 26)
- npm (wird mit Node.js installiert)
- optional: Git

## Installation & Start

```bash
npm install
```

```bash
npm run dev
```

Danach im Browser <http://localhost:3000> öffnen.

| Befehl              | Zweck                                         |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Entwicklungsserver mit Hot Reload             |
| `npm run build`     | Statische Seite in `out/` erzeugen            |
| `npm run preview`   | `out/` lokal anzeigen (benötigt Python)       |
| `npm run lint`      | ESLint                                        |
| `npm run typecheck` | TypeScript-Prüfung                            |
| `npm run check`     | Typecheck + Lint + Build in einem Durchgang   |

> **Hinweis OneDrive:** Das Projekt liegt in einem OneDrive-Ordner. `node_modules` und `.next`
> enthalten zehntausende Dateien. Solange OneDrive diese synchronisiert, kann `npm run dev` hängen
> (die Seite lädt, reagiert aber nicht auf Eingaben). Abhilfe: diese Ordner von der Synchronisierung
> ausschließen, das Projekt außerhalb von OneDrive ablegen oder mit `npm run build` und `npm run preview` testen.

## Umgebungsvariablen

`.env.example` nach `.env.local` kopieren und anpassen (`.env.local` wird nicht eingecheckt):

| Variable                    | Bedeutung                                                             |
| --------------------------- | --------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`      | Öffentliche Domain (Sitemap, Open Graph, kanonische Links)            |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Empfängeradresse für Trainings- und Kontaktanfragen                      |

Ohne `.env.local` gelten `https://www.steffisrat-hundetraining.de` und `steffi@hundeteamschule.de` (siehe `src/config/site.ts`).

---

## Projektstruktur

```
docs/                     Referenzmaterial (Plakat)
public/images/            Bilder (Hero, Portrait)
src/
├─ app/                   Seiten (App Router) + sitemap.ts, robots.ts, icon.svg
│  ├─ page.tsx            Startseite
│  ├─ ueber-mich/         Über mich
│  ├─ trainingsangebote/  Angebote
│  ├─ anfrage/            Anfrageformular
│  ├─ faq/, kontakt/, impressum/, datenschutz/
│  ├─ layout.tsx          Grundlayout, Schriften, globale Metadaten
│  └─ globals.css         Designsystem (Farben, Schriften, Animationen)
├─ components/
│  ├─ layout/             Header (inkl. Mobilmenü), Footer, Logo
│  ├─ sections/           Seitenbausteine (Hero, Bedürfnisse, Angebote, FAQ …)
│  ├─ inquiry/            Anfrageformular, Auswahl-Chips, E-Mail-Vorschau
│  ├─ forms/              Formularfelder, Kontaktformular, mailto-Hinweis
│  ├─ seo/                Strukturierte Daten (schema.org)
│  └─ ui/                 Button, Container, SectionHeading, Platzhalter
├─ config/
│  ├─ site.ts             Stammdaten: Name, Kontakt, Navigation, Social Media
│  └─ inquiry.ts          ✉️ Anfrage: Auswahloptionen, Zusatzfragen, E-Mail-Vorlage
├─ data/
│  ├─ services.ts         Trainingsangebote
│  ├─ needs.ts            Die sechs Grundbedürfnisse (vom Plakat)
│  ├─ faq.ts              Häufige Fragen
│  └─ people.ts           Kundenstimmen, eigene Hunde, Qualifikationen
├─ lib/                   Logik ohne UI: E-Mail-Aufbau, Validierung, Metadaten
└─ types/                 Gemeinsame TypeScript-Typen
```

**Prinzip:** Inhalte liegen in `config/` und `data/`, Logik in `lib/`, Darstellung in `components/`.
Für Textänderungen muss in der Regel keine Komponente angefasst werden.

---

## Inhalte pflegen

### Platzhalter finden

Fehlende Inhalte werden im Code mit `placeholder("…")` erzeugt und erscheinen auf der Website
gestrichelt umrandet mit dem Präfix **„[Platzhalter: …]“**. Alle Stellen findest du über die Suche nach
`placeholder(` bzw. `[Platzhalter` im Ordner `src/`.

Einen Platzhalter ersetzen – Beispiel in `src/config/site.ts`:

```ts
// vorher
name: placeholder("Name der Hundetrainerin"),
// nachher
name: "Vorname Nachname",
```

### Trainingsangebote ändern – `src/data/services.ts`

```ts
{
  id: "einzeltraining",            // kurz, ohne Leerzeichen – wird in Links verwendet
  title: "Einzeltraining",
  summary: "Was passiert im Training, was ist das Ziel?",
  audience: "Für wen ist das Angebot gedacht?",
  durationMinutes: 60,             // optional – nur wenn bekannt
  price: "XX € pro Einheit",       // optional – nur wenn tatsächlich festgelegt
  isPlaceholder: false,
}
```

Angebote erscheinen automatisch auf der Startseite (die ersten drei), der Angebotsseite und in der
Anfrageformular. Jede Karte verlinkt auf `/anfrage?angebot=<id>` und wählt das Paket dort vor.

### Weitere Texte

| Was                               | Wo                          |
| --------------------------------- | --------------------------- |
| Name, Kurzbio, Kontakt, Gebiet    | `src/config/site.ts`        |
| Social-Media-Links                | `src/config/site.ts` → `social` |
| FAQ (Antworten ergänzen)          | `src/data/faq.ts`           |
| Hunde, Qualifikationen            | `src/data/people.ts`        |
| Kundenstimmen / Bewertungen       | `src/data/testimonials.ts`  |
| Grundbedürfnisse & Leitsatz       | `src/data/needs.ts`         |
| Texte der Über-mich-Seite         | `src/app/ueber-mich/page.tsx` |
| Impressum / Datenschutz           | `src/app/impressum/page.tsx`, `src/app/datenschutz/page.tsx` |

Kundenstimmen bitte nur mit Einverständnis der Personen veröffentlichen.

---

## Anfrage & E-Mail-Vorlage – `src/config/inquiry.ts`

Es gibt bewusst **keinen Kalender**, der gepflegt werden muss. Interessierte wählen auf `/anfrage`:

1. **ein Paket** (aus `src/data/services.ts`),
2. **wann sie grob Zeit haben** – Wochentage, Tageszeiten, „Ab wann?“ und ein freier Hinweis,
3. **Angaben zu sich und ihrem Hund**.

Daraus entsteht eine fertige E-Mail, die rechts (mobil: aufklappbar) live als Vorschau angezeigt wird.
Die Trainerin antwortet dann einfach mit einem Terminvorschlag.

```ts
export const inquiryConfig = {
  weekdays: ["Montag", …, "Sonntag"],   // Tage ohne Training einfach entfernen
  dayparts: ["Vormittags", "Mittags", "Nachmittags", "Abends"],
  startOptions: ["So bald wie möglich", "In den nächsten Wochen", "Später / ich bin flexibel"],
  defaultQuestions: [                   // erscheinen bei jedem Paket (optional auszufüllen)
    { id: "dog-name", label: "Name des Hundes", placeholder: "z. B. Balu" },
    …
  ],
  email: {                              // Textbausteine der E-Mail
    subject: (paket, name) => `Anfrage: ${paket} – ${name}`,
    greeting: "Hallo,",
    intro: (paket) => `ich interessiere mich für „${paket}“ …`,
    closing: "Ich freue mich auf deine Rückmeldung!",
    signOff: "Viele Grüße",
  },
};
```

**Zusatzfragen nur für ein bestimmtes Paket** werden direkt beim Paket in `src/data/services.ts` eingetragen:

```ts
{
  id: "welpenkurs",
  title: "Welpenkurs",
  …
  inquiryQuestions: [
    { id: "welpe-alter", label: "Wie alt ist dein Welpe?", placeholder: "z. B. 12 Wochen" },
  ],
}
```

Sie erscheinen im Formular nur, wenn dieses Paket gewählt ist, und werden unter „Zu meinem Hund“ in die
E-Mail übernommen.

### Wie wird die Anfrage verschickt?

Beim Absenden wird per `mailto:` das E-Mail-Programm des Besuchers mit der vorbereiteten Nachricht
geöffnet. ⚠️ Es gibt **keine garantierte Übermittlung**: Die Anfrage kommt erst an, wenn der Besucher die
E-Mail tatsächlich abschickt. Hat jemand kein E-Mail-Programm eingerichtet, kann die Anfrage auf der
Bestätigungsseite kopiert werden. Das wird auf der Website transparent kommuniziert.

---

## Direktversand (vorbereitet, noch nicht aktiv)

Mit `npm run build:webspace` senden Anfrage- und Kontaktformular direkt über `server/api/anfrage.php` (PHP, ohne
Datenbank). Der normale Build für GitHub Pages öffnet weiter das E-Mail-Programm. Einrichtung:
`docs/Direktversand-einrichten.md`.

---

## Feedback & Kundenstimmen

Kundinnen und Kunden bewerten ihr Training auf **/feedback** – ohne Konto, mit 1–5 Sternen in drei
Kategorien (Fachliches Know-how, Fortschritt meines Hundes, Betreuung & Miteinander), optionalem
Kommentar und der Frage, ob das Feedback veröffentlicht werden darf. Beim Absenden entsteht eine fertige
E-Mail an die Trainerin (wie beim Anfrageformular).

- **Link verteilen:** `https://www.steffisrat-hundetraining.de/feedback/` nach dem Training per Messenger, E-Mail
  oder als QR-Code. Die Seite ist bewusst nicht im Hauptmenü (nur im Footer) und für Suchmaschinen gesperrt.
- **Veröffentlichen:** Nur Feedback mit „Ja …“ in `src/data/testimonials.ts` eintragen (Regeln und
  Format stehen oben in der Datei): vollständiger Kommentar in `comment`, optional ein wörtlicher
  Lieblingssatz in `highlight`. Die Original-E-Mails bleiben als Nachweis im Postfach der Trainerin.
- **Anzeige:** Auf der Startseite erscheinen die Bewertungen als Karten zum Durchklicken (Pfeile, Punkte,
  Pfeiltasten, Wischen; „Ganzes Feedback lesen“ klappt den vollständigen Text auf). Daneben stehen
  Gesamtbewertung, Durchschnitt je Kategorie und die Anzahl der Bewertungen – automatisch berechnet.
- **Pflichthinweis:** Unter den Bewertungen steht, dass sie geprüft werden (§ 5b Abs. 3 UWG,
  Text in `src/config/feedback.ts`). Keine erfundenen oder gekauften Bewertungen eintragen.
- **Kategorien und Texte** ändern: `src/config/feedback.ts`.

---

## Bilder austauschen

Bilder liegen in `public/images/`:

| Datei                     | Verwendung                         | Format          |
| ------------------------- | ---------------------------------- | --------------- |
| `trainerin-mit-hund.jpg`  | Hero Startseite, Open-Graph-Bild   | quer, ca. 4:3   |
| `trainerin-mit-elli-und-milla.jpg` | Über-mich-Teaser und -Seite | hoch, ca. 3:4 |
| `logo.jpg`                | Logo in Kopf- und Fußzeile (320 px) | quadratisch    |
| `hund-elli.jpg`           | Über mich → Elli                   | hoch, ca. 4:5   |
| `hund-milla.jpg`          | Über mich → Milla                  | hoch, ca. 4:5   |

Die aktuellen Bilder wurden aus dem Referenzplakat ausgeschnitten und haben daher nur eine geringe
Auflösung (~600 px). **Für den Livegang bitte Originalfotos in hoher Auflösung verwenden** (mind. 1600 px
Breite) – einfach unter gleichem Dateinamen ersetzen. Next.js erzeugt automatisch optimierte AVIF/WebP-
Varianten in passenden Größen.

Neue Bilder einbinden: Datei in `public/images/` ablegen, per `import bild from "…/public/images/datei.jpg"`
importieren und mit `<Image src={bild} alt="Aussagekräftige Beschreibung" />` aus `next/image` verwenden.

Logo: Die Zeichnung von Elli und Milla (`public/images/logo.jpg`) erscheint rund neben der Wortmarke
„Fairpfoten“ (`src/components/layout/Logo.tsx`).

---

## Veröffentlichung (GitHub Pages)

Die Website wird als **statische Seite** exportiert (`output: "export"` in `next.config.ts`) und über
**GitHub Pages** unter **https://www.steffisrat-hundetraining.de** veröffentlicht.

- **Automatisch:** Jeder Push auf `main`, der etwas in `fairpfoten/` ändert, startet den Workflow
  `.github/workflows/deploy-fairpfoten.yml` (ESLint → Build → Veröffentlichung). Fortschritt und Fehler
  siehst du im Repository unter **Actions**. Manuell starten: Actions → „Deploy Fairpfoten“ → „Run workflow“.
- **Domain:** `public/CNAME` enthält `www.steffisrat-hundetraining.de`. `public/.nojekyll` verhindert, dass GitHub
  den Ordner `_next/` ignoriert.
- **Einschränkungen des statischen Exports:** keine serverseitige Bildoptimierung (Bilder vorab
  verkleinern, ca. 1600–2400 px lange Kante), keine eigenen HTTP-Header, keine API-Routen. Für einen
  serverseitigen E-Mail-Versand wäre später ein anderer Hoster oder ein externer Formular-Dienst nötig.
- **Eine Pages-Seite pro Repository:** GitHub Pages erlaubt nur eine Website je Repository. Weitere
  Kundenprojekte brauchen ein eigenes Repository oder einen Hoster, der mehrere Projekte aus einem
  Repository unterstützt.

### DNS-Einstellungen beim Domain-Anbieter

| Typ   | Name / Host | Wert                    |
| ----- | ----------- | ----------------------- |
| CNAME | `www`       | `bennif10.github.io`    |
| A     | `@`         | `185.199.108.153`       |
| A     | `@`         | `185.199.109.153`       |
| A     | `@`         | `185.199.110.153`       |
| A     | `@`         | `185.199.111.153`       |

Die A-Einträge sorgen dafür, dass auch `steffisrat-hundetraining.de` (ohne www) auf die Seite weiterleitet.

---

## Designsystem

Definiert in `src/app/globals.css` (Tailwind `@theme`):

| Token        | Verwendung                     |
| ------------ | ------------------------------ |
| `cream-*`    | Hintergründe (warmes Cremeweiß) |
| `sage-*`     | Primärfarbe (Salbeigrün)       |
| `bark-*`     | Akzent (warmes Braun)          |
| `ink`        | Text (Anthrazit)               |

Schriften: **Cormorant Garamond** (Überschriften) und **Inter** (Fließtext), eingebunden über
`next/font` und damit selbst gehostet. Animationen sind dezent, rein CSS-basiert und respektieren
`prefers-reduced-motion`.

## SEO & Barrierefreiheit

- Eigene Titel, Descriptions, Canonical-URLs und Open-Graph-Daten pro Seite (`src/lib/metadata.ts`)
- `sitemap.xml` und `robots.txt` werden automatisch erzeugt
- Strukturierte Daten `LocalBusiness` (nur bekannte Angaben) und `FAQPage` (nur beantwortete Fragen)
  → Adresse/Gebiet in `src/components/seo/LocalBusinessJsonLd.tsx` ergänzen, sobald bekannt
- Semantisches HTML, Skip-Link, sichtbare Fokuszustände, beschriftete Formulare, native Radio-Buttons
  und Checkboxen für Paket- und Zeitwahl

---

## Spätere Erweiterungen

Die Architektur ist so angelegt, dass diese Punkte ohne Umbau der Oberfläche ergänzt werden können:

**Serverseitiger E-Mail-Versand**
1. Route Handler anlegen, z. B. `src/app/api/anfrage/route.ts` (POST).
2. Dort `buildBookingEmail()` / `buildContactEmail()` aus `src/lib/mail.ts` wiederverwenden und über
   einen Mail-Dienst (SMTP, Resend, Postmark …) verschicken. Zugangsdaten nur als Umgebungsvariablen.
3. In `BookingWidget.tsx` / `ContactForm.tsx` statt `window.location.href = toMailtoUrl(…)` per `fetch`
   an den Route Handler senden. Spam-Schutz (z. B. Honeypot, Rate-Limit) ergänzen.
4. Datenschutzerklärung anpassen.

**Online-Terminbuchung (falls später doch gewünscht)**
Statt eines eigenen Kalenders lieber einen fertigen Dienst (z. B. Cal.com oder Calendly) verlinken oder
einbetten – das pflegt die Trainerin dann direkt in ihrem Kalender. Datenschutzerklärung anpassen.

**Verbindliche Buchung**
Erfordert serverseitige Speicherung (Datenbank), Reservierungslogik gegen Doppelbuchungen,
Bestätigungs-/Absage-Mails und eine Anpassung der Texte („Anfrage“ → „Buchung“) sowie der
Datenschutzerklärung.

**Analyse/Tracking**
Nur mit Datenschutzkonzept und ggf. Einwilligungsbanner. Aktuell bewusst nicht enthalten.

---

## Getroffene Entscheidungen

- **Ansprache „du“:** passend zum persönlichen, warmen Markenauftritt. Bei Wunsch nach „Sie“ müssen
  die Texte in `src/` angepasst werden.
- **Statische Seiten:** Alle Seiten werden beim Build vorgerendert (schnell, günstig zu hosten).
- **Anfrage statt Kalender:** Die Trainerinnen arbeiten nebenberuflich – ein Kalender mit freien Slots
  wäre zu aufwendig zu pflegen. Stattdessen geben Interessierte grob an, wann sie Zeit haben, und
  bekommen einen persönlichen Terminvorschlag.
- **Keine zusätzlichen UI-Bibliotheken:** Formulare sind schlank selbst umgesetzt (native Checkboxen/
  Radio-Buttons, `<details>` für die FAQ).
- **Platzhalter statt erfundener Inhalte:** Angebote, Preise, Kundenstimmen, Qualifikationen, Kontaktdaten
  und Rechtstexte sind sichtbar markiert.

## Offene Informationen

Stand: Fragebogen von Stefanie Rathmer eingearbeitet. Es fehlen noch bzw. sind zu klären:

- **GINT-Preis**: Sind 190 € / 165 € pro Team gemeint?
- **Social Media**: „steff!srat“ – welche Plattform, vollständiger Link?
- **Markenname**: Verhältnis Fairpfoten ↔ Hundeteamschule Anita Balser (Namensnutzung ggf. abstimmen)
- Kurzbeschreibungen von Lernkontrolle, Walk & Talk und Telefonberatung sowie die „Für wen“-Zeilen
  wurden aus den Angaben abgeleitet – bitte von der Trainerin gegenlesen lassen
- Dauer der Lernkontrolle
- Fotos in hoher Auflösung (Startseite, Porträt) und Logo als SVG
- Datenschutzerklärung und Impressum vor dem Livegang rechtlich prüfen lassen (z. B. Generator oder Anwalt)
