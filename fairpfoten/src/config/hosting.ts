/**
 * Hosting und Direktversand.
 *
 * Solange NEXT_PUBLIC_FORM_ENDPOINT leer ist (GitHub Pages), öffnen die
 * Formulare das E-Mail-Programm. Mit gesetztem Endpunkt (Webspace-Build,
 * `npm run build:webspace`) senden Anfrage- und Kontaktformular direkt.
 */
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";
export const directSend = formEndpoint !== "";

interface WebspaceProvider {
  /** Firma laut Vertrag */
  name: string;
  /** Vollständige Anschrift */
  address: string;
  privacyUrl: string;
  /** Wie lange der Hoster Server-Protokolle aufbewahrt, z. B. "7 Tage" */
  logRetention: string;
}

/** Nach der Buchung ausfüllen – erscheint in der Datenschutzerklärung. */
export const webspaceProvider: WebspaceProvider | null = null;

/** Kein Direktversand ohne passende Datenschutzerklärung: Build bricht sonst ab. */
export function requireWebspaceProvider(): WebspaceProvider {
  const provider = webspaceProvider as WebspaceProvider | null;
  if (!provider) {
    throw new Error("Direktversand ist aktiv, aber webspaceProvider in src/config/hosting.ts ist nicht ausgefüllt.");
  }
  return provider;
}
