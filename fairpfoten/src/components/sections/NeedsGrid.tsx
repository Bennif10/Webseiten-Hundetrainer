import type { CSSProperties } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Leash } from "@/components/ui/Leash";
import { cn } from "@/lib/cn";
import { dogNeeds, needsIntro } from "@/data/needs";
import type { DogNeed } from "@/types";

const tilts = ["-1.6deg", "1.2deg", "-0.8deg", "1.5deg", "-1.3deg", "0.9deg"];

/** Grundbedürfnis als Hundemarke: Loch oben, am Desktop mit Ring an der Leine befestigt. */
function NeedTag({ need, index, short }: { need: DogNeed; index: number; short?: boolean }) {
  const { title, image } = need;
  const points = short ? need.points.slice(-1) : need.points;
  return (
    <li
      style={{ "--tilt": tilts[index % tilts.length] } as CSSProperties}
      className={cn(
        "tag relative rounded-t-[6rem] rounded-b-xl px-7 pt-17 pb-9",
        index % 3 === 1 ? "bg-bark-300" : "bg-cream-50",
      )}
    >
      <span aria-hidden className="absolute top-6 left-1/2 size-7 -translate-x-1/2 rounded-full bg-sage-900" />
      <span
        aria-hidden
        className="absolute -top-8 left-1/2 hidden h-18 w-7 -translate-x-1/2 rounded-full border-[5px] border-sage-300 lg:block"
      />
      {/* Weiße Scheibe, damit das helle Fell auch auf den gelben Marken weiß bleibt */}
      <Image
        src={image}
        alt=""
        sizes="17rem"
        className="mx-auto aspect-square w-full max-w-60 rounded-full bg-cream-50 lg:max-w-68"
      />
      <h3 className="mt-6 text-[1.7rem] leading-[1.05]">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-ink">
        {points.map((point) => (
          <li key={point} className="border-t border-sage-900/20 pt-2.5 leading-snug">
            {point}
          </li>
        ))}
      </ul>
    </li>
  );
}

/** Alle sechs Marken an der Leine – für dunkle Abschnitte. `short` zeigt je Marke nur den letzten Punkt. */
export function NeedTags({ short }: { short?: boolean }) {
  const rows = [dogNeeds.slice(0, 3), dogNeeds.slice(3)];

  return (
    <>
      <div className="relative h-32 max-lg:hidden">
        <Leash d="M12 0 C12 50 22 60 50 60 C85 60 101.8 45 101.8 100" />
      </div>
      <div className="relative lg:-mt-8">
        <Leash d="M101.8 0 V100" mobile="M-3 0 V100" className="lg:top-8" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {rows[0].map((need, i) => (
            <NeedTag key={need.id} need={need} index={i} short={short} />
          ))}
        </ul>
      </div>

      <div className="relative h-6 lg:h-40">
        <Leash d="M101.8 0 C101.8 75 80 72 50 72 C20 72 -1.8 72 -1.8 100" mobile="M-3 0 V100" />
      </div>
      <div className="relative pb-20 lg:-mt-8 lg:pb-32">
        <Leash d="M-1.8 0 V100" mobile="M-3 0 V100" className="lg:top-8" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {rows[1].map((need, i) => (
            <NeedTag key={need.id} need={need} index={i + 3} short={short} />
          ))}
        </ul>
      </div>
    </>
  );
}

export function NeedsGrid() {
  return (
    <section className="overflow-x-clip bg-sage-900 text-cream-50" aria-labelledby="needs-title">
      <Container>
        <div className="relative pt-20 pb-12 lg:pt-32 lg:pb-16">
          <Leash d="M12 0 V100" mobile="M-3 0 V100" />
          <div className="lg:ml-[26%]">
            <p className="font-bold text-bark-300">Die Grundlagen</p>
            <h2 id="needs-title" className="mt-3 text-5xl leading-[0.98] text-cream-50 sm:text-7xl">
              {needsIntro.title}
            </h2>
            <p className="mt-5 font-serif text-xl text-sage-200">{needsIntro.subtitle}</p>
          </div>
        </div>

        <NeedTags />
      </Container>
    </section>
  );
}
