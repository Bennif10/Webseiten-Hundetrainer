import { delivery, formEndpoint, web3forms } from "@/config/hosting";
import { siteConfig } from "@/config/site";
import type { EmailDraft } from "@/lib/mail";

export type SendResult = "sent" | "rate" | "invalid" | "unknown" | "failed";

export const sendErrorText: Record<Exclude<SendResult, "sent">, string> = {
  rate: "Gerade wurden zu viele Anfragen verschickt. Bitte versuch es in einer Stunde noch einmal oder nutze dein E-Mail-Programm.",
  invalid: "Deine Angaben konnten so nicht verarbeitet werden. Bitte prüfe deine E-Mail-Adresse und kürze lange Texte.",
  unknown:
    "Es kam keine Rückmeldung. Deine Nachricht ist möglicherweise trotzdem angekommen. Frag im Zweifel kurz telefonisch nach.",
  failed: "Deine Nachricht konnte leider nicht gesendet werden. Deine Eingaben sind noch da.",
};

/** Sendet den Entwurf genau so, wie ihn die Vorschau zeigt. */
export async function sendDraft(draft: EmailDraft, replyTo: string, website: string): Promise<SendResult> {
  return delivery === "web3forms"
    ? sendViaWeb3Forms(draft, replyTo, website)
    : sendViaWebspace(draft, replyTo, website);
}

async function sendViaWeb3Forms(draft: EmailDraft, replyTo: string, website: string): Promise<SendResult> {
  // Unsichtbares Feld ausgefüllt → Bot, nichts verschicken
  if (website !== "") return "invalid";
  let res: Response;
  try {
    res = await fetch(web3forms.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: web3forms.accessKey,
        subject: draft.subject,
        from_name: `Website ${siteConfig.name} ${siteConfig.subtitle}`,
        // Web3Forms setzt diese Adresse als Antwortadresse (beim Feedback freiwillig)
        ...(replyTo ? { email: replyTo } : {}),
        message: draft.body,
      }),
      credentials: "omit",
      signal: AbortSignal.timeout(45_000),
    });
  } catch {
    return "unknown";
  }
  if (res.status === 429) return "rate";
  const data: unknown = await res.json().catch(() => null);
  const confirmed = typeof data === "object" && data !== null && "success" in data && data.success === true;
  return res.ok && confirmed ? "sent" : "failed";
}

async function sendViaWebspace(draft: EmailDraft, replyTo: string, website: string): Promise<SendResult> {
  let res: Response;
  try {
    res = await fetch(formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        replyTo: replyTo || siteConfig.contact.email,
        subject: draft.subject,
        body: draft.body,
        website,
      }),
      credentials: "omit",
      signal: AbortSignal.timeout(45_000),
    });
  } catch {
    return "unknown";
  }
  if (res.status === 429) return "rate";
  if (res.status === 413 || res.status === 422) return "invalid";
  // Nur eine ausdrückliche Bestätigung des Skripts gilt als gesendet
  const data: unknown = await res.json().catch(() => null);
  const confirmed = typeof data === "object" && data !== null && "ok" in data && data.ok === true;
  return res.ok && confirmed ? "sent" : "failed";
}
