import type { ContactInfo, NavItem, PostalAddress, SocialLink } from "@/types";

const contact: ContactInfo = {
  /** Empfänger für Trainings- und Kontaktanfragen (mailto). */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "steffi@hundeteamschule.de",
  phone: "0159 0237 5617",
  phoneHours: "Mo–Mi 18–20 Uhr · Do–So 9–20 Uhr",
  area: "Ebersbach und Umgebung, je nach Absprache",
};

/** Ladungsfähige Anschrift (Impressum, Datenschutz, Suchmaschinen-Daten). */
const address: PostalAddress = {
  street: "Zeppelinstraße 30",
  postalCode: "73061",
  city: "Ebersbach an der Fils",
};

/**
 * Zentrale Stammdaten der Website.
 * Alle mit placeholder(…) markierten Werte müssen vor dem Livegang ersetzt werden.
 */
export const siteConfig = {
  name: "Steffisrat",
  subtitle: "Hundetraining",
  /** Claim aus dem Referenzplakat. */
  tagline: "mit Herz und Haltung.",
  /** Kernbotschaft aus dem Referenzplakat. */
  claim: "Individuell. Fair. Klar. Mit Herz.",
  /** Text für Suchmaschinen und KI-Suchen (ca. 150 Zeichen); auf der Seite selbst nicht sichtbar. */
  description:
    "Hundetrainerin in Ebersbach an der Fils, Kreis Göppingen: Einzel- und Gruppentraining, Welpenpaket und Hausbesuche – fair, klar und individuell.",
  /** Wird für Sitemap, Open Graph und kanonische URLs verwendet. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.steffisrat-hundetraining.de",
  locale: "de_DE",

  trainer: {
    name: "Stefanie Rathmer",
    firstName: "Steffi",
    /** Kurzbiografie für Startseite und „Über mich“. */
    shortBio:
      "Ich bin Steffi und Trainerin der Hundeteamschule Anita Balser. Unser Credo ist: „Wir sind die Stimme der Hunde“ und „Ich will dir gut“.",
  },

  /** Wann Training grundsätzlich stattfindet. */
  trainingTimes: "Donnerstag bis Sonntag nach Vereinbarung, zwischen 9 und 20 Uhr",

  /** Hinweis zu Trainingsorten und Fahrtkosten (unter den Angeboten). */
  pricingNote:
    "Die Trainingsorte richten sich nach euren individuellen Themen und Bedürfnissen. Bei Hausbesuchen und externen Trainingsorten berechne ich 0,48 € pro gefahrenen Kilometer. Training bei mir oder in meiner näheren Umgebung ist von Fahrtkosten ausgenommen.",

  contact,
  address,

  /** Social-Media-Profile – leer lassen, solange keine vorhanden sind. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/steff1srat/" },
    { label: "Facebook", href: "https://www.facebook.com/stefanie.follert.5" },
  ] as SocialLink[],
} as const;

/** true, solange noch keine echte E-Mail-Adresse hinterlegt ist. */
export const isContactEmailPlaceholder = siteConfig.contact.email.endsWith(".example");

export const mainNav: NavItem[] = [
  { label: "Start", href: "/" },
  { label: "Über mich", href: "/ueber-mich" },
  { label: "Training", href: "/trainingsangebote" },
  { label: "Anfrage", href: "/anfrage" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontakt", href: "/kontakt" },
];

export const legalNav: NavItem[] = [
  { label: "Impressum", href: "/impressum" },
  { label: "Datenschutz", href: "/datenschutz" },
];
