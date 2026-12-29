import { Award, Dog as DogIcon, Sparkles } from "lucide-react";
import Image from "next/image";
import portrait from "../../../public/images/steffi-elli-milla-zeichnung.webp";
import { ContactCta } from "@/components/sections/ContactCta";
import { NeedTags } from "@/components/sections/NeedsGrid";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { Leash } from "@/components/ui/Leash";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site";
import { guidingQuote } from "@/data/needs";
import { aboutText, dogs, htsPhilosophy, qualifications } from "@/data/people";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Über mich",
  description:
    "Lerne Stefanie Rathmer kennen – Hundetrainerin nach der Hundeteamschule Anita Balser in Ebersbach und Umgebung: Philosophie, Qualifikationen und ihre Border Collies Elli und Milla.",
  path: "/ueber-mich",
});

const principles = [
  {
    title: "Individuell",
    text: "Beschäftigung entsprechend Persönlichkeit und Fähigkeiten – mit Respekt vor den individuellen Bedürfnissen und Grenzen jedes Hundes.",
  },
  {
    title: "Fair",
    text: "Faire Führung und verständliche Kommunikation – der Hund soll verstehen können, was von ihm erwartet wird.",
  },
  {
    title: "Klar",
    text: "Klare und verlässliche Grenzen geben Sicherheit. Gleichzeitig bekommt der Hund Freiräume und größtmögliche Selbstständigkeit.",
  },
  {
    title: "Mit Herz",
    text: "Zuneigung, Wertschätzung und Verständnis – damit Vertrauen und eine sichere Beziehung wachsen können.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Über mich"
        title={
          <>
            Mit Herz <em className="text-bark-500 not-italic">und</em> Haltung
          </>
        }
        intro={guidingQuote.lines.join(" ")}
      />

      {/* Persönliche Vorstellung */}
      <section className="py-20 sm:py-28" aria-labelledby="intro-title">
        <Container className="grid items-start gap-12 md:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="relative mx-auto w-full max-w-sm md:sticky md:top-28 md:max-w-none">
            {/* Rahmen als echte Fläche statt Schatten: weiße Zeichnung auf weißem Rand, sonst blitzt eine Naht durch. */}
            <div className="-m-2.5 rounded-xl border-2 border-sage-900 bg-white p-2 shadow-[5px_5px_0_var(--color-sage-900)]">
              <Image
                src={portrait}
                alt="Zeichnung: Stefanie Rathmer steht lachend auf einer Wiese, neben ihr sitzen ihre Border Collies Elli und Milla"
                placeholder="blur"
                sizes="(min-width: 768px) 26rem, 90vw"
                className="w-full"
              />
            </div>
          </div>
          <div>
            <h2 id="intro-title" className="text-4xl leading-tight sm:text-5xl">
              Hallo, ich bin {siteConfig.trainer.firstName}
            </h2>
            <p className="mt-2 font-bold text-bark-600">{siteConfig.trainer.name} · Hundetrainerin seit 2025</p>
            <div className="mt-6 space-y-5 font-serif text-lg leading-relaxed text-ink-muted">
              <p>{siteConfig.trainer.shortBio}</p>
              {aboutText.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-8 border-l-[6px] border-bark-500 pl-6 text-3xl leading-tight font-extrabold tracking-tight">
              „Wir sind die Stimme der Hunde.“
              <br />
              „Ich will dir gut.“
            </blockquote>
          </div>
        </Container>
      </section>

      {/* Philosophie */}
      <section className="bg-cream-50 py-20 sm:py-28" aria-labelledby="philosophy-title">
        <Container>
          <SectionHeading
            id="philosophy-title"
            eyebrow="Philosophie"
            title={siteConfig.claim}
            intro="Ein Hund braucht mehr als Erziehung. Im Mittelpunkt stehen seine Bedürfnisse – und ein Mensch, der sie erkennt."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p) => (
              <li key={p.title} className="reveal rounded-4xl border border-sage-900/6 bg-cream-100 p-7">
                <h3 className="text-3xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Trainingsansatz */}
      <section className="overflow-x-clip bg-sage-900 text-cream-50" aria-labelledby="approach-title">
        <Container>
          <div className="relative pt-20 pb-12 lg:pt-32 lg:pb-16">
            <Leash d="M12 0 V100" mobile="M-3 0 V100" />
            <div className="lg:ml-[26%]">
              <p className="font-bold text-bark-300">Trainingsansatz</p>
              <h2 id="approach-title" className="mt-3 text-5xl leading-[0.98] text-cream-50 sm:text-7xl">
                Die Stimme der Hunde
              </h2>
              <div className="mt-6 max-w-2xl space-y-4 font-serif text-lg leading-relaxed text-sage-200">
                <p>{htsPhilosophy}</p>
                <p>
                  Dabei habe ich immer im Blick, was Hunde in meinen Augen für ein gutes Leben brauchen: 6
                  Grundbedürfnisse als Fundament einer verantwortungsvollen Hundeerziehung.
                </p>
              </div>
            </div>
          </div>
          <NeedTags short />
        </Container>
      </section>

      {/* Qualifikationen */}
      <section className="bg-sage-50 py-20 sm:py-28" aria-labelledby="qualifications-title">
        <Container size="narrow">
          <div className="flex items-center gap-3 text-bark-600">
            <Award className="size-5" aria-hidden />
            <p className="font-bold">Qualifikationen &amp; Erfahrung</p>
          </div>
          <h2 id="qualifications-title" className="mt-3 text-4xl sm:text-5xl">
            Wissen, auf das du dich verlassen kannst
          </h2>
          <ul className="mt-10 space-y-4">
            {qualifications.map((q) => (
              <li key={q.title} className="flex gap-3 rounded-2xl bg-cream-50 p-5 shadow-soft">
                <Sparkles className="mt-1 size-4 shrink-0 text-sage-600" aria-hidden />
                <div>
                  <p>{q.title}</p>
                  {q.detail && <p className="mt-2 text-sm leading-relaxed text-ink-muted">{q.detail}</p>}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Hunde */}
      <section className="py-20 sm:py-28" aria-labelledby="dogs-title">
        <Container>
          <SectionHeading
            id="dogs-title"
            eyebrow="Meine Hunde"
            title="Elli & Milla"
            intro="Meine Border Collies – und meine wichtigsten Lehrmeisterinnen."
          />
          <ul className="mx-auto mt-14 grid max-w-4xl gap-12 sm:grid-cols-2">
            {dogs.map((dog) => (
              <li key={dog.name} className="reveal group photo-frame overflow-hidden bg-white">
                {dog.image ? (
                  <Image
                    src={dog.image}
                    alt={dog.imageAlt ?? dog.name}
                    placeholder="blur"
                    sizes="(min-width: 640px) 28rem, 100vw"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    style={{ objectPosition: dog.imagePosition }}
                  />
                ) : (
                  <div className="grid aspect-[4/5] place-items-center bg-sage-100 text-sage-400">
                    <DogIcon className="size-14" strokeWidth={1} aria-hidden />
                    <span className="sr-only">Foto folgt</span>
                  </div>
                )}
                <div className="p-7">
                  <h3 className="text-3xl">{dog.name}</h3>
                  {dog.details && <p className="mt-1 text-sm tracking-wide text-bark-600">{dog.details}</p>}
                  <p className="mt-4 leading-relaxed text-ink-muted">{dog.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}
