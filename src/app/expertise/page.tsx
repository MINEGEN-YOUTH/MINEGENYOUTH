import Image from "next/image";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { DISCIPLINES, ACTIVITIES } from "@/lib/data";
import { CountUpStat } from "@/components/ui/CountUpStat";

export const metadata = {
  title: "Expertise",
  description: "Five academic disciplines and three core activities covering the full mineral value chain.",
};

export default function ExpertisePage() {
  return (
    <>
      <PageHero
        eyebrow="Our expertise"
        title="Five disciplines, three activities,"
        titleAccent="one value chain."
        lead="Our members hold qualifications across five mining and geoscience disciplines — mining engineering, geology and geothermal resources, metallurgy, geomatics, and engineering geology. Together they cover the full mineral value chain from exploration to market."
        image={IMAGES.drilling}
        crumbs={[{ label: "Home", href: "/" }, { label: "Expertise" }]}
      />

      {/* Disciplines */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }}>
        <Container size="wide">
          <Reveal><span className="eyebrow">Academic disciplines</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              What our members are <span className="italic-accent">qualified to do.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISCIPLINES.map((d, i) => (
              <Reveal key={d.id} delay={i * 70}>
                <div className="bg-white overflow-hidden h-full mgy-card">
                  <div className="relative aspect-[16/10] img-zoom">
                    <Image src={d.image} alt={d.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f4d]/60 to-transparent" />
                    <div className="absolute bottom-3 right-3 font-display text-4xl font-light" style={{ color: "#d4af37" }}>
                      <CountUpStat value={d.count} />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="font-mono text-[0.6rem] uppercase tracking-[0.18em] mb-2" style={{ color: "#c5a028" }}>
                      {d.count} member{d.count > 1 ? "s" : ""}
                    </div>
                    <h3 className="font-display text-xl text-fg-light">{d.name}</h3>
                    <p className="text-sm text-fg-muted mt-3 leading-relaxed">{d.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Activities mapping */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-850)" }}>
        <Container>
          <Reveal><span className="eyebrow">Activities & disciplines</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              How our disciplines <span className="italic-accent">map to activities.</span>
            </h2>
          </Reveal>

          <div className="mt-12 flex flex-col gap-6">
            {ACTIVITIES.map((a, i) => (
              <Reveal key={a.id} delay={i * 70}>
                <div id={a.id} className="bg-white p-7 scroll-mt-32 mgy-card">
                  <div className="flex items-start gap-5">
                    <div className="font-mono text-3xl font-light flex-shrink-0" style={{ color: "#c5a028" }}>{a.index}</div>
                    <div className="flex-1">
                      <h3 className="font-display text-xl text-fg-light">{a.shortName}</h3>
                      <p className="text-sm text-fg-muted mt-2">{a.summary}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {a.scope.map((s) => (
                          <span key={s} className="px-3 py-1.5 border border-ink-600/40 text-[0.7rem] text-fg-soft font-mono uppercase tracking-[0.1em]">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
