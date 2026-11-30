import { Heart, ShieldCheck } from "lucide-react";
import { Stars } from "@/components/feedback/Stars";
import { TestimonialCarousel } from "@/components/feedback/TestimonialCarousel";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { feedbackConfig, ratingCategories } from "@/config/feedback";
import { testimonials } from "@/data/testimonials";
import { averageRatings, formatRating, overallAverage } from "@/lib/ratings";

/**
 * Kundenstimmen: links Karten zum Durchklicken, rechts Durchschnitt je Kategorie
 * und Anzahl der Bewertungen. Daten: src/data/testimonials.ts.
 * Wird erst angezeigt, sobald mindestens eine Bewertung eingetragen ist.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;

  const count = testimonials.length;
  const averages = averageRatings(testimonials);
  const overall = overallAverage(testimonials);

  return (
    <section className="py-20 sm:py-28" aria-labelledby="testimonials-title">
      <Container>
        <SectionHeading
          id="testimonials-title"
          eyebrow="Kundenstimmen"
          title="Was Mensch-Hund-Teams sagen"
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-stretch">
          <TestimonialCarousel items={testimonials} />

          <aside
            aria-label="Durchschnittliche Bewertung"
            className="flex flex-col rounded-4xl bg-sage-800 p-7 text-cream-50 sm:p-9"
          >
            <p className="text-xs font-semibold tracking-[0.22em] text-sage-200 uppercase">Gesamtbewertung</p>
            <div className="mt-3 flex items-end gap-3">
              <span className="font-serif text-7xl leading-none tabular-nums">{formatRating(overall)}</span>
              <span className="pb-2 text-sage-200">von 5</span>
            </div>
            <Stars value={overall} tone="dark" className="mt-3" />
            <p className="mt-2 text-sm text-sage-100">
              aus {count} {count === 1 ? "Bewertung" : "Bewertungen"}
            </p>

            <dl className="mt-8 space-y-5 border-t border-cream-50/15 pt-6">
              {ratingCategories.map(({ id, label }) => (
                <div key={id}>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-sm text-sage-100">{label}</dt>
                    <dd className="font-serif text-2xl tabular-nums">{formatRating(averages[id])}</dd>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-cream-50/15" aria-hidden>
                    <div className="h-full rounded-full bg-bark-300" style={{ width: `${(averages[id] / 5) * 100}%` }} />
                  </div>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="mt-10 flex flex-col items-center gap-5 text-center">
          <p className="flex max-w-2xl items-start gap-2 text-sm leading-relaxed text-ink-muted">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-sage-600" aria-hidden />
            {feedbackConfig.verificationNotice}
          </p>
          <ButtonLink href="/feedback" variant="secondary">
            <Heart className="size-4" aria-hidden />
            Du hast mit mir trainiert? Feedback geben
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
