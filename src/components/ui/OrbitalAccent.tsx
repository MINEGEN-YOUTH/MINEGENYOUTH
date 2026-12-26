export function OrbitalAccent({
  sizeClass = "w-10 h-10",
  className = "",
}: {
  sizeClass?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center rounded-full shrink-0 ${sizeClass} ${className}`}
    >
      <span
        className="absolute inset-0 rounded-full"
        style={{ border: "1px solid rgba(197, 160, 40, 0.42)" }}
      />
      <span
        className="absolute inset-[22%] rounded-full"
        style={{ border: "1px solid rgba(212, 175, 55, 0.25)" }}
      />
      <span className="w-1.5 h-1.5 rounded-full bg-[#c5a028]" />
      <span className="absolute inset-0 rounded-full logo-orbit-track">
        <span className="absolute left-1/2 -top-[2px] -translate-x-1/2 w-[4px] h-[4px] rounded-full logo-orbit-particle" />
      </span>
    </span>
  );
}
