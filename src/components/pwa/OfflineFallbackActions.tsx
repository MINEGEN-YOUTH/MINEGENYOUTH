"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, RefreshCw, Wifi, WifiOff } from "lucide-react";

function subscribeOnlineStatus(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

export function OfflineFallbackActions() {
  const isOnline = useSyncExternalStore(
    subscribeOnlineStatus,
    () => navigator.onLine,
    () => false
  );
  const [retrying, setRetrying] = useState(false);

  function handleRetry() {
    setRetrying(true);
    window.location.reload();
  }

  return (
    <div className="mt-8">
      <div
        className="inline-flex items-center gap-2 px-3 py-1.5 border font-mono text-[0.65rem] uppercase tracking-[0.16em]"
        style={
          isOnline
            ? {
                borderColor: "rgba(101, 163, 13, 0.35)",
                background: "rgba(101, 163, 13, 0.08)",
                color: "#4d7c0f",
              }
            : {
                borderColor: "rgba(197, 160, 40, 0.45)",
                background: "rgba(197, 160, 40, 0.08)",
                color: "#866f1a",
              }
        }
      >
        {isOnline ? (
          <>
            <Wifi className="w-3.5 h-3.5" />
            Connection restored — tap retry to load latest page
          </>
        ) : (
          <>
            <WifiOff className="w-3.5 h-3.5" />
            No active internet connection
          </>
        )}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleRetry}
          disabled={retrying}
          className="inline-flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.14em] px-7 py-4 transition-all cursor-pointer disabled:opacity-70"
          style={{ background: "#c5a028", color: "#0b1f4d" }}
        >
          <RefreshCw className={`w-4 h-4 ${retrying ? "animate-spin" : ""}`} />
          {retrying ? "Retrying…" : "Retry"}
        </button>

        <Link
          href="/"
          className="inline-flex items-center gap-3 border font-mono text-[0.72rem] uppercase tracking-[0.14em] px-7 py-4 transition-all"
          style={{ borderColor: "var(--color-ink-600)", color: "var(--color-fg-light)" }}
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>
      </div>
    </div>
  );
}
