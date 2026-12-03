import { formEndpoint } from "@/config/hosting";
import type { EmailDraft } from "@/lib/mail";

export type SendResult = "sent" | "rate" | "invalid" | "unknown" | "failed";

export const sendErrorText: Record<Exclude<SendResult, "sent">, string> = {
  rate: "Gerade wurden zu viele Anfragen verschickt. Bitte versuch es in einer Stunde noch einmal oder nutze dein E-Mail-Programm.",
  invalid: "Deine Angaben konnten so nicht verarbeitet werden. Bitte prüfe deine E-Mail-Adresse und kürze lange Texte.",
  unknown: "Es kam keine Rückmeldung. Deine Nachricht ist möglicherweise trotzdem angekommen. Frag im Zweifel kurz telefonisch nach.",
  failed: "Deine Nachricht konnte leider nicht gesendet werden. Deine Eingaben sind noch da.",
};

/** Sendet den Entwurf genau so, wie ihn die Vorschau zeigt. */
export async function sendDraft(draft: EmailDraft, replyTo: string, website: string): Promise<SendResult> {
  let res: Response;
  try {
    res = await fetch(formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ replyTo, subject: draft.subject, body: draft.body, website }),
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
