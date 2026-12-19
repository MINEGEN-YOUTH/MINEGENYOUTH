"use client";

import dynamic from "next/dynamic";

// Leaflet touches `window` at import time, so we load it client-only.
const OperationsMapInner = dynamic(
  () => import("./OperationsMap").then((m) => m.OperationsMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full flex items-center justify-center bg-ink-850">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-fg-muted">
          Loading map…
        </span>
      </div>
    ),
  }
);

export function OperationsMapClient() {
  return <OperationsMapInner />;
}
