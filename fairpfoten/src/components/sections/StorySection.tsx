import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Leash } from "@/components/ui/Leash";
import { story } from "@/data/story";

/** Einstieg auf der Startseite: oben ist die Leine straff, unten hängt sie locker. */
export function StorySection() {
  return (
    <section aria-labelledby="story-title">
      <Container>
        <div className="relative pt-16 lg:pt-28">
          <Leash d="M83.5 0 V100" mobile="M103 0 V100" />
          <div className="lg:max-w-[76%]">
            <h2 id="story-title" className="text-5xl leading-[0.98] sm:text-7xl">
              {story.opening[0]}
            </h2>
            <p className="mt-5 text-2xl font-bold text-bark-600">{story.opening[1]}</p>
            <p className="mt-10 font-serif text-xl text-ink-muted">{story.struggle}</p>
            <ul className="mt-4 divide-y-2 divide-sage-900 border-y-2 border-sage-900 text-2xl leading-tight font-bold tracking-tight sm:text-4xl">
              {story.signs.map((s) => (
                <li key={s} className="py-4 sm:py-5">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-16 text-4xl leading-[1.02] font-extrabold tracking-[-0.03em] text-balance sm:text-6xl">
              {story.truth}
            </p>
            <div className="mt-6 max-w-xl space-y-2 font-serif text-xl leading-relaxed text-ink-muted">
              {story.explanation.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
            <p className="mt-6 flex flex-wrap gap-2 text-xl font-bold sm:text-2xl">
              {story.needs.map((n) => (
                <span key={n} className="bg-bark-300 px-3 py-1">
                  {n}
                </span>
              ))}
            </p>
          </div>
        </div>

        <div className="relative h-24 lg:h-56">
          <Leash d="M83.5 0 C83.5 75 14 25 14 100" mobile="M103 0 C103 70 -3 30 -3 100" />
        </div>

        <div className="relative pb-20 lg:pb-32">
          <Leash
            d="M14 0 C14 14 31 16 31 32 C31 48 3 50 3 34 C3 18 27 24 27 48 C27 72 12 76 12 100"
            mobile="M-3 0 V100"
          />
          <div className="lg:ml-[40%]">
            <h3 className="text-4xl leading-[1.02] sm:text-5xl">{story.approachTitle}</h3>
            <div className="mt-6 space-y-4 font-serif text-xl leading-relaxed text-ink-muted">
              {story.approach.map((s) => (
                <p key={s}>{s}</p>
              ))}
            </div>
            <ul className="mt-8 space-y-3">
              {story.promises.map((p) => (
                <li key={p} className="flex items-start gap-3 text-xl font-bold">
                  <Check className="mt-0.5 size-6 shrink-0 text-bark-500" strokeWidth={3} aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              {story.closing.map((s, i) => (
                <p key={s} className={i === 1 ? "mt-1 text-2xl font-bold" : "font-serif text-lg text-ink-muted"}>
                  {s}
                </p>
              ))}
              <ButtonLink href="/anfrage" size="lg" className="mt-6">
                Ersten Schritt machen
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
