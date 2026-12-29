import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Leash } from "@/components/ui/Leash";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}

/** Einheitlicher Kopfbereich für Unterseiten. */
export function PageHero({ eyebrow, title, intro }: PageHeroProps) {
  return (
    <section className="overflow-x-clip">
      <Container>
        <div className="max-w-4xl pt-12 pb-8 sm:pt-20">
          <p className="mb-3 font-bold text-bark-600">{eyebrow}</p>
          <h1 className="text-[2.7rem] leading-[0.98] sm:text-7xl">{title}</h1>
          {intro && (
            <div className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-ink-muted sm:text-xl">{intro}</div>
          )}
        </div>
        <div className="relative h-14">
          <Leash
            className="[animation:none]"
            d="M-60 40 C-20 40 0 85 22 60 C34 45 30 5 25 20 C19 45 45 80 70 50 C90 28 120 50 160 50"
          />
        </div>
      </Container>
    </section>
  );
}
