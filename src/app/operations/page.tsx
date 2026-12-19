import Image from "next/image";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { ACTIVITIES, PHASES, OPERATING_AREA } from "@/lib/data";
import { OperationsMapClient } from "@/components/common/OperationsMapClient";
import { MapPin, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Operations",
  description: "Mine Generation Youth's three core activities, operating area in Geita Region, and four-phase implementation approach.",
};

export default function OperationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our operations"
        title="Three activities, one region,"
        titleAccent="a disciplined approach."
        lead="We concentrate on three interconnected activities delivered across four implementation phases, operating in Geita Region — part of Tanzania's Lake Victoria Gold Field."
        image={IMAGES.haul_truck}
        crumbs={[{ label: "Home", href: "/" }, { label: "Operations" }]}
      />

      {/* Activities detail */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }}>
        <Container size="wide">
          <Reveal><span className="eyebrow">Core activities</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              What we do — <span className="italic-accent">in detail.</span>
            </h2>
          </Reveal>

          <div className="mt-14 flex flex-col gap-16">
            {ACTIVITIES.map((a, i) => (
              <Reveal key={a.id} delay={i * 60}>
                <article id={a.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center scroll-mt-32">
                  <div className={`relative aspect-[4/3] overflow-hidden border border-ink-600/30 img-zoom ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                    <Image src={a.image} alt={a.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                    <div className="absolute top-4 left-4 font-mono text-[0.6rem] uppercase tracking-[0.2em] px-2.5 py-1" style={{ background: "rgba(6,21,53,0.85)", color: "#d4af37" }}>
                      Activity {a.index}
                    </div>
                  </div>
                  <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                    <span className="mono-label">Activity {a.index}</span>
                    <h3 className="display-3 mt-3 text-fg-light">{a.shortName}</h3>
                    <p className="font-display italic text-lg mt-2" style={{ color: "#c5a028" }}>{a.summary}</p>
                    <p className="body-text mt-5 text-base leading-relaxed">{a.description}</p>
                    <div className="mt-6">
                      <div className="mono-label mb-3">Scope of work</div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {a.scope.map((s) => (
                          <li key={s} className="flex items-start gap-2 text-sm text-fg-soft">
                            <span style={{ color: "#c5a028" }} className="mt-0.5 flex-shrink-0">→</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-850)" }} id="map">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-start">
            <div>
              <Reveal><span className="eyebrow">Operating area</span></Reveal>
              <Reveal delay={80}>
                <h2 className="display-2 mt-6 text-fg-light">
                  Geita Region, <span className="italic-accent">Tanzania.</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="body-text mt-6 max-w-md">{OPERATING_AREA.description}</p>
              </Reveal>
              <Reveal delay={200}>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {OPERATING_AREA.context.map((c) => (
                    <div key={c.label} className="bg-white border border-ink-600/30 p-4 card-vibrate card-glow">
                      <div className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-fg-muted">{c.label}</div>
                      <div className="font-display text-base text-fg-light mt-1">{c.value}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <div className="relative h-[500px] border border-ink-600/30 bg-white">
                <OperationsMapClient />
                <div className="absolute top-4 left-4 z-[400] font-mono text-[0.6rem] uppercase tracking-[0.18em] bg-white/90 px-3 py-1.5 border border-ink-600/30" style={{ color: "#0b1f4d" }}>
                  <MapPin className="inline w-3 h-3 mr-1" style={{ color: "#c5a028" }} />
                  Geita Region · Tanzania
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Implementation phases */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }} id="phases">
        <Container>
          <Reveal><span className="eyebrow">Implementation approach</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              Four phases, <span className="italic-accent">disciplined delivery.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="body-text mt-5 max-w-2xl">
              Implementation takes place in phases to ensure each activity is
              established with adequate preparation and supervised effectively.
              Each specific project or activity has its own work plan and budget,
              submitted and approved in line with the group constitution.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PHASES.map((p, i) => (
              <Reveal key={p.index} delay={i * 70}>
                <div className="bg-white border border-ink-600/30 p-7 h-full relative">
                  <div className="font-mono text-3xl font-light" style={{ color: "#c5a028" }}>{p.index}</div>
                  <h3 className="font-display text-lg text-fg-light mt-3">{p.name}</h3>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] mt-1" style={{ color: "#0b1f4d" }}>{p.summary}</p>
                  <p className="text-sm text-fg-muted mt-4 leading-relaxed">{p.description}</p>
                  {i < PHASES.length - 1 && (
                    <div className="hidden lg:block absolute -right-2.5 top-1/2 -translate-y-1/2 z-10" style={{ color: "#ccb898" }}>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Monitoring note */}
      <section className="section-pad" style={{ background: "var(--color-ink-850)" }}>
        <Container size="narrow">
          <Reveal>
            <div className="bg-white border-l-4 p-7" style={{ borderColor: "#c5a028" }}>
              <div className="font-mono text-[0.6rem] uppercase tracking-[0.18em] mb-2" style={{ color: "#c5a028" }}>Management & governance</div>
              <p className="body-text text-base leading-relaxed">
                All activities are managed by the Executive Committee on behalf of
                members. The Committee coordinates plans, monitors implementation,
                and ensures General Assembly decisions are executed. All revenue
                and expenditure are recorded, payment documents are retained, and
                financial reports are presented to members in accordance with the
                constitution.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
