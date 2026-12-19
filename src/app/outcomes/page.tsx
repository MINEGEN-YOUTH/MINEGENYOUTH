import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { OUTCOMES } from "@/lib/data";
import { TrendingUp, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Expected Outcomes",
  description: "The results Mine Generation Youth aims to deliver — for members, communities, and Tanzania's mining sector.",
};

export default function OutcomesPage() {
  return (
    <>
      <PageHero
        eyebrow="Expected outcomes"
        title="What we aim to"
        titleAccent="deliver."
        lead="Through our three core activities — delivered with discipline, safety, and integrity — we expect to create lasting value for our members, our communities, and Tanzania's mining sector."
        image={IMAGES.processing}
        crumbs={[{ label: "Home", href: "/" }, { label: "Outcomes" }]}
      />

      {/* Outcomes grid */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }}>
        <Container size="wide">
          <Reveal><span className="eyebrow">Six expected results</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              The impact we <span className="italic-accent">intend to create.</span>
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OUTCOMES.map((o, i) => (
              <Reveal key={o.title} delay={i * 70}>
                <div className="bg-white border border-ink-600/30 p-7 h-full card-vibrate card-glow">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-11 h-11 border flex items-center justify-center" style={{ borderColor: "#c5a028", color: "#c5a028" }}>
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-[0.6rem] uppercase tracking-[0.18em] mb-1" style={{ color: "#c5a028" }}>
                        Outcome {String(i + 1).padStart(2, "0")}
                      </div>
                      <h3 className="font-display text-lg text-fg-light leading-tight">{o.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-fg-muted mt-4 leading-relaxed">{o.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Sustainability quote */}
      <section className="section-pad" style={{ background: "var(--color-ink-850)" }}>
        <Container size="narrow">
          <Reveal>
            <div className="text-center">
              <CheckCircle2 className="w-10 h-10 mx-auto mb-6" style={{ color: "#c5a028" }} />
              <p className="font-display text-2xl md:text-3xl text-fg-light leading-relaxed font-light italic">
                &ldquo;The sustainability of our activities depends on good management
                of revenue, expenditure, and group assets; reinvestment of part of
                revenue in developing activities; and building lasting relationships
                with clients, suppliers, financial institutions, and mining sector
                stakeholders.&rdquo;
              </p>
              <div className="mt-6 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-fg-muted">
                Mine Generation Youth — Project Proposal, Section 8
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
