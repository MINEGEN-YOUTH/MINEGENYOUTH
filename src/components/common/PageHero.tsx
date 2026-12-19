import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  titleAccent,
  lead,
  image,
  crumbs = [],
  align = "left",
}: {
  eyebrow: string;
  title: React.ReactNode;
  titleAccent?: string;
  lead?: string;
  image: string;
  crumbs?: Crumb[];
  align?: "left" | "center";
}) {
  return (
    <section className="relative pt-32 md:pt-40 pb-16 md:pb-24 overflow-hidden bg-ink-950">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/85 to-ink-950/70" />
        <div className="absolute inset-0 scanlines opacity-40" />
      </div>

      <Container className="relative">
        {/* Breadcrumbs */}
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-fg-muted">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="hover:text-copper-400 transition-colors">
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-fg-soft">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight className="w-3 h-3 text-ink-600" />}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={`max-w-4xl ${align === "center" ? "mx-auto text-center" : ""}`}>
          <Reveal>
            <span className="eyebrow eyebrow--no-rule" style={align === "center" ? { justifyContent: "center", display: "inline-flex" } : {}}>
              <span className="inline-flex items-center gap-2.5">
                <span className="inline-block w-7 h-px bg-copper-500" />
                {eyebrow}
              </span>
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="display-1 mt-6 text-fg-light">
              {title} {titleAccent && <span className="italic-accent">{titleAccent}</span>}
            </h1>
          </Reveal>
          {lead && (
            <Reveal delay={160}>
              <p className="lead mt-7 max-w-2xl lg:max-w-3xl">{lead}</p>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
