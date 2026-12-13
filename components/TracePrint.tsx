"use client";

// The Stack terminal's one-time print-out. Same rule as Reveal.tsx: the server
// HTML is the finished terminal, and only after mount, and only if the card
// starts below the fold (and motion is allowed), are its rows hidden — off
// screen, so unseen — and printed once when the card scrolls into view. The
// states are `data-print` values; globals.css (STACK) does the animating.

import { useEffect, useRef, type ReactNode } from "react";
import { FOLD, VIEWPORT } from "@/lib/motion";

export default function TracePrint({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = ref.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (card.getBoundingClientRect().top < window.innerHeight * FOLD) return;

    card.dataset.print = "armed";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        card.dataset.print = "run";
      },
      { threshold: VIEWPORT.amount },
    );
    observer.observe(card);

    return () => {
      observer.disconnect();
      delete card.dataset.print;
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
