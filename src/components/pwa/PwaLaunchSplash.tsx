"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SITE } from "@/lib/site";

const SPLASH_SESSION_KEY = "mgy-pwa-splash-shown";

function isInstalledPwaLaunch(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: window-controls-overlay)").matches ||
    nav.standalone === true ||
    document.referrer.startsWith("android-app://")
  );
}

function triggerSubtleHaptic(): void {
  try {
    if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function") {
      return;
    }
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (!isCoarsePointer) return;
    navigator.vibrate([12, 28, 10]);
  } catch {
    // Gracefully ignore when browser blocks vibration without user gesture or lacks support.
  }
}

export function PwaLaunchSplash() {
  const [phase, setPhase] = useState<"hidden" | "visible" | "exiting">("hidden");

  useEffect(() => {
    if (!isInstalledPwaLaunch()) return;

    try {
      if (sessionStorage.getItem(SPLASH_SESSION_KEY) === "1") return;
      sessionStorage.setItem(SPLASH_SESSION_KEY, "1");
    } catch {
      // Continue safely if sessionStorage is restricted.
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const showTimer = window.setTimeout(() => {
      setPhase("visible");
      if (!reducedMotion) {
        triggerSubtleHaptic();
      }
    }, 0);

    const holdMs = reducedMotion ? 650 : 1250;
    const exitMs = reducedMotion ? 200 : 380;

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
    }, holdMs);

    const hideTimer = window.setTimeout(() => {
      setPhase("hidden");
    }, holdMs + exitMs);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 transition-opacity duration-300 ease-out ${
        phase === "exiting" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        background:
          "radial-gradient(circle at 50% 42%, rgba(212, 175, 55, 0.12) 0%, rgba(13, 16, 21, 0.98) 46%, #0d1015 100%)",
      }}
    >
      {/* Orbital centerpiece */}
      <div className="relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32">
        {/* Soft golden ambient glow */}
        <div
          className="absolute inset-1 rounded-full blur-xl opacity-55"
          style={{
            background:
              "radial-gradient(circle, rgba(212,175,55,0.45) 0%, rgba(197,160,40,0.08) 65%, transparent 100%)",
          }}
        />

        {/* Thin golden orbital ring */}
        <div
          className="absolute inset-0 rounded-full"
          style={{ border: "1px solid rgba(212, 175, 55, 0.65)" }}
        />

        {/* Rotating glowing particle along the ring */}
        <div className="absolute inset-0 rounded-full logo-orbit-track">
          <span className="absolute left-1/2 -top-[3px] -translate-x-1/2 w-[6px] h-[6px] rounded-full logo-orbit-particle" />
        </div>

        {/* Stationary official MINEGEN YOUTH logo */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden bg-white shadow-2xl ring-1 ring-[#d4af37]/50">
          <Image
            src="/mgy-logo.jpg"
            alt="MINEGEN YOUTH"
            width={96}
            height={96}
            className="w-full h-full rounded-full object-cover"
            priority
          />
        </div>
      </div>

      {/* Brand name reveal */}
      <div className="mt-6 text-center pwa-splash-text">
        <div
          className="font-display text-2xl sm:text-3xl font-light tracking-[0.08em]"
          style={{ color: "#faf5ed" }}
        >
          {SITE.name}
        </div>
        <div
          className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.24em]"
          style={{ color: "#d4af37" }}
        >
          {SITE.tagline}
        </div>
      </div>
    </div>
  );
}
