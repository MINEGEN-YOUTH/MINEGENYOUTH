import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/common/ContactForm";
import { IMAGES } from "@/lib/images";
import { SITE, SOCIAL_LINKS } from "@/lib/site";
import { OPERATING_AREA } from "@/lib/data";
import { SocialPlatformIcon } from "@/components/ui/SocialIcons";
import { Mail, MapPin, Phone, ArrowUpRight, GraduationCap, Globe } from "lucide-react";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Mine Generation Youth — partnerships, collaboration, and general enquiries.",
};

const CHANNELS = [
  { label: "General enquiries", email: SITE.email, desc: "Partnerships, collaboration, and information." },
  { label: "Membership", email: SITE.email, desc: "Joining the group or membership enquiries." },
  { label: "Consulting services", email: SITE.email, desc: "Geological consulting, mine planning, advisory." },
  { label: "Supplies & services", email: SITE.email, desc: "Mining equipment, tools, and service contracts." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Get in touch with"
        titleAccent="Mine Generation Youth."
        lead="We welcome collaboration with government, industry, communities, and development partners. Use the form below or reach us directly."
        image={IMAGES.community}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="section-pad border-b border-ink-600/30" style={{ background: "var(--color-ink-900)" }}>
        <Container size="wide">
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-start">
            {/* Form */}
            <div>
              <Reveal><span className="eyebrow">Send a message</span></Reveal>
              <Reveal delay={80}>
                <h2 className="display-2 mt-5 text-fg-light">
                  Tell us what you&rsquo;re <span className="italic-accent">working on.</span>
                </h2>
              </Reveal>
              <Reveal delay={140}>
                <p className="body-text mt-4 max-w-xl">
                  Whether you&rsquo;re a government agency, mining company, community
                  organisation, or development partner — we&rsquo;d like to hear from
                  you. This is a demo form; for direct contact, use the email or
                  phone listed alongside.
                </p>
              </Reveal>
              <div className="mt-9">
                <ContactForm />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:sticky lg:top-32 flex flex-col gap-8">
              <Reveal delay={120}>
                <div>
                  <span className="mono-label mb-4 block">Direct contact</span>
                  <ul className="flex flex-col gap-4">
                    {CHANNELS.map((c) => (
                      <li key={c.label} className="border-b border-ink-600/30 pb-4">
                        <div className="font-display text-base text-fg-light">{c.label}</div>
                        <a href={`mailto:${c.email}`} className="flex items-center gap-2 mt-1.5 text-sm transition-colors group" style={{ color: "#c5a028" }}>
                          <Mail className="w-3.5 h-3.5" />
                          {c.email}
                          <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </a>
                        <p className="text-xs text-fg-muted mt-1.5">{c.desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="bg-white border border-ink-600/30 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Phone className="w-4 h-4" style={{ color: "#c5a028" }} />
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-fg-light">Phone</span>
                  </div>
                  <p className="font-display text-xl text-fg-light">{SITE.phone}</p>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <div className="bg-white border border-ink-600/30 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4" style={{ color: "#c5a028" }} />
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-fg-light">Location</span>
                  </div>
                  <p className="font-display text-base text-fg-light">{OPERATING_AREA.region}</p>
                  <p className="text-sm text-fg-muted mt-1">{OPERATING_AREA.country}</p>
                </div>
              </Reveal>

              <Reveal delay={320}>
                <div className="bg-white border border-ink-600/30 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap className="w-4 h-4" style={{ color: "#c5a028" }} />
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-fg-light">Institution</span>
                  </div>
                  <p className="font-display text-base text-fg-light">{SITE.institution}</p>
                  <p className="text-sm text-fg-muted mt-1">{SITE.school}</p>
                </div>
              </Reveal>

              <Reveal delay={380}>
                <div className="bg-white border border-ink-600/30 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className="w-4 h-4" style={{ color: "#c5a028" }} />
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-fg-light">Official Social Channels</span>
                  </div>
                  <div className="flex flex-col gap-2.5 mt-3">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.ariaLabel}
                        className="flex items-center justify-between px-3.5 py-2.5 border border-ink-600/40 hover:border-[#c5a028] text-sm text-[#0b1f4d] hover:text-[#c5a028] transition-colors group"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <SocialPlatformIcon id={social.id} className="w-4 h-4" />
                          <span>{social.label}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-65 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
