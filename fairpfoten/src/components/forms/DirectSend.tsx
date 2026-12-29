import { CheckCircle2, Info } from "lucide-react";
import Link from "next/link";
import { Button, ButtonAnchor } from "@/components/ui/Button";
import { delivery } from "@/config/hosting";
import { toMailtoUrl, type EmailDraft } from "@/lib/mail";
import { sendErrorText, type SendResult } from "@/lib/send";

/** Hinweis über dem Senden-Button. */
export function DirectSendNotice() {
  return (
    <div className="flex gap-3 rounded-2xl bg-sage-50 p-4 text-sm leading-relaxed text-sage-900">
      <Info className="mt-0.5 size-4 shrink-0 text-sage-700" aria-hidden />
      <p>
        {delivery === "web3forms"
          ? "Deine Nachricht geht über den Formulardienst Web3Forms per E-Mail an mich, so wie du sie hier siehst. Auf dieser Website wird sie nicht gespeichert."
          : "Deine Nachricht geht direkt per E-Mail an mich, so wie du sie hier siehst. Auf der Website wird sie nicht gespeichert."}{" "}
        Mehr dazu in der{" "}
        <Link href="/datenschutz" className="underline underline-offset-2">
          Datenschutzerklärung
        </Link>
        .
      </p>
    </div>
  );
}

/** Unsichtbares Feld gegen Spam-Bots. */
export function Honeypot({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="absolute -left-[9999px]" aria-hidden>
      <label>
        Bitte leer lassen
        <input
          type="text"
          name="contact_extra"
          tabIndex={-1}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
    </div>
  );
}

/** Fehlermeldung mit Ausweg über das eigene E-Mail-Programm. */
export function SendError({ result, draft }: { result: Exclude<SendResult, "sent">; draft: EmailDraft }) {
  return (
    <div role="alert" className="space-y-3 rounded-2xl border border-red-800/30 bg-red-50 p-4 text-sm text-red-900">
      <p>{sendErrorText[result]}</p>
      <ButtonAnchor href={toMailtoUrl(draft)}>Mit E-Mail-Programm senden</ButtonAnchor>
    </div>
  );
}

/** Bestätigung – zeigt bewusst keine Eingaben mehr an. */
export function SendSuccess({
  title,
  text,
  onReset,
  resetLabel = "Neue Nachricht schreiben",
}: {
  title: string;
  text: string;
  onReset: () => void;
  resetLabel?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl rounded-4xl bg-cream-50 p-7 shadow-soft sm:p-10" role="status">
      <CheckCircle2 className="size-11 text-sage-600" aria-hidden />
      <h2 className="mt-4 text-4xl">{title}</h2>
      <p className="mt-4 leading-relaxed text-ink-muted">{text}</p>
      <Button variant="secondary" className="mt-6" onClick={onReset}>
        {resetLabel}
      </Button>
    </div>
  );
}
