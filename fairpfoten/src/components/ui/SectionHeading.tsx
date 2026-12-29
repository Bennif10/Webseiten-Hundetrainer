import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  as: Tag = "h2",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-4xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="mb-3 font-bold text-bark-600">{eyebrow}</p>
      )}
      <Tag id={id} className="text-4xl leading-[1.02] sm:text-6xl">
        {title}
      </Tag>
      {intro && <div className="mt-5 font-serif max-w-2xl text-lg leading-relaxed text-ink-muted">{intro}</div>}
    </div>
  );
}
