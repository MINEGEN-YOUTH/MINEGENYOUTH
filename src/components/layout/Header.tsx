"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { Menu, X, ChevronDown } from "lucide-react";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // When at top (over dark hero): light text. When scrolled (over cream): dark text.
  const isOverHero = !scrolled && pathname === "/";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-ink-600/30 shadow-sm"
            : isOverHero
            ? "bg-transparent border-b border-transparent"
            : "bg-white/95 backdrop-blur-md border-b border-ink-600/30 shadow-sm"
        }`}
      >
        {/* Main nav row */}
        <div className="container-site flex items-center justify-between py-3 lg:py-4">
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label={`${SITE.name} home`}
          >
            <Image
              src="/mgy-logo.jpg"
              alt="MINEGEN YOUTH logo"
              width={44}
              height={44}
              className="rounded-full"
              priority
            />
            <div className="flex flex-col leading-none">
              <span
                className="font-display text-base md:text-lg font-semibold tracking-tight transition-colors"
                style={isOverHero ? { color: "#faf5ed" } : { color: "#0b1f4d" }}
              >
                {SITE.name}
              </span>
              <span
                className="font-mono text-[0.55rem] uppercase tracking-[0.18em] mt-0.5"
                style={isOverHero ? { color: "#d4af37" } : { color: "#c5a028" }}
              >
                Discover · Develop · Extract
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
            {NAV.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-2.5 py-2 font-mono text-[0.66rem] uppercase tracking-[0.13em] whitespace-nowrap transition-colors"
                  style={
                    isOverHero
                      ? { color: isActive(item.href) ? "#d4af37" : "#e2d4ba" }
                      : { color: isActive(item.href) ? "#c5a028" : "#34416b" }
                  }
                  onMouseEnter={(e) => {
                    if (!isActive(item.href))
                      e.currentTarget.style.color = isOverHero ? "#d4af37" : "#c5a028";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(item.href))
                      e.currentTarget.style.color = isOverHero ? "#e2d4ba" : "#34416b";
                  }}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown
                      className={`w-3 h-3 transition-transform duration-300 ${
                        openDropdown === item.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </Link>

                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[340px]">
                    <div className="bg-white border border-ink-600/30 shadow-2xl shadow-black/10">
                      <div className="px-5 py-4 border-b border-ink-600/20">
                        <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em]" style={{ color: "#c5a028" }}>
                          {item.label}
                        </span>
                      </div>
                      <ul className="py-2">
                        {item.children.map((child) => (
                          <li key={`${child.label}-${child.href}`}>
                            <Link
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-5 py-2.5 hover:bg-ink-850 transition-colors group"
                            >
                              <span
                                className="block font-sans text-sm transition-colors"
                                style={{ color: "#0b1f4d" }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "#c5a028")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "#0b1f4d")}
                              >
                                {child.label}
                              </span>
                              {child.description && (
                                <span className="block text-xs mt-0.5" style={{ color: "#5a6b8a" }}>
                                  {child.description}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            style={isOverHero ? { color: "#faf5ed" } : { color: "#0b1f4d" }}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {mobileOpen && <MobileNav onClose={() => setMobileOpen(false)} />}
    </>
  );
}

function MobileNav({ onClose }: { onClose: () => void }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string | null>(null);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="fixed inset-0 z-[60] lg:hidden flex flex-col" style={{ background: "#faf5ed" }}>
      <div className="flex items-center justify-between px-6 py-5 border-b border-ink-600/20">
        <div className="flex items-center gap-3">
          <Image
            src="/mgy-logo.jpg"
            alt="MINEGEN YOUTH logo"
            width={36}
            height={36}
            className="rounded-full"
          />
          <span className="font-display text-lg" style={{ color: "#0b1f4d" }}>
            MINEGEN YOUTH
          </span>
        </div>
        <button onClick={onClose} aria-label="Close menu" className="p-2" style={{ color: "#0b1f4d" }}>
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile">
        <ul className="flex flex-col">
          {NAV.map((item) => (
            <li key={item.label} className="border-b border-ink-600/20">
              {item.children ? (
                <>
                  <button
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    className="w-full flex items-center justify-between py-4 text-left"
                  >
                    <span
                      className="font-display text-2xl"
                      style={{ color: isActive(item.href) ? "#c5a028" : "#0b1f4d" }}
                    >
                      {item.label}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${expanded === item.label ? "rotate-180" : ""}`}
                      style={{ color: "#5a6b8a" }}
                    />
                  </button>
                  {expanded === item.label && (
                    <ul className="pb-4 pl-4 flex flex-col gap-1">
                      {item.children.map((c) => (
                        <li key={`${c.label}-${c.href}`}>
                          <Link
                            href={c.href}
                            onClick={onClose}
                            className="block py-2 text-base"
                            style={{ color: "#34416b" }}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link href={item.href} onClick={onClose} className="block py-4">
                  <span
                    className="font-display text-2xl"
                    style={{ color: isActive(item.href) ? "#c5a028" : "#0b1f4d" }}
                  >
                    {item.label}
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-6 py-6 border-t border-ink-600/20">
        <Link
          href="/contact"
          onClick={onClose}
          className="block w-full text-center font-mono text-[0.7rem] uppercase tracking-[0.14em] py-4"
          style={{ background: "#c5a028", color: "#0b1f4d" }}
        >
          Partner with us
        </Link>
      </div>
    </div>
  );
}
