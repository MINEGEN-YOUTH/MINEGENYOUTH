"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { IMAGES } from "@/lib/images";

const HERO_SLIDES = [
  {
    src: IMAGES.hero_openpit,
    alt: "Open-pit gold mine terraces in Tanzania at golden hour",
  },
  {
    src: IMAGES.activity_mining,
    alt: "Geita open-pit gold mining operations in Tanzania",
  },
  {
    src: IMAGES.haul_truck,
    alt: "Mining haul truck on open-pit haul road in East Africa",
  },
  {
    src: IMAGES.drilling,
    alt: "Diamond core exploration drilling crew in Tanzania",
  },
  {
    src: IMAGES.activity_processing,
    alt: "Mineral processing and beneficiation plant",
  },
] as const;

const SLIDE_INTERVAL_MS = 6000;

export function HeroSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              loading={idx === 0 ? "eager" : "lazy"}
              sizes="100vw"
              className={`object-cover transition-transform duration-[7000ms] ease-out ${
                isActive ? "scale-110" : "scale-100"
              }`}
            />
          </div>
        );
      })}
      {/* Deep navy readability gradient + subtle golden atmospheric lighting */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#061535] via-[#0b1f4d]/72 to-[#0b1f4d]/48" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#061535]/88 via-[#0b1f4d]/36 to-transparent" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 78% 26%, rgba(212, 175, 55, 0.14) 0%, transparent 48%)",
        }}
      />
      {/* Subtle technological orbital ring motif on large screens */}
      <div className="hidden lg:block absolute -right-28 top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-[#d4af37]/15">
        <div className="absolute inset-12 rounded-full border border-[#d4af37]/10" />
        <div className="absolute inset-0 rounded-full logo-orbit-track">
          <span className="absolute left-1/2 -top-[3px] -translate-x-1/2 w-[6px] h-[6px] rounded-full logo-orbit-particle opacity-70" />
        </div>
      </div>
      <div className="absolute inset-0 scanlines opacity-35" />
    </div>
  );
}
