import Link from "next/link";
import Image from "next/image";
import { FOOTER_LINKS, SITE } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { MapPin, Mail, ArrowUpRight } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-ink-950 border-t border-ink-700">
      {/* Top CTA strip */}
      <div className="border-b border-ink-700">
        <Container className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 items-end">
            <div>
              <span className="eyebrow">Build with us</span>
              <h2 className="display-3 mt-5 text-fg-light max-w-xl">
                From a single drill hole to a closed, rehabilitated mine —{" "}
                <span className="italic-accent">we engineer the whole lifecycle.</span>
              </h2>
            </div>
            <div className="lg:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-copper-400 hover:text-copper-300 transition-colors group"
              >
                Start a conversation
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Main footer */}
      <Container className="py-14 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <div className="flex items-center gap-3">
              <Image
                src="/mgy-logo.jpg"
                alt="MINEGEN YOUTH logo"
                width={48}
                height={48}
                className="rounded-full"
              />
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg text-fg-light">{SITE.name}</span>
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.18em] mt-0.5" style={{ color: "#c5a028" }}>
                  Discover · Develop · Extract
                </span>
              </div>
            </div>
            <p className="body-text mt-5 max-w-xs">{SITE.description}</p>
            <div className="mt-6 flex flex-col gap-2 text-sm text-fg-muted">
              <span className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-copper-500" />
                {SITE.headquarters}
              </span>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 hover:text-copper-400 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-copper-500" />
                {SITE.email}
              </a>
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h3 className="mono-label mb-4">{col.heading}</h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <Link
                      href={link.href}
                      className="text-sm text-fg-soft hover:text-copper-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-ink-800">
        <Container className="py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-fg-muted">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-fg-muted">
            <Link href="/about" className="hover:text-copper-400 transition-colors">
              About
            </Link>
            <Link href="/operations" className="hover:text-copper-400 transition-colors">
              Operations
            </Link>
            <Link href="/contact" className="hover:text-copper-400 transition-colors">
              Contact
            </Link>
          </div>
        </Container>
      </div>
    </footer>
  );
}
