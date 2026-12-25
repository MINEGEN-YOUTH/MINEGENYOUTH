import Image from "next/image";

type OrbitingLogoProps = {
  sizeClass?: string;
  paddingClass?: string;
  imageSize?: number;
  ringColor?: string;
  particleSizeClass?: string;
  alt?: string;
  priority?: boolean;
};

/**
 * OrbitingLogo — keeps the official MINEGEN YOUTH logo completely stationary
 * while surrounding it with a thin golden orbital path and a slow-moving
 * glowing particle. Respects prefers-reduced-motion via CSS.
 */
export function OrbitingLogo({
  sizeClass = "w-[44px] h-[44px] sm:w-[52px] sm:h-[52px]",
  paddingClass = "p-[3px] sm:p-[4px]",
  imageSize = 44,
  ringColor = "rgba(197, 160, 40, 0.55)",
  particleSizeClass = "w-[5px] h-[5px]",
  alt = "MINEGEN YOUTH logo",
  priority = false,
}: OrbitingLogoProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 ${sizeClass} ${paddingClass}`}
    >
      {/* Thin golden circular orbit track */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{ border: `1px solid ${ringColor}` }}
      />

      {/* Slow continuous orbital carrier for the glowing particle */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full logo-orbit-track"
      >
        <span
          className={`absolute left-1/2 -top-[2.5px] -translate-x-1/2 rounded-full logo-orbit-particle ${particleSizeClass}`}
        />
      </span>

      {/* Completely stationary official logo */}
      <span className="relative w-full h-full rounded-full overflow-hidden bg-white">
        <Image
          src="/mgy-logo.jpg"
          alt={alt}
          width={imageSize}
          height={imageSize}
          className="w-full h-full rounded-full object-cover"
          priority={priority}
        />
      </span>
    </span>
  );
}
