import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "primary" | "ghost" | "outline" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-mono uppercase tracking-[0.14em] transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-copper-500 text-ink-950 hover:bg-copper-400 border border-copper-500 hover:border-copper-400",
  ghost:
    "bg-transparent text-fg-light hover:text-copper-400 border border-transparent",
  outline:
    "bg-transparent text-fg-light border border-ink-600 hover:border-copper-500 hover:text-copper-400",
  light:
    "bg-bone-50 text-ink-950 hover:bg-copper-400 border border-bone-50 hover:border-copper-400",
};

const sizes: Record<Size, string> = {
  sm: "text-[0.65rem] px-4 py-2.5",
  md: "text-[0.7rem] px-6 py-3",
  lg: "text-[0.72rem] px-8 py-4",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: CommonProps & { href: string }) {
  const isAnchor = href.startsWith("#") || href.startsWith("http");
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (isAnchor) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  onClick,
  disabled,
}: CommonProps & {
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
}
