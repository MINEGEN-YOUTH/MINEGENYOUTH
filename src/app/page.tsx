import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/site";
import { ACTIVITIES, PHASES, VALUES, OPERATING_AREA, TOTAL_MEMBERS, DISCIPLINES } from "@/lib/data";
import { OperationsMapClient } from "@/components/common/OperationsMapClient";
import { HeroSlideshow } from "@/components/common/HeroSlideshow";
import { CountUpStat } from "@/components/ui/CountUpStat";
import { OrbitalAccent } from "@/components/ui/OrbitalAccent";
import { ArrowRight, ArrowUpRight, Download, FileText } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* === HERO === */}
      <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden">
        <HeroSlideshow />

        <div className="relative z-10 flex-1 flex items-center pt-32 pb-20">
          <div className="container-site w-full">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 mb-8 hero-reveal">
                <span className="h-px w-12" style={{ background: "#d4af37" }} />
                <span className="font-mono text-[0.7rem] uppercase tracking-[0.24em]" style={{ color: "#d4af37" }}>
                  University of Dar es Salaam · School of Mines & Geosciences
                </span>
              </div>

              <h1 className="font-display font-light text-[2.75rem] md:text-[4rem] lg:text-[5rem] leading-[1] tracking-tight hero-reveal hero-reveal-delay-1" style={{ color: "#faf5ed" }}>
                Discover. Develop. Extract —
                <br />
                <span className="italic font-light" style={{ color: "#d4af37" }}>
                  youth powering Tanzania&rsquo;s
                </span>
                <br />
                mineral value chain.
              </h1>

              <p className="mt-8 text-lg md:text-xl leading-relaxed max-w-2xl hero-reveal hero-reveal-delay-2" style={{ color: "#e2d4ba" }}>
                Mine Generation Youth is a youth mining enterprise from the
                University of Dar es Salaam, participating in the Mining for a
                Brighter Tomorrow (MBT) programme. We operate across small-scale
                mining, processing, and mining services in Geita Region,
                Tanzania.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4 hero-reveal hero-reveal-delay-3">
                <Link
                  href="/operations"
                  className="group inline-flex items-center gap-3 rounded-[10px] font-mono text-[0.72rem] uppercase tracking-[0.14em] px-7 py-4 transition-all duration-300 hover:brightness-105"
                  style={{ background: "#c5a028", color: "#0b1f4d", fontWeight: 600 }}
                >
                  Our core activities
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 rounded-[10px] border font-mono text-[0.72rem] uppercase tracking-[0.14em] px-7 py-4 transition-all duration-300 hover:border-[#d4af37]/70 hover:bg-[#061535]/40"
                  style={{ borderColor: "rgba(250,245,237,0.3)", color: "#faf5ed" }}
                >
                  About our group
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t" style={{ borderColor: "rgba(212,175,55,0.2)", background: "rgba(6,21,53,0.6)", backdropFilter: "blur(6px)" }}>
          <div className="container-site py-4 flex items-center justify-between gap-6">
            <div className="flex items-center gap-2" style={{ color: "#d4af37" }}>
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em]">
                {SITE.tagline}
              </span>
            </div>
            <div className="hidden md:flex items-center gap-4 font-mono text-[0.62rem] uppercase tracking-[0.18em]" style={{ color: "#a8b5d0" }}>
              <span>{SITE.program}</span>
            </div>
          </div>
        </div>
      </section>

      {/* === BRAND MARQUEE — MINEGEN YOUTH scrolling continuously === */}
      <div className="py-3 overflow-hidden" style={{ background: "#0b1f4d", borderTop: "1px solid rgba(212,175,55,0.3)", borderBottom: "1px solid rgba(212,175,55,0.3)" }}>
        <div className="brand-marquee">
          <div className="brand-marquee-track font-display font-light text-2xl md:text-4xl tracking-[0.15em]" style={{ color: "#d4af37" }}>
            <span>MINEGEN YOUTH &nbsp;·&nbsp; DISCOVER &nbsp;·&nbsp; DEVELOP &nbsp;·&nbsp; EXTRACT &nbsp;·&nbsp;</span>
            <span>MINEGEN YOUTH &nbsp;·&nbsp; DISCOVER &nbsp;·&nbsp; DEVELOP &nbsp;·&nbsp; EXTRACT &nbsp;·&nbsp;</span>
            <span>MINEGEN YOUTH &nbsp;·&nbsp; DISCOVER &nbsp;·&nbsp; DEVELOP &nbsp;·&nbsp; EXTRACT &nbsp;·&nbsp;</span>
            <span>MINEGEN YOUTH &nbsp;·&nbsp; DISCOVER &nbsp;·&nbsp; DEVELOP &nbsp;·&nbsp; EXTRACT &nbsp;·&nbsp;</span>
            <span>MINEGEN YOUTH &nbsp;·&nbsp; DISCOVER &nbsp;·&nbsp; DEVELOP &nbsp;·&nbsp; EXTRACT &nbsp;·&nbsp;</span>
            <span>MINEGEN YOUTH &nbsp;·&nbsp; DISCOVER &nbsp;·&nbsp; DEVELOP &nbsp;·&nbsp; EXTRACT &nbsp;·&nbsp;</span>
          </div>
        </div>
      </div>

      {/* === INTRO === */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }}>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
            <div>
              <Reveal>
                <div className="flex items-center gap-3">
                  <OrbitalAccent sizeClass="w-8 h-8" />
                  <span className="eyebrow">Who we are</span>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <h2 className="display-2 mt-6 text-fg-light">
                  A youth mining enterprise built on{" "}
                  <span className="italic-accent">education, skill and opportunity.</span>
                </h2>
              </Reveal>
            </div>
            <div>
              <Reveal delay={120}>
                <p className="body-text text-base md:text-lg leading-relaxed">
                  Mine Generation Youth is a group of young professionals from the
                  University of Dar es Salaam, School of Mines and Geosciences,
                  participating in the Mining for a Brighter Tomorrow (MBT)
                  programme under the Ministry of Minerals. We combine academic
                  training in mining, geology, metallurgy, geomatics, and
                  engineering geology to participate legitimately in Tanzania&rsquo;s
                  mineral value chain.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="body-text text-base md:text-lg leading-relaxed mt-5">
                  Our work is guided by integrity, transparency, accountability,
                  workplace safety, and environmental protection — as set out in
                  our group constitution and the laws of the United Republic of
                  Tanzania.
                </p>
              </Reveal>
              <Reveal delay={280}>
                <div className="mt-8 rule-copper" />
              </Reveal>
            </div>
          </div>

          {/* Stats */}
          <Reveal delay={120}>
            <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
              {SITE.stats.map((s) => (
                <div
                  key={s.label}
                  className="bg-white border p-6 md:p-8 mgy-card"
                >
                  <div className="stat-number" style={{ color: "#c5a028" }}>
                    <CountUpStat value={s.value} />
                    <span style={{ color: "#a88820" }}>{s.suffix}</span>
                  </div>
                  <div className="mt-3 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-fg-light">
                    {s.label}
                  </div>
                  <div className="mt-1 text-xs text-fg-muted">{s.note}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {/* === CORE ACTIVITIES === */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-850)" }} id="activities">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 mb-14 items-end">
            <div>
              <Reveal><span className="eyebrow">What we do</span></Reveal>
              <Reveal delay={80}>
                <h2 className="display-2 mt-6 text-fg-light">
                  Three core activities, <span className="italic-accent">one value chain.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={140}>
              <p className="body-text max-w-md lg:ml-auto">
                Our group concentrates on three interconnected activities —
                mining and consulting, processing and value addition, and mining
                supplies and services. Together they cover the full mineral value
                chain from extraction to market.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ACTIVITIES.map((a, i) => (
              <Reveal key={a.id} delay={i * 80}>
                <div className="bg-white border h-full flex flex-col group overflow-hidden mgy-card">
                  <div className="relative aspect-[4/3] overflow-hidden img-zoom border-b border-ink-600/20">
                    <Image
                      src={a.image}
                      alt={a.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f4d]/60 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 rounded-[8px] font-mono text-[0.62rem] uppercase tracking-[0.22em] px-2.5 py-1" style={{ background: "rgba(6,21,53,0.85)", color: "#d4af37" }}>
                      Activity {a.index}
                    </div>
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <h3 className="font-display text-xl text-fg-light leading-tight">{a.shortName}</h3>
                    <p className="text-sm text-fg-muted mt-2">{a.summary}</p>
                    <p className="text-sm text-fg-soft mt-4 leading-relaxed flex-1">{a.description}</p>
                    <ul className="mt-5 flex flex-col gap-1.5">
                      {a.scope.slice(0, 3).map((s) => (
                        <li key={s} className="flex items-start gap-2 text-xs text-fg-muted">
                          <span style={{ color: "#c5a028" }} className="mt-0.5">→</span>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* === OPERATING AREA + MAP === */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }} id="map">
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-16 items-start">
            <div>
              <Reveal><span className="eyebrow">Where we operate</span></Reveal>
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
                    <div key={c.label} className="border bg-white p-5 mgy-card">
                      <div className="font-mono text-[0.55rem] uppercase tracking-[0.18em] text-fg-muted">{c.label}</div>
                      <div className="font-display text-base text-fg-light mt-1">{c.value}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={120}>
              <div className="relative h-[460px] sm:h-[500px] border border-[#334155] rounded-[18px] overflow-hidden shadow-lg bg-[#0b1628]">
                <OperationsMapClient />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* === IMPLEMENTATION PHASES === */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-850)" }} id="phases">
        <Container>
          <Reveal><span className="eyebrow">How we deliver</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              Four phases, <span className="italic-accent">disciplined delivery.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="body-text mt-5 max-w-2xl">
              Implementation takes place in phases to ensure each activity is
              established with adequate preparation and supervised effectively.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {PHASES.map((p, i) => (
              <Reveal key={p.index} delay={i * 70}>
                <div className="bg-white border border-ink-600/30 p-7 h-full card-vibrate card-glow">
                  <div className="font-mono text-2xl font-light" style={{ color: "#c5a028" }}>{p.index}</div>
                  <h3 className="font-display text-lg text-fg-light mt-3">{p.name}</h3>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.14em] mt-1" style={{ color: "#0b1f4d" }}>{p.summary}</p>
                  <p className="text-sm text-fg-muted mt-4 leading-relaxed">{p.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* === DISCIPLINES === */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }}>
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 mb-12 items-end">
            <div>
              <Reveal><span className="eyebrow">Our expertise</span></Reveal>
              <Reveal delay={80}>
                <h2 className="display-2 mt-6 text-fg-light">
                  Five academic disciplines, <span className="italic-accent">{TOTAL_MEMBERS} members.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={140}>
              <p className="body-text max-w-md lg:ml-auto">
                Our members hold qualifications across five mining and geoscience
                disciplines, giving us the breadth to cover the full mineral value
                chain.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {DISCIPLINES.map((d, i) => (
              <Reveal key={d.id} delay={i * 60}>
                <div className="bg-white border p-6 h-full flex flex-col mgy-card card-glow">
                  <div className="relative aspect-square overflow-hidden rounded-[12px] mb-4 img-zoom">
                    <Image src={d.image} alt={d.name} fill sizes="(max-width: 768px) 50vw, 20vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f4d]/45 to-transparent" />
                    <div className="absolute bottom-2.5 right-3 font-display text-3xl font-light" style={{ color: "#d4af37" }}>
                      <CountUpStat value={d.count} />
                    </div>
                  </div>
                  <h3 className="font-display text-base text-fg-light leading-tight">{d.name}</h3>
                  <p className="text-xs text-fg-muted mt-2 leading-relaxed flex-1">{d.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* === VALUES === */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-850)" }}>
        <Container>
          <Reveal><span className="eyebrow">What we stand for</span></Reveal>
          <Reveal delay={80}>
            <h2 className="display-2 mt-6 text-fg-light max-w-3xl">
              Six values hold the group together.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 60}>
                <div className="bg-white border border-ink-600/30 p-7 h-full card-vibrate card-glow">
                  <div className="font-mono text-[0.6rem] uppercase tracking-[0.18em] mb-3" style={{ color: "#c5a028" }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display text-xl text-fg-light">{v.title}</h3>
                  <p className="text-sm text-fg-muted mt-3 leading-relaxed">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* === COMPANY BROCHURE === */}
      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }} id="brochure">
        <Container size="wide">
          <Reveal>
            <div className="bg-white border grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr] overflow-hidden mgy-card">
              {/* Visual A4 Brochure Cover Preview */}
              <div
                className="relative p-8 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[340px] overflow-hidden"
                style={{ backgroundColor: "#0B1F33" }}
              >
                <Image
                  src={IMAGES.hero_openpit}
                  alt="MINEGEN YOUTH open-pit operations cover preview"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover opacity-25"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(155deg, rgba(11,31,51,0.92) 0%, rgba(18,43,69,0.82) 55%, rgba(11,31,51,0.96) 100%)",
                  }}
                />
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-11 h-11 rounded-full overflow-hidden border border-[#d4af37]/60 bg-white shrink-0">
                      <Image
                        src="/mgy-logo.jpg"
                        alt="MINEGEN YOUTH logo"
                        width={44}
                        height={44}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </span>
                    <div className="leading-none">
                      <span className="block font-display text-base font-semibold text-white">
                        {SITE.name}
                      </span>
                      <span className="block font-mono text-[0.55rem] uppercase tracking-[0.18em] text-[#d4af37] mt-1">
                        {SITE.tagline}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] px-2.5 py-1 border border-[#d4af37]/45 text-[#d4af37] bg-[#122B45]/80">
                    PDF · 4 Pages
                  </span>
                </div>

                <div className="relative z-10 my-8 border-l-2 border-[#c5a028] pl-5">
                  <div className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[#d4af37]">
                    Official Company Profile · {SITE.founded}
                  </div>
                  <h3 className="font-display font-light text-2xl sm:text-3xl text-white leading-tight mt-2">
                    Youth Powering Tanzania&rsquo;s{" "}
                    <span className="italic text-[#d4af37]">Mineral Value Chain.</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] mt-3 max-w-md leading-relaxed">
                    {SITE.institution} · {SITE.school} · {SITE.program}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-[#334155] flex flex-wrap items-center justify-between gap-3 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#CBD5E1]">
                  <span>Geita Region, Tanzania</span>
                  <span className="text-[#d4af37]">Verified Document</span>
                </div>
              </div>

              {/* Brochure Copy & Download Actions */}
              <div className="p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3">
                  <OrbitalAccent sizeClass="w-8 h-8" />
                  <span className="eyebrow">Company Profile</span>
                </div>
                <h2 className="display-2 mt-5 text-fg-light">
                  Download Our{" "}
                  <span className="italic-accent">Company Brochure.</span>
                </h2>
                <p className="body-text mt-5 text-base leading-relaxed">
                  Access the complete MINEGEN YOUTH profile in a printable PDF
                  brochure covering our group introduction, mission, core mining
                  and mineral processing services, five technical disciplines
                  across 13 qualified members, project implementation phases,
                  sustainability commitments, and official contact details.
                </p>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    "Introduction & Mission",
                    "3 Core Activities",
                    "5 Disciplines · 13 Members",
                    "4-Phase Execution",
                    "HSE & Compliance",
                    "Official Contacts",
                  ].map((item) => (
                    <div
                      key={item}
                      className="border border-ink-600/35 bg-ink-900 px-3 py-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-fg-soft"
                    >
                      <span className="text-[#c5a028] mr-1.5">✓</span>
                      {item}
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="/brochures/minegen-youth-company-brochure.pdf"
                    download="MINEGEN-YOUTH-Company-Brochure.pdf"
                    className="group inline-flex items-center justify-center gap-3 rounded-[10px] font-mono text-[0.72rem] uppercase tracking-[0.14em] px-7 py-4 transition-all duration-300 min-h-[48px] bg-[#c5a028] hover:bg-[#d4af37] text-[#0b1f4d] font-semibold"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Download Company Brochure (PDF)</span>
                  </a>

                  <a
                    href="/brochures/minegen-youth-company-brochure.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-[10px] border border-ink-600 hover:border-copper-500 text-fg-light hover:text-copper-600 font-mono text-[0.72rem] uppercase tracking-[0.14em] px-6 py-4 transition-colors min-h-[48px]"
                  >
                    <FileText className="w-4 h-4 shrink-0" />
                    <span>Preview PDF</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* === CTA === */}
      <section className="relative py-24 md:py-32 overflow-hidden border-b border-ink-600/30" style={{ background: "var(--color-ink-850)" }}>
        <div className="absolute inset-0 scanlines opacity-30" />
        <Container>
          <div className="relative max-w-4xl mx-auto text-center">
            <Reveal>
              <span className="eyebrow eyebrow--no-rule" style={{ display: "inline-flex" }}>
                <span className="inline-flex items-center gap-2.5">
                  <span className="inline-block w-7 h-px" style={{ background: "#c5a028" }} />
                  Partner with us
                </span>
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display-1 mt-6 text-fg-light">
                Join us in building Tanzania&rsquo;s
                <br />
                <span className="italic-accent">mining future.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="lead mt-7 max-w-2xl mx-auto">
                We welcome collaboration with government, industry, communities,
                and development partners. Together we can create responsible youth
                participation in the mineral value chain.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] px-8 py-4 transition-all"
                  style={{ background: "#c5a028", color: "#0b1f4d" }}
                >
                  Contact the group
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/operations"
                  className="group inline-flex items-center gap-3 border font-mono text-[0.72rem] uppercase tracking-[0.14em] px-8 py-4 transition-all"
                  style={{ borderColor: "var(--color-ink-600)", color: "var(--color-fg-light)" }}
                >
                  See our activities
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
