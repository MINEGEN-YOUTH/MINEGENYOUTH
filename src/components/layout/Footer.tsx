import Link from "next/link";
import { FOOTER_LINKS, SITE, SOCIAL_LINKS } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SocialPlatformIcon } from "@/components/ui/SocialIcons";
import { OrbitingLogo } from "@/components/ui/OrbitingLogo";
import { MapPin, Mail, ArrowRight, ArrowUpRight, GraduationCap } from "lucide-react";

export function Footer() {
  const year = Math.max(2026, new Date().getFullYear());

  return (
    <footer
      className="text-[#FFFFFF] border-t"
      style={{ backgroundColor: "#0B1F33", borderColor: "#334155" }}
    >
      {/* Top corporate invitation strip */}
      <div
        className="border-b"
        style={{ backgroundColor: "#122B45", borderColor: "#334155" }}
      >
        <Container size="wide" className="py-10 md:py-14">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[#d4af37]">
                <span className="inline-block w-7 h-px bg-[#c5a028]" />
                <span>Stay Connected</span>
              </div>
              <h2 className="font-display font-light text-2xl sm:text-3xl md:text-[2.15rem] leading-tight mt-3 text-[#FFFFFF]">
                Connect With{" "}
                <span className="italic text-[#d4af37]">MINEGEN YOUTH</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
                Stay connected with our community, discover our activities, and
                follow our journey as we empower the next generation of mining
                professionals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2.5 font-mono text-[0.7rem] uppercase tracking-[0.14em] px-6 py-3.5 transition-colors bg-[#c5a028] hover:bg-[#d4af37] text-[#0B1F33] font-semibold min-h-[46px]"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <Link
                href="/operations"
                className="inline-flex items-center justify-center gap-2 border border-[#334155] hover:border-[#d4af37] text-[#FFFFFF] hover:text-[#d4af37] font-mono text-[0.7rem] uppercase tracking-[0.14em] px-6 py-3.5 transition-colors bg-[#0B1F33]/60 min-h-[46px]"
              >
                <span>Our Activities</span>
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Main corporate footer columns */}
      <Container size="wide" className="py-14 md:py-18">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10">
          {/* 1. Organization Identity */}
          <div className="md:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 group"
              aria-label={`${SITE.name} home`}
            >
              <OrbitingLogo
                sizeClass="w-[60px] h-[60px]"
                paddingClass="p-[4px]"
                imageSize={52}
                ringColor="rgba(212, 175, 55, 0.58)"
                particleSizeClass="w-[6px] h-[6px]"
                alt="MINEGEN YOUTH official logo"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display text-xl font-semibold tracking-tight text-[#FFFFFF] group-hover:text-[#d4af37] transition-colors">
                  {SITE.name}
                </span>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] mt-1 text-[#d4af37]">
                  {SITE.tagline}
                </span>
              </div>
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] max-w-sm">
              {SITE.description}
            </p>

            <div className="mt-6 flex flex-col gap-2.5 text-sm text-[#CBD5E1]">
              <span className="inline-flex items-start gap-2.5">
                <GraduationCap className="w-4 h-4 mt-0.5 shrink-0 text-[#d4af37]" />
                <span>
                  {SITE.institution} · {SITE.school}
                </span>
              </span>
              <span className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 text-[#d4af37]" />
                <span>{SITE.headquarters}</span>
              </span>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2.5 text-[#CBD5E1] hover:text-[#d4af37] transition-colors w-fit"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#d4af37]" />
                <span>{SITE.email}</span>
              </a>
            </div>
          </div>

          {/* 2. Quick Navigation & Programs */}
          {FOOTER_LINKS.map((col, idx) => (
            <div
              key={col.heading}
              className={idx === 0 ? "lg:col-span-2" : "lg:col-span-3"}
            >
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] font-semibold text-[#FFFFFF] pb-3 border-b border-[#334155]">
                {col.heading}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center py-0.5 text-sm text-[#CBD5E1] hover:text-[#d4af37] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* 3. Connect With Us */}
          <div className="md:col-span-2 lg:col-span-3">
            <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.18em] font-semibold text-[#FFFFFF] pb-3 border-b border-[#334155]">
              Connect With Us
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              Follow our official channels for field updates, projects, and
              industry engagement.
            </p>

            <div className="mt-4 flex flex-col gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="group flex items-center justify-between gap-3 px-4 py-3 min-h-[54px] rounded-sm border border-[#334155] bg-[#122B45] hover:border-[#d4af37] hover:bg-[#163452] transition-all duration-300"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-full bg-[#0B1F33] border border-[#334155] group-hover:border-[#d4af37] text-[#d4af37] inline-flex items-center justify-center shrink-0 transition-colors">
                      <SocialPlatformIcon id={social.id} className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[#FFFFFF] group-hover:text-[#d4af37] transition-colors">
                        {social.label}
                      </div>
                      <div className="text-xs text-[#CBD5E1] truncate">
                        {social.subtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[#CBD5E1] group-hover:text-[#d4af37] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* 4. Copyright Section */}
      <div className="border-t border-[#334155]">
        <Container
          size="wide"
          className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#CBD5E1]">
            © {year} {SITE.name}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[#CBD5E1]">
            <Link href="/about" className="hover:text-[#d4af37] transition-colors">
              About Us
            </Link>
            <Link href="/operations" className="hover:text-[#d4af37] transition-colors">
              Our Activities
            </Link>
            <Link href="/contact" className="hover:text-[#d4af37] transition-colors">
              Contact Us
            </Link>
            <span className="hidden md:inline text-[#334155]">|</span>
            <span className="text-[#CBD5E1]/85">{SITE.program}</span>
          </div>
        </Container>
      </div>
    </footer>
  );
}
