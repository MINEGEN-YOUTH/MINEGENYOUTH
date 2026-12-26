"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE, SOCIAL_LINKS, type SocialLink } from "@/lib/site";
import { SocialPlatformIcon } from "@/components/ui/SocialIcons";
import { OrbitingLogo } from "@/components/ui/OrbitingLogo";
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
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-2 sm:gap-3 py-3 lg:py-4">
          <Link
            href="/"
            className="flex items-center gap-2 sm:gap-3 group min-w-0 flex-1 lg:flex-initial lg:shrink-0"
            aria-label={`${SITE.name} home`}
          >
            <OrbitingLogo
              sizeClass="w-[38px] h-[38px] sm:w-[52px] sm:h-[52px]"
              paddingClass="p-[3px] sm:p-[4px]"
              imageSize={44}
              ringColor={
                isOverHero
                  ? "rgba(212, 175, 55, 0.62)"
                  : "rgba(197, 160, 40, 0.55)"
              }
              particleSizeClass="w-[4.5px] h-[4.5px] sm:w-[5px] sm:h-[5px]"
              alt="MINEGEN YOUTH logo"
              priority
            />
            <div className="flex flex-col leading-none min-w-0">
              <span
                className="font-display text-[0.85rem] sm:text-base md:text-lg font-semibold tracking-tight transition-colors truncate"
                style={isOverHero ? { color: "#faf5ed" } : { color: "#0b1f4d" }}
              >
                {SITE.name}
              </span>
              <span
                className="font-mono text-[0.44rem] sm:text-[0.55rem] uppercase tracking-[0.1em] sm:tracking-[0.18em] mt-0.5 truncate"
                style={isOverHero ? { color: "#d4af37" } : { color: "#c5a028" }}
              >
                Discover · Develop · Extract
              </span>
            </div>
          </Link>

          {/* Desktop nav + Social icons */}
          <div className="hidden lg:flex items-center shrink-0">
            <nav className="flex items-center gap-0.5" aria-label="Primary">
              {NAV.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-2 xl:px-2.5 py-2 font-mono text-[0.64rem] xl:text-[0.66rem] uppercase tracking-[0.1em] xl:tracking-[0.13em] whitespace-nowrap transition-colors ${
                      isOverHero
                        ? isActive(item.href)
                          ? "text-[#d4af37]"
                          : "text-[#e2d4ba] hover:text-[#d4af37]"
                        : isActive(item.href)
                        ? "text-[#c5a028]"
                        : "text-[#34416b] hover:text-[#c5a028]"
                    }`}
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
                      <div className="bg-white border border-ink-600/30 rounded-[14px] overflow-hidden shadow-2xl shadow-black/10">
                        <div className="px-5 py-4 border-b border-ink-600/20">
                          <span
                            className="font-mono text-[0.6rem] uppercase tracking-[0.22em]"
                            style={{ color: "#c5a028" }}
                          >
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
                                <span className="block font-sans text-sm text-[#0b1f4d] group-hover:text-[#c5a028] transition-colors">
                                  {child.label}
                                </span>
                                {child.description && (
                                  <span
                                    className="block text-xs mt-0.5"
                                    style={{ color: "#5a6b8a" }}
                                  >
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

            {/* Desktop social media icons */}
            <div
              className="flex items-center gap-2 pl-2.5 xl:pl-3 ml-1.5 xl:ml-2 border-l"
              style={{
                borderColor: isOverHero
                  ? "rgba(250, 245, 237, 0.2)"
                  : "rgba(11, 31, 77, 0.14)",
              }}
              aria-label="Official social media"
            >
              {SOCIAL_LINKS.map((social) => (
                <HeaderSocialLink
                  key={social.id}
                  social={social}
                  isOverHero={isOverHero}
                  sizeClass="w-8 h-8 xl:w-9 xl:h-9"
                />
              ))}
            </div>
          </div>

          {/* Mobile social icons + menu toggle */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
            {SOCIAL_LINKS.map((social) => (
              <HeaderSocialLink
                key={social.id}
                social={social}
                isOverHero={isOverHero}
                sizeClass="w-8 h-8 sm:w-9 sm:h-9"
              />
            ))}
            <button
              className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center shrink-0 cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              style={isOverHero ? { color: "#faf5ed" } : { color: "#0b1f4d" }}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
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
    <div
      className="fixed inset-0 z-[60] lg:hidden flex flex-col"
      style={{ background: "#faf5ed" }}
    >
      <div className="flex items-center justify-between px-6 py-5 border-b border-ink-600/20">
        <div className="flex items-center gap-3">
          <OrbitingLogo
            sizeClass="w-[42px] h-[42px]"
            paddingClass="p-[3px]"
            imageSize={36}
            ringColor="rgba(197, 160, 40, 0.55)"
            particleSizeClass="w-[5px] h-[5px]"
            alt="MINEGEN YOUTH logo"
          />
          <span className="font-display text-lg" style={{ color: "#0b1f4d" }}>
            MINEGEN YOUTH
          </span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 cursor-pointer"
          style={{ color: "#0b1f4d" }}
        >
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
                    onClick={() =>
                      setExpanded(expanded === item.label ? null : item.label)
                    }
                    className="w-full flex items-center justify-between py-4 text-left cursor-pointer"
                  >
                    <span
                      className="font-display text-2xl"
                      style={{
                        color: isActive(item.href) ? "#c5a028" : "#0b1f4d",
                      }}
                    >
                      {item.label}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        expanded === item.label ? "rotate-180" : ""
                      }`}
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
                    style={{
                      color: isActive(item.href) ? "#c5a028" : "#0b1f4d",
                    }}
                  >
                    {item.label}
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="px-6 py-5 border-t border-ink-600/20 space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.ariaLabel}
              className="min-h-[44px] flex items-center justify-center gap-2 border border-ink-600/50 bg-white px-3 py-2.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#0b1f4d] hover:border-[#c5a028] hover:text-[#c5a028] transition-colors"
            >
              <SocialPlatformIcon id={social.id} className="w-4 h-4" />
              <span>{social.label}</span>
            </a>
          ))}
        </div>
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

function HeaderSocialLink({
  social,
  isOverHero,
  sizeClass,
}: {
  social: SocialLink;
  isOverHero: boolean;
  sizeClass: string;
}) {
  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={social.ariaLabel}
      title={social.label}
      className={`relative ${sizeClass} rounded-full inline-flex items-center justify-center shrink-0 transition-all duration-300 hover:-translate-y-0.5 ${
        isOverHero
          ? "text-[#e2d4ba] bg-[#061535]/40 hover:text-[#d4af37] hover:bg-[#061535]/70"
          : "text-[#34416b] bg-[#faf5ed]/85 hover:text-[#c5a028] hover:bg-[#f4ecdd]"
      }`}
    >
      {/* Thin golden circular orbit ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          border: `1px solid ${
            isOverHero
              ? "rgba(212, 175, 55, 0.58)"
              : "rgba(197, 160, 40, 0.52)"
          }`,
        }}
      />

      {/* Smoothly orbiting glowing gold particle */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full logo-orbit-track"
      >
        <span className="absolute left-1/2 -top-[2px] -translate-x-1/2 w-[4px] h-[4px] rounded-full logo-orbit-particle" />
      </span>

      {/* Original stationary social icon */}
      <SocialPlatformIcon id={social.id} className="relative z-10 w-4 h-4" />
    </a>
  );
}
