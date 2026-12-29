import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Leash } from "@/components/ui/Leash";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { featuredServices } from "@/data/services";
import { ServiceRow } from "./ServiceRow";

export function ServicesPreview() {
  return (
    <section aria-labelledby="services-title">
      <Container>
        <div className="relative py-20 lg:py-32">
          <Leash d="M-1.8 0 V100" mobile="M-3 0 V100" />
          <SectionHeading
            id="services-title"
            eyebrow="Trainingsangebote"
            title="Der Einstieg: ein Tag, der viel bewegt"
            intro="Wenn du die Arbeit nach der Hundeteamschule Anita Balser noch nicht kennst, starten wir in der Regel mit einem Intensivtag – allein oder in der kleinen Gruppe."
          />
          <div className="mt-12 border-b-2 border-sage-900 lg:mt-16">
            {featuredServices.map((service) => (
              <ServiceRow key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-6 lg:flex-row">
            <p className="max-w-2xl text-sm leading-relaxed text-ink-muted">{siteConfig.pricingNote}</p>
            <ButtonLink href="/trainingsangebote" variant="secondary" className="shrink-0">
              Alle Angebote
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
