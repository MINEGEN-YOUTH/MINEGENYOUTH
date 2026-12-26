import Link from "next/link";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/site";
import { VALUES, OPERATING_AREA, TOTAL_MEMBERS, DISCIPLINES } from "@/lib/data";
import { CountUpStat } from "@/components/ui/CountUpStat";
import { OrbitalAccent } from "@/components/ui/OrbitalAccent";
import { Compass, Eye, Shield, Users, Scale, TrendingUp, ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "About Us",
  description: "Mine Generation Youth — a youth mining enterprise from the University of Dar es Salaam, School of Mines and Geosciences.",
};

const ICONS: Record<string, React.ElementType> = {
  shield: Shield,
  "hard-hat": Compass,
  leaf: Eye,
  users: Users,
  scale: Scale,
  "trending-up": TrendingUp,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Youth, education and opportunity in"
        titleAccent="Tanzania's mineral sector."
        lead="Mine Generation Youth is a group of young professionals from the University of Dar es Salaam, School of Mines and Geosciences, participating in the Mining for a Brighter Tomorrow (MBT) programme under the Ministry of Minerals."
        image={IMAGES.exploration}
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />

      {/* Mission */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
            <div className="lg:sticky lg:top-32">
              <Reveal>
                <div className="flex items-center gap-3">
                  <OrbitalAccent sizeClass="w-7 h-7" />
                  <span className="eyebrow">Our mission</span>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="display-2 mt-6 text-fg-light">
                  To participate fully in the <span className="italic-accent">mineral value chain</span> through legitimate, viable, and sustainable activities.
                </h2>
              </Reveal>
            </div>
            <div>
              <Reveal delay={120}>
                <p className="body-text text-base md:text-lg leading-relaxed">
                  The mining sector holds an important place in growing Tanzania&rsquo;s
                  economy, creating employment, and offering business opportunities
                  for young people. To benefit from these opportunities, youth need
                  to participate in production, processing, value addition, and the
                  supply of services needed by sector stakeholders.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="body-text text-base md:text-lg leading-relaxed mt-5">
                  Recognising these opportunities, the members of Mine Generation
                  Youth came together to combine their academic training and
                  capabilities to establish economically viable activities in the
                  mining sector. The group agreed on three core activities: small-scale
                  mining and professional consulting; exploration and value addition;
                  and mining supplies and services.
                </p>
              </Reveal>
              <Reveal delay={280}>
                <div className="mt-8 rule-copper" />
              </Reveal>
            </div>
          </div>

          {/* Institution cards */}
          <Reveal delay={120}>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="bg-white p-7 mgy-card">
                <div className="font-mono text-[0.6rem] uppercase tracking-[0.18em] mb-2" style={{ color: "#c5a028" }}>Institution</div>
                <div className="font-display text-lg text-fg-light">{SITE.institution}</div>
                <div className="text-sm text-fg-muted mt-1">{SITE.school}</div>
              </div>
              <div className="bg-white p-7 mgy-card">
                <div className="font-mono text-[0.6rem] uppercase tracking-[0.18em] mb-2" style={{ color: "#c5a028" }}>Programme</div>
                <div className="font-display text-lg text-fg-light">{SITE.program}</div>
                <div className="text-sm text-fg-muted mt-1">{SITE.ministry}</div>
              </div>
              <div className="bg-white p-7 mgy-card">
                <div className="font-mono text-[0.6rem] uppercase tracking-[0.18em] mb-2" style={{ color: "#c5a028" }}>Operating Area</div>
                <div className="font-display text-lg text-fg-light">{OPERATING_AREA.region}</div>
                <div className="text-sm text-fg-muted mt-1">{OPERATING_AREA.country}</div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Values */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-850)" }} id="values">
        <Container>
          <Reveal><span className="eyebrow">Our values</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              Six principles guide everything we do.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {VALUES.map((v, i) => {
              const Icon = ICONS[v.icon] || Shield;
              return (
                <Reveal key={v.title} delay={i * 60}>
                  <div className="bg-white p-7 h-full mgy-card card-vibrate card-glow">
                    <div className="w-11 h-11 rounded-[12px] border flex items-center justify-center mb-5" style={{ borderColor: "#c5a028", color: "#c5a028" }}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl text-fg-light">{v.title}</h3>
                    <p className="text-sm text-fg-muted mt-3 leading-relaxed">{v.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Team preview */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }} id="team">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Reveal><span className="eyebrow">Our team</span></Reveal>
              <Reveal delay={80}>
                <h2 className="display-2 mt-6 text-fg-light">
                  <CountUpStat value={TOTAL_MEMBERS} /> members, <span className="italic-accent">five disciplines.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={140}>
              <Link href="/team" className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors group" style={{ color: "#c5a028" }}>
                Meet the team <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </Reveal>
          </div>
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {DISCIPLINES.map((d) => (
                <div key={d.id} className="bg-white p-5 mgy-card card-vibrate card-glow">
                  <div className="font-display text-3xl font-light" style={{ color: "#c5a028" }}>
                    <CountUpStat value={d.count} />
                  </div>
                  <div className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-fg-muted mt-1">members</div>
                  <div className="font-display text-sm text-fg-light mt-3 leading-tight">{d.name}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Footer CTA */}
      <section className="relative py-24 md:py-32 overflow-hidden" style={{ background: "var(--color-ink-850)" }}>
        <Container>
          <div className="relative max-w-4xl mx-auto text-center">
            <Reveal>
              <h2 className="display-2 mt-6 text-fg-light">
                Want to know more about <span className="italic-accent">our proposal?</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="lead mt-7 max-w-2xl mx-auto">
                Read the full project proposal and implementation plan, or get in
                touch with the group directly.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link href="/contact" className="group inline-flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] px-8 py-4 transition-all" style={{ background: "#c5a028", color: "#0b1f4d" }}>
                  Contact us
                </Link>
                <Link href="/operations" className="group inline-flex items-center gap-3 border font-mono text-[0.72rem] uppercase tracking-[0.14em] px-8 py-4 transition-all" style={{ borderColor: "var(--color-ink-600)", color: "var(--color-fg-light)" }}>
                  Our activities
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
