import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { Text } from "@/components/ui/Placeholder";
import type { TrainingService } from "@/types";

const linkClasses =
  "inline-flex min-h-11 items-center gap-2 font-bold text-sage-900 underline decoration-bark-500 decoration-[3px] underline-offset-[6px] transition-colors hover:text-bark-600";

/** Ein Angebot als Zeile der Preisliste. */
export function ServiceRow({ service }: { service: TrainingService }) {
  return (
    <article className="grid gap-x-10 gap-y-5 border-t-2 border-sage-900 py-9 lg:grid-cols-[1.05fr_1.25fr_0.9fr] lg:py-11">
      <h3 className="text-[1.75rem] leading-[1.1] sm:text-[2rem]">
        <Text>{service.title}</Text>
      </h3>

      <div>
        <p className="font-serif text-lg leading-relaxed text-ink-muted">
          <Text>{service.summary}</Text>
        </p>
        <dl className="mt-4">
          <dt className="sr-only">Für wen</dt>
          <dd className="font-medium">
            <Text>{service.audience}</Text>
          </dd>
        </dl>
      </div>

      <div className="flex flex-col items-start gap-3">
        {service.price && (
          <p>
            <span className="sr-only">Preis: </span>
            {service.price.split(" · ").map((part) => (
              <span key={part} className="block text-xl leading-snug font-extrabold tracking-tight sm:text-2xl">
                {part}
              </span>
            ))}
          </p>
        )}
        {service.duration && (
          <p className="text-ink-muted">
            <span className="sr-only">Dauer: </span>
            {service.duration}
          </p>
        )}
        {service.externalUrl ? (
          <a href={service.externalUrl} target="_blank" rel="noopener noreferrer" className={linkClasses}>
            Zu den Seminaren der Hundeteamschule
            <ExternalLink className="size-4 shrink-0" aria-hidden />
            <span className="sr-only">(öffnet in neuem Tab)</span>
          </a>
        ) : (
          <Link href={`/anfrage?angebot=${encodeURIComponent(service.id)}`} className={linkClasses}>
            Weiter zur Anfrage
            <span className="sr-only">: {service.title}</span>
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        )}
      </div>
    </article>
  );
}
