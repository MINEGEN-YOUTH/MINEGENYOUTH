"use client";

import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { OPERATING_AREA } from "@/lib/data";

const geitaGisIcon = L.divIcon({
  className: "mgy-gis-marker",
  html: `<div class="mgy-gis-pin-wrap">
    <span class="mgy-gis-radar"></span>
    <span class="mgy-gis-radar mgy-gis-radar--delayed"></span>
    <span class="mgy-gis-core"></span>
  </div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export function OperationsMap() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [tileErrorCount, setTileErrorCount] = useState(0);
  const [tilesLoaded, setTilesLoaded] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showFallback = !tilesLoaded && tileErrorCount >= 3;

  return (
    <div
      ref={wrapperRef}
      className="relative h-full w-full overflow-hidden rounded-[18px]"
      style={{ backgroundColor: "#0b1628" }}
    >
      {/* Subtle dark GIS coordinate grid background behind tiles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(212, 175, 55, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(212, 175, 55, 0.14) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {!showFallback ? (
        <MapContainer
          center={[OPERATING_AREA.lat, OPERATING_AREA.lng]}
          zoom={9}
          minZoom={5}
          maxZoom={14}
          scrollWheelZoom={false}
          style={{ height: "100%", width: "100%", background: "#0b1628" }}
          worldCopyJump
          attributionControl
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            eventHandlers={{
              tileload: () => setTilesLoaded(true),
              tileerror: () => setTileErrorCount((c) => c + 1),
            }}
          />

          {inView && (
            <>
              <Marker
                position={[OPERATING_AREA.lat, OPERATING_AREA.lng]}
                icon={geitaGisIcon}
              >
                <Popup>
                  <div style={{ minWidth: "210px" }}>
                    <div
                      style={{
                        fontFamily: "JetBrains Mono, monospace",
                        fontSize: "0.58rem",
                        letterSpacing: "0.16em",
                        textTransform: "uppercase",
                        color: "#d4af37",
                        marginBottom: "4px",
                      }}
                    >
                      OPERATING AREA
                    </div>
                    <div
                      style={{
                        fontFamily: "Fraunces, serif",
                        fontSize: "1.1rem",
                        color: "#ffffff",
                        marginBottom: "2px",
                        fontWeight: 500,
                      }}
                    >
                      GEITA REGION
                    </div>
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "#cbd5e1",
                        marginBottom: "6px",
                      }}
                    >
                      Tanzania · 2.85°S, 32.20°E
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: "#cbd5e1",
                        lineHeight: 1.45,
                      }}
                    >
                      Part of the Lake Victoria Gold Field — Tanzania&rsquo;s
                      primary gold-producing belt.
                    </div>
                  </div>
                </Popup>
              </Marker>

              {/* Soft golden location intelligence highlight zones */}
              <Circle
                center={[OPERATING_AREA.lat, OPERATING_AREA.lng]}
                radius={14000}
                pathOptions={{
                  color: "#d4af37",
                  weight: 1.5,
                  opacity: 0.7,
                  fillColor: "#d4af37",
                  fillOpacity: 0.14,
                }}
              />
              <Circle
                center={[OPERATING_AREA.lat, OPERATING_AREA.lng]}
                radius={28000}
                pathOptions={{
                  color: "#c5a028",
                  weight: 1,
                  opacity: 0.45,
                  fillColor: "#c5a028",
                  fillOpacity: 0.05,
                  dashArray: "6 6",
                }}
              />
            </>
          )}
        </MapContainer>
      ) : (
        /* Graceful dark GIS fallback when external tiles are offline/unavailable */
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-center p-6 text-center">
          <div className="relative flex items-center justify-center w-28 h-28">
            <span className="mgy-gis-radar" />
            <span className="mgy-gis-radar mgy-gis-radar--delayed" />
            <span
              className="absolute inset-3 rounded-full border border-dashed"
              style={{ borderColor: "rgba(212, 175, 55, 0.4)" }}
            />
            <span className="mgy-gis-core" />
          </div>
          <div className="mt-5 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-[#d4af37]">
            GEITA REGION · TANZANIA
          </div>
          <div className="mt-1.5 font-display text-xl text-white">
            Lake Victoria Gold Field
          </div>
          <div className="mt-2 font-mono text-[0.68rem] text-[#cbd5e1]">
            2.85°S, 32.20°E · Operating Area
          </div>
          <p className="mt-3 max-w-xs text-xs text-[#94a3b8] leading-relaxed">
            Interactive map tiles require an active internet connection. Geita
            Region coordinates remain anchored offline.
          </p>
        </div>
      )}

      {/* Refined GIS location badge */}
      <div
        className="pointer-events-none absolute top-4 left-4 z-[400] rounded-[12px] border px-3.5 py-2.5 backdrop-blur-md shadow-lg"
        style={{
          backgroundColor: "rgba(11, 31, 51, 0.88)",
          borderColor: "rgba(212, 175, 55, 0.42)",
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full bg-[#d4af37]"
            style={{ boxShadow: "0 0 8px rgba(212, 175, 55, 0.9)" }}
          />
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-white font-semibold">
            GEITA REGION
          </span>
        </div>
        <div className="mt-0.5 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-[#d4af37]">
          TANZANIA · OPERATING AREA
        </div>
      </div>

      {/* Bottom-right coordinates readout */}
      <div
        className="pointer-events-none absolute bottom-9 right-3 z-[400] rounded-[8px] border px-2.5 py-1 backdrop-blur-sm font-mono text-[0.56rem] tracking-[0.14em] text-[#cbd5e1]"
        style={{
          backgroundColor: "rgba(11, 22, 40, 0.82)",
          borderColor: "rgba(51, 65, 85, 0.85)",
        }}
      >
        2.85°S · 32.20°E
      </div>
    </div>
  );
}
