"use client";

import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { OPERATING_AREA } from "@/lib/data";

// Custom gold map pin matching the MGY logo
const operationIcon = L.divIcon({
  className: "mgy-map-pin",
  html: `<span style="
    display:block;
    width:16px;height:16px;
    background:#c5a028;
    border:3px solid #0b1f4d;
    border-radius:50%;
    box-shadow:0 0 0 5px rgba(197,160,40,0.25);
  "></span>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

export function OperationsMap() {
  return (
    <MapContainer
      center={[OPERATING_AREA.lat, OPERATING_AREA.lng]}
      zoom={9}
      minZoom={5}
      maxZoom={14}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%", background: "#ede2cd" }}
      worldCopyJump
      attributionControl
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <Marker position={[OPERATING_AREA.lat, OPERATING_AREA.lng]} icon={operationIcon}>
        <Popup>
          <div style={{ minWidth: "200px" }}>
            <div style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "0.6rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#c5a028",
              marginBottom: "4px",
            }}>
              Operating Area
            </div>
            <div style={{
              fontFamily: "Fraunces, serif",
              fontSize: "1.1rem",
              color: "#0b1f4d",
              marginBottom: "4px",
              fontWeight: 600,
            }}>
              Geita Region
            </div>
            <div style={{
              fontSize: "0.75rem",
              color: "#5a6b8a",
              marginBottom: "6px",
            }}>
              Geita Region · Tanzania
            </div>
            <div style={{
              fontSize: "0.7rem",
              color: "#34416b",
              lineHeight: 1.4,
            }}>
              Part of the Lake Victoria Gold Field — one of Tanzania&rsquo;s most significant gold-producing regions.
            </div>
          </div>
        </Popup>
      </Marker>

      {/* Highlight circle showing the operating area */}
      <CircleMarker
        center={[OPERATING_AREA.lat, OPERATING_AREA.lng]}
        radius={30}
        pathOptions={{
          color: "#c5a028",
          weight: 1.5,
          fillColor: "#c5a028",
          fillOpacity: 0.08,
        }}
      />
      <CircleMarker
        center={[OPERATING_AREA.lat, OPERATING_AREA.lng]}
        radius={50}
        pathOptions={{
          color: "#c5a028",
          weight: 1,
          fillColor: "#c5a028",
          fillOpacity: 0.04,
          dashArray: "5, 5",
        }}
      />
    </MapContainer>
  );
}
