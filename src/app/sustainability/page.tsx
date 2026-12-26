import Image from "next/image";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { PILLARS } from "@/lib/data";

export const metadata = {
  title: "Sustainability",
  description: "How Mine Generation Youth upholds health and safety, environmental protection, legal compliance, and accountable governance.",
};

export default function SustainabilityPage() {
  return (
    <>
      <PageHero
        eyebrow="Responsibility"
        title="Safety, environment, compliance —"
        titleAccent="by design."
        lead="In all our activities, we prioritise occupational health and safety, environmental protection, and full legal compliance. We do not begin any activity that requires a license or permit before obtaining the necessary authorisation."
        image={IMAGES.rehab}
        crumbs={[{ label: "Home", href: "/" }, { label: "Sustainability" }]}
      />

      {/* Intro */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20">
            <div className="lg:sticky lg:top-32">
              <Reveal><span className="eyebrow">Our framework</span></Reveal>
              <Reveal delay={80}>
                <h2 className="display-2 mt-6 text-fg-light">
                  Four pillars, <span className="italic-accent">one constitution.</span>
                </h2>
              </Reveal>
            </div>
            <div>
              <Reveal delay={120}>
                <p className="body-text text-base md:text-lg leading-relaxed">
                  Mine Generation Youth conducts its activities in accordance with
                  the laws of the United Republic of Tanzania, the regulations and
                  conditions of authorities overseeing the mining sector, and the
                  procedures of the University and the MBT programme.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="body-text text-base md:text-lg leading-relaxed mt-5">
                  Our group constitution — built on youth participation, integrity,
                  transparency, accountability, workplace safety, and environmental
                  protection — is the foundation of everything we do.
                </p>
              </Reveal>
              <Reveal delay={280}>
                <div className="mt-8 rule-copper" />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Pillars */}
      {PILLARS.map((p, idx) => (
        <section
          key={p.id}
          id={p.id}
          className={`section-pad border-b border-ink-600/30 scroll-mt-24 ${
            idx % 2 === 0 ? "bg-white" : ""
          }`}
          style={idx % 2 === 0 ? { background: "var(--color-ink-850)" } : { background: "var(--color-ink-900)" }}
        >
          <Container size="wide">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
              idx % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
            }`}>
              <Reveal>
                <div className="relative aspect-[4/3] overflow-hidden border border-ink-600/30 rounded-[18px] img-zoom">
                  <Image src={p.image} alt={p.name} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  <div className="absolute top-4 left-4 font-mono text-[0.6rem] uppercase tracking-[0.2em] px-2.5 py-1" style={{ background: "rgba(6,21,53,0.85)", color: "#d4af37" }}>
                    Pillar {String(idx + 1).padStart(2, "0")}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div>
                  <span className="mono-label">Pillar {String(idx + 1).padStart(2, "0")}</span>
                  <h2 className="display-2 mt-3 text-fg-light">{p.name}</h2>
                  <p className="font-display italic text-xl mt-3" style={{ color: "#c5a028" }}>{p.principle}</p>
                  <p className="body-text mt-5 text-base leading-relaxed">{p.description}</p>
                  <div className="mt-7">
                    <div className="mono-label mb-4">Commitments</div>
                    <ul className="flex flex-col gap-3">
                      {p.commitments.map((c) => (
                        <li key={c} className="flex items-start gap-3 text-sm text-fg-soft leading-relaxed">
                          <span style={{ color: "#c5a028" }} className="mt-0.5 flex-shrink-0">→</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      {/* Standards */}
      <section className="py-14" style={{ background: "var(--color-ink-850)" }}>
        <Container>
          <Reveal>
            <div className="text-center">
              <span className="mono-label">Aligned with</span>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 font-display text-lg text-fg-muted">
                <span>Laws of the United Republic of Tanzania</span>
                <span style={{ color: "#ccb898" }}>·</span>
                <span>Ministry of Minerals regulations</span>
                <span style={{ color: "#ccb898" }}>·</span>
                <span>University of Dar es Salaam</span>
                <span style={{ color: "#ccb898" }}>·</span>
                <span>MBT Programme</span>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
