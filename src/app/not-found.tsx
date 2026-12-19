import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ArrowRight, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative min-h-[80vh] flex items-center bg-ink-950 overflow-hidden">
      <div className="absolute inset-0 scanlines opacity-40" />
      <Container className="relative">
        <div className="max-w-2xl">
          <span className="eyebrow">Error 404</span>
          <h1 className="display-1 mt-6 text-fg-light">
            This vein <span className="italic-accent">ran out.</span>
          </h1>
          <p className="lead mt-6">
            The page you are looking for is not here. It may have moved, been
            renamed, or never existed. Try one of the routes below.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 bg-copper-500 text-ink-950 hover:bg-copper-400 transition-all font-mono text-[0.72rem] uppercase tracking-[0.14em] px-7 py-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </Link>
            <Link
              href="/operations"
              className="group inline-flex items-center gap-3 border border-ink-500 text-fg-light hover:border-copper-500 hover:text-copper-400 transition-all font-mono text-[0.72rem] uppercase tracking-[0.14em] px-7 py-4"
            >
              See our operations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
