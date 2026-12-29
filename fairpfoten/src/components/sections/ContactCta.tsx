import { CalendarHeart, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Text } from "@/components/ui/Placeholder";
import { siteConfig } from "@/config/site";

/** Abschluss: Die Leine endet in einer Handschlaufe – jetzt ist der Besucher dran. */
export function ContactCta() {
  const loop = "M407 0 C407 90 330 70 262 118 C190 170 60 190 48 270 C38 345 130 372 196 322 C262 270 270 180 262 118";
  return (
    <section className="overflow-x-clip" aria-labelledby="contact-cta-title">
      <Container>
        <div className="grid items-end lg:grid-cols-[1.5fr_1fr]">
          <div className="pt-20 pb-6 lg:pt-32 lg:pb-32">
            <h2 id="contact-cta-title" className="text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
              Lass uns gemeinsam starten
            </h2>
            <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-ink-muted">
              Du hast Fragen oder möchtest einen Termin vereinbaren? Schreib mir – ich melde mich persönlich bei dir.
            </p>
            <p className="mt-3 text-ink-muted">
              Trainingsgebiet: <Text>{siteConfig.contact.area ?? ""}</Text>
            </p>
            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:gap-4">
              <ButtonLink href="/anfrage" size="lg">
                <CalendarHeart className="size-4" aria-hidden />
                Termin anfragen
              </ButtonLink>
              <ButtonLink href="/kontakt" size="lg" variant="secondary">
                <Mail className="size-4" aria-hidden />
                Nachricht schreiben
              </ButtonLink>
            </div>
          </div>
          <div aria-hidden className="leash pointer-events-none self-start pb-12">
            <svg viewBox="0 0 400 370" fill="none" className="w-full overflow-visible">
              <path
                d={loop}
                vectorEffect="non-scaling-stroke"
                className="stroke-bark-500 stroke-[5px] lg:stroke-[9px]"
              />
              <path
                d={loop}
                vectorEffect="non-scaling-stroke"
                strokeDasharray="7 6"
                className="stroke-cream-50/55 stroke-[1px] lg:stroke-[1.5px]"
              />
              <rect
                x="246"
                y="98"
                width="32"
                height="44"
                rx="4"
                transform="rotate(28 262 120)"
                className="fill-sage-900"
              />
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
}
