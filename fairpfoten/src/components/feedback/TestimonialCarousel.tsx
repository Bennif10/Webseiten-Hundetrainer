"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { ratingCategories } from "@/config/feedback";
import { cn } from "@/lib/cn";
import { formatMonth } from "@/lib/ratings";
import type { Testimonial } from "@/types";
import { Stars } from "./Stars";

/**
 * Kundenstimmen als Karten zum Durchklicken.
 * Bedienung: Pfeil-Buttons, Punkte, Pfeiltasten (wenn fokussiert) oder Wischen.
 * Kein automatisches Weiterblättern – Besucher bestimmen das Tempo selbst.
 */
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const count = items.length;
  const item = items[index];

  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  }

  function onTouchEnd(e: TouchEvent<HTMLDivElement>) {
    if (touchStart.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchStart.current = null;
  }

  const quote = item.highlight ?? item.comment ?? "";
  const hasMore = Boolean(item.highlight && item.comment && item.comment !== item.highlight);

  return (
    <div
      role="region"
      aria-roledescription="Karussell"
      aria-label="Kundenstimmen"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => (touchStart.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
      className="flex h-full flex-col rounded-4xl bg-cream-50 p-7 shadow-soft sm:p-10"
    >
      <div
        key={index}
        role="group"
        aria-roledescription="Karte"
        aria-label={`${index + 1} von ${count}`}
        aria-live="polite"
        className="flex flex-1 animate-fade-up flex-col"
      >
        <Quote className="size-9 text-sage-300" aria-hidden />
        <blockquote className="mt-4 font-serif text-2xl leading-snug text-sage-900 sm:text-[1.9rem]">
          „{quote}“
        </blockquote>

        {hasMore && (
          <details className="group mt-4">
            <summary className="inline-flex cursor-pointer list-none items-center gap-1 text-sm font-medium text-sage-700 underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Ganzes Feedback lesen</span>
              <span className="hidden group-open:inline">Weniger anzeigen</span>
            </summary>
            <div className="mt-3 max-h-64 space-y-3 overflow-y-auto pr-2 text-[0.95rem] leading-relaxed text-ink-muted">
              {item.comment!.split("\n\n").map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </details>
        )}

        <div className="mt-auto pt-7">
          <p className="font-medium text-sage-800">{item.author?.trim() || "Anonym"}</p>
          <p className="text-sm text-ink-muted">{formatMonth(item.date)}</p>
          <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs">
            {ratingCategories.map(({ id, label }) => (
              <div key={id} className="flex flex-col gap-1">
                <dt className="text-ink-muted">{label}</dt>
                <dd>
                  <Stars value={item.ratings[id]} size="sm" />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {count > 1 && (
        <div className="mt-8 flex items-center justify-between gap-4 border-t border-sage-900/8 pt-6">
          <div className="flex flex-wrap">
            {items.map((t, i) => (
              <button
                key={`${t.author ?? "anonym"}-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Feedback ${i + 1} von ${count} anzeigen`}
                aria-current={i === index ? "true" : undefined}
                className="grid size-7 place-items-center rounded-full"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-300",
                    i === index ? "w-6 bg-sage-700" : "w-2 bg-sage-300 hover:bg-sage-500",
                  )}
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="mr-1 hidden text-sm whitespace-nowrap text-ink-muted tabular-nums sm:inline" aria-hidden>
              {index + 1} / {count}
            </span>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Vorheriges Feedback"
              className="grid size-11 place-items-center rounded-full border border-sage-700/20 text-sage-800 transition-colors hover:border-sage-700 hover:bg-sage-50"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Nächstes Feedback"
              className="grid size-11 place-items-center rounded-full bg-sage-700 text-cream-50 transition-colors hover:bg-sage-800"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
