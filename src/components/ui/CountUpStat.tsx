"use client";

import { useEffect, useRef, useState } from "react";

type CountUpStatProps = {
  value: number | string;
  durationMs?: number;
};

export function CountUpStat({ value, durationMs = 1100 }: CountUpStatProps) {
  const target = typeof value === "number" ? value : Number.parseInt(value, 10);
  const isNumeric = Number.isFinite(target);
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);
  const [displayValue, setDisplayValue] = useState<number>(isNumeric ? target : 0);

  useEffect(() => {
    if (!isNumeric || hasAnimatedRef.current) return;
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || target <= 0) {
      hasAnimatedRef.current = true;
      return;
    }

    let rafId = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || hasAnimatedRef.current) continue;
          hasAnimatedRef.current = true;
          observer.disconnect();

          const start = performance.now();
          const step = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / durationMs, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.max(1, Math.round(eased * target)));
            if (progress < 1) {
              rafId = window.requestAnimationFrame(step);
            } else {
              setDisplayValue(target);
            }
          };

          rafId = window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isNumeric, target, durationMs]);

  if (!isNumeric) {
    return <span>{value}</span>;
  }

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
    </span>
  );
}
