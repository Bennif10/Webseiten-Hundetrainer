import { ArrowRight } from "lucide-react";
import Image from "next/image";
import portrait from "../../../public/images/steffi-mit-hund-zeichnung.webp";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Leash } from "@/components/ui/Leash";
import { siteConfig } from "@/config/site";
import { aboutText } from "@/data/people";

export function AboutTeaser() {
  return (
    <section className="overflow-x-clip bg-bark-300" aria-labelledby="about-teaser-title">
      <Container>
        <div className="relative grid items-center gap-12 pt-16 pb-10 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:pt-28">
          <Leash d="M-1.8 0 V100" mobile="M-3 0 V100" />
          <div className="relative">
            <Image
              src={portrait}
              alt="Zeichnung: Hundetrainerin Stefanie Rathmer schmiegt sich lachend an ihren Border Collie"
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="h-auto w-full"
            />
          </div>

          <div>
            <p className="font-bold text-bark-700">Über mich</p>
            <h2 id="about-teaser-title" className="mt-3 text-5xl leading-[0.98] sm:text-7xl">
              Hallo, ich bin {siteConfig.trainer.firstName}
            </h2>
            <div className="mt-7 space-y-4 font-serif text-lg leading-relaxed text-ink">
              <p>{siteConfig.trainer.shortBio}</p>
              <p>{aboutText[0]}</p>
            </div>
            <div className="mt-8">
              <ButtonLink href="/ueber-mich" variant="secondary">
                Mehr über mich
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="relative h-20 lg:h-40">
          <Leash d="M-1.8 0 C-1.8 80 90 20 90 100" mobile="M-3 0 C-3 70 103 30 103 100" />
        </div>
      </Container>
    </section>
  );
}
