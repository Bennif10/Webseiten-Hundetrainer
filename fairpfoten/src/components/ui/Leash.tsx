import { cn } from "@/lib/cn";

interface LeashProps {
  /**
   * SVG-Pfad in einem Feld von 100 × 100, das auf das Elternelement gestreckt wird.
   * Damit die Teilstücke nahtlos anschließen, enden sie senkrecht und an derselben x-Position.
   */
  d: string;
  /** Pfad unterhalb von 1024 px, meist am Seitenrand entlang. */
  mobile?: string;
  className?: string;
}

function Strand({ d, className }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      className={cn("size-full overflow-visible", className)}
    >
      <path d={d} vectorEffect="non-scaling-stroke" className="stroke-bark-500 stroke-[5px] lg:stroke-[9px]" />
      <path
        d={d}
        vectorEffect="non-scaling-stroke"
        strokeDasharray="7 6"
        className="stroke-cream-50/55 stroke-[1px] lg:stroke-[1.5px]"
      />
    </svg>
  );
}

/** Der rote Faden: ein Stück der Leine, die sich durch die Startseite zieht. Reine Dekoration. */
export function Leash({ d, mobile, className }: LeashProps) {
  return (
    <div aria-hidden className={cn("leash pointer-events-none absolute inset-0", className)}>
      {mobile && <Strand d={mobile} className="lg:hidden" />}
      <Strand d={d} className={mobile && "hidden lg:block"} />
    </div>
  );
}
