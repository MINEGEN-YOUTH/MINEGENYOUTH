import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { MEMBERS, TOTAL_MEMBERS, DISCIPLINES, LEADERSHIP } from "@/lib/data";
import { CountUpStat } from "@/components/ui/CountUpStat";
import { Award } from "lucide-react";

export const metadata = {
  title: "Our Team",
  description: "The 13 members of Mine Generation Youth — qualified across mining, geology and geothermal resources, metallurgy, geomatics, and engineering geology.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title={`${TOTAL_MEMBERS} members,`}
        titleAccent="five disciplines."
        lead="Mine Generation Youth brings together young professionals from the University of Dar es Salaam, School of Mines and Geosciences. Below are our registered members and their academic programmes."
        image={IMAGES.safety}
        crumbs={[{ label: "Home", href: "/" }, { label: "Team" }]}
      />

      {/* === LEADERSHIP STRUCTURE === */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-850)" }}>
        <Container size="wide">
          <Reveal><span className="eyebrow">Leadership structure</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              Executive Committee — <span className="italic-accent">the team that leads.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="body-text mt-5 max-w-2xl">
              All activities are managed by the Executive Committee on behalf of members,
              in line with the authority and responsibilities defined in the group constitution.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP.map((leader, i) => (
              <Reveal key={`${leader.position}-${leader.name}`} delay={i * 70}>
                <div className="bg-white p-7 h-full flex flex-col mgy-card card-vibrate card-glow">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="flex-shrink-0 w-12 h-12 rounded-[12px] border flex items-center justify-center" style={{ borderColor: "#c5a028", color: "#c5a028", background: "rgba(197,160,40,0.08)" }}>
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[0.6rem] uppercase tracking-[0.18em]" style={{ color: "#c5a028" }}>
                        {leader.position}
                      </div>
                      <h3 className="font-display text-lg text-fg-light leading-tight mt-1">{leader.name}</h3>
                    </div>
                  </div>
                  <div className="mt-auto pt-4 border-t border-ink-600/20">
                    <p className="text-xs text-fg-muted leading-relaxed">{leader.course}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Members list */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }}>
        <Container size="wide">
          <div className="flex items-end justify-between mb-10 pb-6 border-b border-ink-600/30">
            <div>
              <Reveal><span className="eyebrow">Registered members</span></Reveal>
              <Reveal delay={80}>
                <h2 className="display-2 mt-5 text-fg-light">
                  All <CountUpStat value={TOTAL_MEMBERS} /> members
                </h2>
              </Reveal>
            </div>
            <Reveal delay={140}>
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-fg-muted">
                University of Dar es Salaam
              </span>
            </Reveal>
          </div>

          {/* Members grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {MEMBERS.map((m, i) => (
              <Reveal key={m.index} delay={Math.min(i * 40, 200)}>
                <div className="bg-white p-6 h-full flex items-start gap-4 mgy-card">
                  <div className="flex-shrink-0 w-12 h-12 rounded-[12px] border flex items-center justify-center font-mono text-sm" style={{ borderColor: "#c5a028", color: "#c5a028" }}>
                    {m.index}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-base text-fg-light leading-tight">{m.name}</h3>
                    <p className="text-xs text-fg-muted mt-2 leading-relaxed">{m.program}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

        </Container>
      </section>

      {/* Discipline breakdown */}
      <section className="section-pad" style={{ background: "var(--color-ink-850)" }}>
        <Container>
          <Reveal><span className="eyebrow">Discipline breakdown</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              Our team by <span className="italic-accent">specialisation.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {DISCIPLINES.map((d, i) => (
              <Reveal key={d.id} delay={i * 60}>
                <div className="bg-white p-5 text-center mgy-card">
                  <div className="font-display text-4xl font-light" style={{ color: "#c5a028" }}>
                    <CountUpStat value={d.count} />
                  </div>
                  <div className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-fg-muted mt-1">members</div>
                  <div className="font-display text-xs text-fg-light mt-3 leading-tight">{d.name}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={200}>
            <p className="mt-8 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-fg-muted">
              Member details are based on the group&rsquo;s official register.
            </p>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
