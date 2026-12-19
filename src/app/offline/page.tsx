import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SITE } from "@/lib/site";
import { OfflineFallbackActions } from "@/components/pwa/OfflineFallbackActions";

export const metadata: Metadata = {
  title: "Offline",
  description:
    "Internet connection unavailable. An active connection is required for live MINEGEN YOUTH platform features.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <section
      className="relative min-h-[82vh] flex items-center pt-28 pb-20 overflow-hidden border-b border-ink-600/30"
      style={{ background: "var(--color-ink-900)" }}
    >
      <div className="absolute inset-0 scanlines opacity-30" />
      <Container size="narrow" className="relative">
        <div className="bg-white border border-ink-600/30 p-8 md:p-12 shadow-sm">
          <div className="flex items-center gap-4 pb-6 border-b border-ink-600/20">
            <Image
              src="/mgy-logo.jpg"
              alt="MINEGEN YOUTH official logo"
              width={56}
              height={56}
              className="rounded-full"
              priority
            />
            <div>
              <div className="font-display text-xl font-semibold" style={{ color: "#0b1f4d" }}>
                {SITE.name}
              </div>
              <div
                className="font-mono text-[0.6rem] uppercase tracking-[0.18em] mt-0.5"
                style={{ color: "#c5a028" }}
              >
                {SITE.tagline}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <span className="eyebrow">Connection unavailable</span>
            <h1 className="display-2 mt-5 text-fg-light">
              You are currently <span className="italic-accent">offline.</span>
            </h1>
            <p className="body-text mt-5 text-base leading-relaxed">
              Your device cannot reach the MINEGEN YOUTH servers right now. An
              active internet connection is required to access live platform
              features, interactive maps, contact submissions, and the latest
              published updates.
            </p>
            <p className="text-sm text-fg-muted mt-3 leading-relaxed">
              Previously visited public pages and static resources may remain
              available while offline. Reconnect to Wi-Fi or mobile data and
              select Retry below.
            </p>

            <OfflineFallbackActions />
          </div>
        </div>
      </Container>
    </section>
  );
}
