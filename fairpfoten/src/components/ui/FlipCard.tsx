"use client";

import { RotateCw } from "lucide-react";
import { useId, useState } from "react";

function TurnHint() {
  return (
    <p className="mt-auto flex items-center gap-2 pt-5 font-bold text-bark-600" aria-hidden>
      <RotateCw className="flip-card__icon size-5" />
      Umdrehen
    </p>
  );
}

/** Karte zum Umdrehen: vorne nur der Titel, hinten Titel und Text. Jede Karte merkt sich ihren Zustand selbst. */
export function FlipCard({ title, text }: { title: string; text: string }) {
  const [flipped, setFlipped] = useState(false);
  const backId = useId();

  return (
    <div className="flip-card" data-flipped={flipped}>
      <div className="flip-card__inner">
        <div className="flip-card__side bg-cream-100" aria-hidden={flipped}>
          <h3 className="text-3xl">{title}</h3>
          <TurnHint />
        </div>
        <div id={backId} className="flip-card__side flip-card__side--back bg-cream-100" aria-hidden={!flipped}>
          <h3 className="text-3xl">{title}</h3>
          <p className="mt-3 leading-relaxed text-ink-muted">{text}</p>
          <TurnHint />
        </div>
      </div>
      {/* Liegt still über der Karte, damit sie beim Kippen nicht unter dem Mauszeiger wegflackert. */}
      <button
        type="button"
        className="absolute inset-0 z-10 cursor-pointer"
        aria-expanded={flipped}
        aria-controls={backId}
        aria-label={`Karte „${title}“ umdrehen`}
        onClick={() => setFlipped((f) => !f)}
      />
    </div>
  );
}
