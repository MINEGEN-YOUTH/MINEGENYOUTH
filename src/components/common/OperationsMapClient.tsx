"use client";

import dynamic from "next/dynamic";

// Leaflet touches `window` at import time, so we load it client-only.
const OperationsMapInner = dynamic(
  () => import("./OperationsMap").then((m) => m.OperationsMap),
  {
    ssr: false,
    loading: () => (
      <div
        className="h-full w-full flex flex-col items-center justify-center rounded-[18px] p-6"
        style={{ backgroundColor: "#0b1628" }}
      >
        <div className="relative flex items-center justify-center w-14 h-14">
          <span className="mgy-gis-radar" />
          <span className="mgy-gis-core" />
        </div>
        <span className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[#d4af37]">
          Initializing Geita GIS Map…
        </span>
      </div>
    ),
  }
);

export function OperationsMapClient() {
  return <OperationsMapInner />;
}
