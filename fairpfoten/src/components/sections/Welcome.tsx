"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import drawing from "../../../public/images/begruessung.webp";
import { cn } from "@/lib/cn";

const STORAGE_KEY = "begruessung-gesehen";

function Bubble({ children, side }: { children: string; side: "left" | "right" }) {
  return (
    <p
      className={cn(
        "bubble relative rounded-[1.75rem] border-[3px] border-sage-900 bg-cream-50 px-4 py-4 text-center text-lg leading-tight font-bold text-balance sm:px-7 sm:py-6 sm:text-2xl [@media(max-height:500px)]:py-2.5 [@media(max-height:500px)]:text-lg",
        side === "right" && "[animation-delay:0.9s]",
      )}
    >
      {children}
      <svg
        aria-hidden
        viewBox="0 0 32 30"
        className={cn(
          "absolute top-full -mt-[3px] h-7 w-8",
          side === "left" ? "left-[58%]" : "right-[62%] -scale-x-100",
        )}
      >
        <path d="M0 0 L30 28 L24 0Z" className="fill-cream-50" />
        <path
          d="M1.5 1.5 L30 28 L22.5 1.5"
          fill="none"
          strokeWidth="3"
          strokeLinejoin="round"
          className="stroke-sage-900"
        />
      </svg>
    </p>
  );
}

/**
 * Begrüßung beim allerersten Besuch der Startseite: Die beiden Hunde sprechen den Besucher an.
 * Ein Klick irgendwohin (oder Escape) schließt sie. Dass sie gesehen wurde, merkt sich nur der
 * Browser des Besuchers (localStorage, siehe Datenschutzerklärung).
 */
export function Welcome() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Speicher gesperrt: lieber gar nicht begrüßen als bei jedem Aufruf.
      return;
    }
    dialog.showModal();
  }, []);

  function remember() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ohne Speicher gibt es nichts zu merken.
    }
  }

  return (
    <dialog
      ref={ref}
      aria-label="Begrüßung"
      onClick={() => ref.current?.close()}
      onClose={remember}
      className="welcome m-0 h-dvh max-h-none w-full max-w-none cursor-pointer overflow-hidden bg-bark-300 text-sage-900"
    >
      <button
        type="button"
        aria-label="Begrüßung schließen"
        className="absolute top-4 right-4 z-10 grid size-12 cursor-pointer place-items-center"
      >
        <X className="size-7" aria-hidden />
      </button>
      <div className="flex h-full flex-col items-center justify-center px-4 pt-14 pb-4 [@media(max-height:500px)]:pt-4">
        <div className="grid w-full max-w-3xl grid-cols-2 [@media(max-height:500px)]:max-w-xl items-end gap-3 sm:gap-8">
          <Bubble side="left">Willkommen auf meiner Webseite.</Bubble>
          <Bubble side="right">Klick einfach irgendwo, um dich umzuschauen.</Bubble>
        </div>
        <Image
          src={drawing}
          alt="Gezeichnete Border Collies sitzen nebeneinander, der rechte winkt mit der Pfote"
          loading="eager"
          className="mt-9 h-auto w-[min(94vw,68dvh)]"
        />
      </div>
    </dialog>
  );
}
