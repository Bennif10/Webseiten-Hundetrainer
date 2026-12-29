import { ContactCta } from "@/components/sections/ContactCta";
import { NeedTags } from "@/components/sections/NeedsGrid";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceRow } from "@/components/sections/ServiceRow";
import { Container } from "@/components/ui/Container";
import { Leash } from "@/components/ui/Leash";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Trainingsangebote",
  description:
    "Gassi-Service, Telefonberatung, Walk & Talk, Lernkontrolle, Gruppen- und Einzelintensivtag, Welpenpaket und Seminare: die Angebote von Steffisrat Hundetraining in Ebersbach und Umgebung – mit Preisen.",
  path: "/trainingsangebote",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Trainingsangebote"
        title="Training, das nicht nur den ganzen Hund sieht – sondern auch den Menschen dazu."
        intro="Es gibt kein Patentrezept: Jedes Training richtet sich nach euch als Mensch-Hund-Team. Wenn du die Arbeit nach der Hundeteamschule Anita Balser noch nicht kennst, starten wir in der Regel mit einem Intensivtag."
      />

      <section className="py-10 sm:py-14" aria-labelledby="offers-title">
        <Container>
          <h2 id="offers-title" className="sr-only">
            Alle Angebote
          </h2>
          <div className="border-b-2 border-sage-900">
            {services.map((service) => (
              <ServiceRow key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-10 space-y-2 rounded-3xl bg-sage-50 p-6 text-sm leading-relaxed text-sage-900">
            <p>
              <strong className="font-semibold">Wann?</strong> {siteConfig.trainingTimes}.
            </p>
            <p>{siteConfig.pricingNote}</p>
          </div>
        </Container>
      </section>

      <section className="overflow-x-clip bg-sage-900 text-cream-50" aria-labelledby="focus-title">
        <Container>
          <div className="relative pt-20 pb-12 lg:pt-32 lg:pb-16">
            <Leash d="M12 0 V100" mobile="M-3 0 V100" />
            <div className="lg:ml-[26%]">
              <p className="font-bold text-bark-300">Worauf es im Training ankommt</p>
              <h2 id="focus-title" className="mt-3 text-[2.4rem] leading-[0.98] text-cream-50 sm:text-7xl">
                Sechs Grundbedürfnisse als Fundament
              </h2>
              <p className="mt-5 font-serif text-xl text-sage-200">
                Unabhängig vom Angebot: Diese Grundlagen fließen in jedes Training ein.
              </p>
            </div>
          </div>
          <NeedTags />
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
