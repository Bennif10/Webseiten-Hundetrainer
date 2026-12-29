import { ArrowRight, CalendarHeart, Check, Phone } from "lucide-react";
import Image from "next/image";
import heroImage from "../../../public/images/trainerin-mit-elli-und-milla.jpg";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Leash } from "@/components/ui/Leash";
import { siteConfig } from "@/config/site";
import { heroIntro } from "@/data/story";

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container>
        <div className="grid lg:grid-cols-[minmax(0,57fr)_minmax(0,43fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[4%]">
          <div className="pt-8 pb-7 lg:pt-10 lg:pb-0">
            <p className="font-bold text-bark-600">
              {siteConfig.name} · {siteConfig.subtitle}
            </p>
            <h1
              id="hero-title"
              className="mt-3 text-[clamp(2.4rem,12.8vw,5rem)] leading-[0.92] tracking-[-0.045em] hyphens-none lg:text-[clamp(4.6rem,7vw,5.8rem)]"
            >
              Hundetraining mit Herz und Haltung.
            </h1>
          </div>

          {/* Die Leine fällt aus Steffis Hand und läuft unten aus dem Bild heraus. */}
          <div className="flex flex-col lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-10">
            <div className="relative">
              <Image
                src={heroImage}
                alt="Stefanie Rathmer steht lachend auf einer Sommerwiese, neben ihr sitzen ihre Border Collies Elli und Milla"
                priority
                placeholder="blur"
                sizes="(min-width: 1280px) 33rem, (min-width: 1024px) 42vw, 100vw"
                className="photo-frame aspect-[3/4] w-full object-cover"
              />
              <Leash
                d="M58.6 58.4 C61 64 63.5 66 63 74 C62.5 82 60 88 60 100"
                mobile="M58.6 58.4 C61 64 64 70 63.5 78 C63 90 103 84 103 100"
              />
              <p className="absolute top-5 right-0 rounded-md bg-bark-300 px-4 py-2 font-bold text-sage-900 lg:top-auto lg:right-auto lg:bottom-10 lg:-left-10">
                {siteConfig.claim}
              </p>
            </div>
            <div className="relative grow max-lg:hidden">
              <Leash d="M60 0 V100" />
            </div>
          </div>

          <div className="relative py-10 lg:pt-5 lg:pb-16">
            <Leash d="" mobile="M103 0 V100" className="lg:hidden" />
            <div className="max-w-xl space-y-4 font-serif text-lg leading-relaxed text-ink-muted">
              {heroIntro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-5 flex items-start gap-3 leading-snug font-bold">
              <Phone className="mt-0.5 size-5 shrink-0 text-bark-500" aria-hidden />
              Kostenloses Erstgespräch am Telefon, ca. 10 Minuten
            </p>
            {/* Die Erlaubnis ist immer so breit wie die Buttons darüber. */}
            <div className="mt-4 sm:w-fit">
              <div className="flex flex-col gap-5 sm:flex-row sm:gap-4">
                <ButtonLink href="/trainingsangebote" variant="secondary" size="lg">
                  Training entdecken
                  <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
                <ButtonLink href="/anfrage" size="lg">
                  <CalendarHeart className="size-4" aria-hidden />
                  Termin anfragen
                </ButtonLink>
              </div>
              <p className="mt-5 flex items-center justify-center gap-3 rounded-md bg-bark-300 px-3 py-2.5 text-lg font-extrabold whitespace-nowrap sm:text-xl tracking-tight text-sage-900">
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-bark-500 text-cream-50"
                >
                  <Check className="size-5" strokeWidth={3.5} />
                </span>
                Erlaubnis nach §&nbsp;11 TierSchG
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
