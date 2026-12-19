"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";

const emptySubscribe = () => () => {};

/**
 * Reveal — fade-and-rise on scroll into view.
 * Falls back to visible after 1.5s if IntersectionObserver fails.
 * Respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span" | "article";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" }
    );
    io.observe(el);

    const fallback = setTimeout(() => setVisible(true), 1500);

    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, []);

  const Component = Tag as React.ElementType;
  // Only add 'reveal-pending' (which hides content) after mount, so
  // server-rendered HTML is visible by default
  const stateClass = !mounted ? "" : visible ? "is-visible" : "reveal-pending";
  return (
    <Component
      ref={ref}
      className={`reveal ${stateClass} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  );
}
