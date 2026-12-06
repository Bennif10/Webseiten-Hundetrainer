/**
 * Hosting und Versandweg der Formulare.
 *
 * - "webspace": NEXT_PUBLIC_FORM_ENDPOINT gesetzt (`npm run build:webspace`), eigenes PHP-Skript
 * - "web3forms": Versand über den Dienst Web3Forms (web3forms.enabled = true)
 * - "mailto": Formulare öffnen das E-Mail-Programm (Standard)
 *
 * Datenschutzerklärung, Einwilligungstext und Hinweise passen sich automatisch an.
 */
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

interface Web3FormsConfig {
  /** Nur nach Freigabe einschalten: Übermittlung in die USA ohne AVV (siehe Datenschutzerklärung). */
  enabled: boolean;
  /** Öffentlicher Access Key – darf laut Web3Forms im Quelltext stehen. */
  accessKey: string;
  endpoint: string;
}

export const web3forms: Web3FormsConfig = {
  enabled: false,
  accessKey: "00e2a92d-6d5a-4099-a9a3-d3d9c6779b67",
  endpoint: "https://api.web3forms.com/submit",
};

export type Delivery = "webspace" | "web3forms" | "mailto";

export const delivery: Delivery = formEndpoint !== "" ? "webspace" : web3forms.enabled ? "web3forms" : "mailto";
export const directSend = delivery !== "mailto";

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
