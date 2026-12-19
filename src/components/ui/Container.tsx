import { type ReactNode } from "react";

export function Container({
  children,
  className = "",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide";
}) {
  const maxW =
    size === "narrow" ? "max-w-3xl" : size === "wide" ? "max-w-[1600px]" : "max-w-[1400px]";
  return (
    <div className={`mx-auto w-full ${maxW} px-6 md:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
