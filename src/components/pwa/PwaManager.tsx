"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Download, PlusSquare, RefreshCw, Share, Sparkles, WifiOff, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
  prompt(): Promise<void>;
}

const INSTALL_DISMISS_STORAGE_KEY = "mgy-pwa-install-dismissed-at";
const INSTALL_DISMISS_COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000;
const UPDATE_CHECK_MIN_INTERVAL_MS = 60 * 1000;
const UPDATE_POLL_INTERVAL_MS = 15 * 60 * 1000;
const INSTALL_PROMPT_DELAY_MS = 7000;

const emptySubscribe = () => () => {};

function subscribeStandalone(callback: () => void) {
  const mqStandalone = window.matchMedia("(display-mode: standalone)");
  const mqWco = window.matchMedia("(display-mode: window-controls-overlay)");
  mqStandalone.addEventListener("change", callback);
  mqWco.addEventListener("change", callback);
  window.addEventListener("appinstalled", callback);
  return () => {
    mqStandalone.removeEventListener("change", callback);
    mqWco.removeEventListener("change", callback);
    window.removeEventListener("appinstalled", callback);
  };
}

function getStandaloneSnapshot(): boolean {
  const nav = navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: window-controls-overlay)").matches ||
    nav.standalone === true ||
    document.referrer.startsWith("android-app://")
  );
}

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function detectIosInfo(): { isIos: boolean; isSafari: boolean } {
  const ua = navigator.userAgent;
  const isIos =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (!isIos) return { isIos: false, isSafari: false };
  const isWebKit = /AppleWebKit/i.test(ua);
  const isNonSafariIosBrowser = /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
  return { isIos: true, isSafari: isWebKit && !isNonSafariIosBrowser };
}

function detectIsIos(): boolean {
  return detectIosInfo().isIos;
}

function detectIsIosSafari(): boolean {
  return detectIosInfo().isSafari;
}

function wasInstallRecentlyDismissed(): boolean {
  try {
    const raw = localStorage.getItem(INSTALL_DISMISS_STORAGE_KEY);
    if (!raw) return false;
    const timestamp = Number(raw);
    if (!Number.isFinite(timestamp)) return false;
    return Date.now() - timestamp < INSTALL_DISMISS_COOLDOWN_MS;
  } catch {
    return false;
  }
}

function recordInstallDismissal(): void {
  try {
    localStorage.setItem(INSTALL_DISMISS_STORAGE_KEY, String(Date.now()));
  } catch {
    // Ignore storage failures in restricted browsing modes.
  }
}

function isUserEditingForm(): boolean {
  const active = document.activeElement;
  if (
    active &&
    (active.tagName === "INPUT" ||
      active.tagName === "TEXTAREA" ||
      active.tagName === "SELECT")
  ) {
    return true;
  }
  const fields = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    "form input:not([type='checkbox']):not([type='radio']):not([type='hidden']), form textarea"
  );
  for (const field of fields) {
    if (field.value.trim().length > 0) return true;
  }
  return false;
}

export function PwaManager() {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isStandalone = useSyncExternalStore(
    subscribeStandalone,
    getStandaloneSnapshot,
    () => false
  );
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine,
    () => true
  );
  const isIos = useSyncExternalStore(
    emptySubscribe,
    detectIsIos,
    () => false
  );
  const isIosSafari = useSyncExternalStore(
    emptySubscribe,
    detectIsIosSafari,
    () => false
  );

  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallCard, setShowInstallCard] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [waitingWorker, setWaitingWorker] = useState<ServiceWorker | null>(null);
  const [updateSnoozed, setUpdateSnoozed] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [editingFormWarning, setEditingFormWarning] = useState(false);

  const registrationRef = useRef<ServiceWorkerRegistration | null>(null);
  const lastUpdateCheckRef = useRef<number>(0);
  const userApprovedUpdateRef = useRef<boolean>(false);
  const didReloadRef = useRef<boolean>(false);
  const snoozeTimerRef = useRef<number | null>(null);

  const checkForSwUpdate = useCallback(() => {
    const reg = registrationRef.current;
    if (!reg || !navigator.onLine) return;
    const now = Date.now();
    if (now - lastUpdateCheckRef.current < UPDATE_CHECK_MIN_INTERVAL_MS) return;
    lastUpdateCheckRef.current = now;
    reg.update().catch(() => {});
  }, []);

  useEffect(() => {
    let installDelayTimer: number | null = null;
    let iosDelayTimer: number | null = null;
    let hasInteracted = false;

    const scheduleInstallCard = () => {
      if (installDelayTimer !== null) return;
      installDelayTimer = window.setTimeout(() => {
        if (!getStandaloneSnapshot() && !wasInstallRecentlyDismissed()) {
          setShowInstallCard(true);
        }
      }, INSTALL_PROMPT_DELAY_MS);
    };

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      if (getStandaloneSnapshot() || wasInstallRecentlyDismissed()) return;
      setDeferredPrompt(event as BeforeInstallPromptEvent);
      setShowIosGuide(false);
      scheduleInstallCard();
    };

    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setShowInstallCard(false);
      setShowIosGuide(false);
      setInstalling(false);
    };

    const onFirstScrollOrTap = () => {
      if (hasInteracted) return;
      hasInteracted = true;
      if (installDelayTimer !== null) {
        window.clearTimeout(installDelayTimer);
        installDelayTimer = window.setTimeout(() => {
          if (!getStandaloneSnapshot() && !wasInstallRecentlyDismissed()) {
            setShowInstallCard(true);
          }
        }, 2500);
      }
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);
    window.addEventListener("scroll", onFirstScrollOrTap, { passive: true, once: true });

    if (detectIsIos() && !getStandaloneSnapshot() && !wasInstallRecentlyDismissed()) {
      iosDelayTimer = window.setTimeout(() => {
        if (!getStandaloneSnapshot() && !wasInstallRecentlyDismissed()) {
          setShowIosGuide(true);
        }
      }, INSTALL_PROMPT_DELAY_MS);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
      window.removeEventListener("scroll", onFirstScrollOrTap);
      if (installDelayTimer !== null) window.clearTimeout(installDelayTimer);
      if (iosDelayTimer !== null) window.clearTimeout(iosDelayTimer);
    };
  }, []);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    let unmounted = false;
    let pollTimer: number | null = null;
    let initialCheckTimer: number | null = null;

    const attachWaitingWorker = (worker: ServiceWorker | null) => {
      if (!worker || unmounted) return;
      setWaitingWorker(worker);
      setUpdateSnoozed(false);
    };

    const monitorInstallingWorker = (worker: ServiceWorker | null) => {
      if (!worker) return;
      worker.addEventListener("statechange", () => {
        if (worker.state === "installed" && navigator.serviceWorker.controller) {
          attachWaitingWorker(worker);
        }
      });
    };

    const onControllerChange = () => {
      if (!userApprovedUpdateRef.current || didReloadRef.current) return;
      didReloadRef.current = true;
      window.location.reload();
    };

    navigator.serviceWorker.addEventListener("controllerchange", onControllerChange);

    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then((registration) => {
        if (unmounted) return;
        registrationRef.current = registration;

        if (registration.waiting && navigator.serviceWorker.controller) {
          attachWaitingWorker(registration.waiting);
        }

        if (registration.installing) {
          monitorInstallingWorker(registration.installing);
        }

        registration.addEventListener("updatefound", () => {
          monitorInstallingWorker(registration.installing);
        });

        initialCheckTimer = window.setTimeout(() => {
          checkForSwUpdate();
        }, 4000);

        pollTimer = window.setInterval(() => {
          checkForSwUpdate();
        }, UPDATE_POLL_INTERVAL_MS);
      })
      .catch(() => {
        // Gracefully degrade if service worker registration is blocked or unsupported.
      });

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        checkForSwUpdate();
      }
    };

    const onFocusOrOnline = () => checkForSwUpdate();

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("focus", onFocusOrOnline);
    window.addEventListener("online", onFocusOrOnline);

    return () => {
      unmounted = true;
      if (pollTimer !== null) window.clearInterval(pollTimer);
      if (initialCheckTimer !== null) window.clearTimeout(initialCheckTimer);
      if (snoozeTimerRef.current !== null) window.clearTimeout(snoozeTimerRef.current);
      navigator.serviceWorker.removeEventListener("controllerchange", onControllerChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("focus", onFocusOrOnline);
      window.removeEventListener("online", onFocusOrOnline);
    };
  }, [checkForSwUpdate]);

  useEffect(() => {
    checkForSwUpdate();
  }, [pathname, checkForSwUpdate]);

  async function handleInstallClick() {
    if (!deferredPrompt || installing) return;
    setInstalling(true);
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "dismissed") {
        recordInstallDismissal();
      }
      setDeferredPrompt(null);
      setShowInstallCard(false);
    } catch {
      setShowInstallCard(false);
    } finally {
      setInstalling(false);
    }
  }

  function handleDismissInstall() {
    recordInstallDismissal();
    setShowInstallCard(false);
    setShowIosGuide(false);
  }

  function handleUpdateNow() {
    if (!waitingWorker || updating) return;
    if (isUserEditingForm() && !editingFormWarning) {
      setEditingFormWarning(true);
      return;
    }
    setEditingFormWarning(false);
    setUpdating(true);
    userApprovedUpdateRef.current = true;
    waitingWorker.postMessage({ type: "SKIP_WAITING" });

    window.setTimeout(() => {
      if (!didReloadRef.current) {
        didReloadRef.current = true;
        window.location.reload();
      }
    }, 3500);
  }

  function handlePostponeUpdate() {
    setUpdateSnoozed(true);
    setEditingFormWarning(false);
    if (snoozeTimerRef.current !== null) {
      window.clearTimeout(snoozeTimerRef.current);
    }
    snoozeTimerRef.current = window.setTimeout(() => {
      setUpdateSnoozed(false);
    }, 30 * 60 * 1000);
  }

  if (!mounted) return null;

  const showUpdateBanner = Boolean(waitingWorker) && !updateSnoozed;
  const shouldShowAndroidInstall =
    !isStandalone && Boolean(deferredPrompt) && showInstallCard && !showUpdateBanner;
  const shouldShowIosInstall =
    !isStandalone && isIos && !deferredPrompt && showIosGuide && !showUpdateBanner;

  return (
    <>
      {/* Offline status indicator (hidden on /offline itself) */}
      {!isOnline && pathname !== "/offline" && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 z-[55] flex items-center gap-2.5 border px-4 py-2.5 shadow-lg"
          style={{
            background: "#0b1f4d",
            borderColor: "rgba(212, 175, 55, 0.45)",
            color: "#faf5ed",
          }}
        >
          <WifiOff className="w-4 h-4 shrink-0" style={{ color: "#d4af37" }} />
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em]">
            Offline · Cached pages only
          </span>
        </div>
      )}

      {/* New Vercel deployment update notification */}
      {showUpdateBanner && (
        <aside
          role="dialog"
          aria-label="Application update available"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[390px] z-[55] border shadow-2xl p-5"
          style={{
            background: "#0b1f4d",
            borderColor: "#c5a028",
            color: "#faf5ed",
          }}
        >
          <div className="flex items-start gap-3.5">
            <div
              className="w-10 h-10 shrink-0 rounded-full overflow-hidden border bg-white flex items-center justify-center"
              style={{ borderColor: "#d4af37" }}
            >
              <Image
                src="/icons/icon-192x192.png"
                alt="MINEGEN YOUTH logo"
                width={40}
                height={40}
                className="object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.18em]"
                  style={{ color: "#d4af37" }}
                >
                  <Sparkles className="w-3 h-3" />
                  New Version Ready
                </span>
                <button
                  type="button"
                  onClick={handlePostponeUpdate}
                  aria-label="Dismiss update notification"
                  className="p-1 opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
                  style={{ color: "#e2d4ba" }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2 className="font-display text-lg leading-snug mt-1" style={{ color: "#faf5ed" }}>
                Update MINEGEN YOUTH
              </h2>
              <p className="text-xs leading-relaxed mt-1.5" style={{ color: "#e2d4ba" }}>
                {editingFormWarning
                  ? "You have unsaved form input. Finish submitting first, or click Update Now again to reload."
                  : "A newer version has been deployed. Update now to load the latest content and improvements."}
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleUpdateNow}
                  disabled={updating}
                  className="inline-flex items-center justify-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] px-4 py-2.5 transition-opacity cursor-pointer disabled:opacity-70"
                  style={{ background: "#c5a028", color: "#0b1f4d", fontWeight: 600 }}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${updating ? "animate-spin" : ""}`} />
                  {updating ? "Updating…" : "Update Now"}
                </button>
                <button
                  type="button"
                  onClick={handlePostponeUpdate}
                  disabled={updating}
                  className="font-mono text-[0.66rem] uppercase tracking-[0.14em] px-3.5 py-2.5 border transition-colors cursor-pointer"
                  style={{
                    borderColor: "rgba(250, 245, 237, 0.28)",
                    color: "#faf5ed",
                  }}
                >
                  Later
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* Custom Android / Chromium Install Card */}
      {shouldShowAndroidInstall && (
        <aside
          role="dialog"
          aria-label="Install MINEGEN YOUTH app"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[400px] z-[55] bg-white border shadow-2xl p-5"
          style={{ borderColor: "#c5a028" }}
        >
          <div className="flex items-start gap-3.5">
            <div
              className="w-12 h-12 shrink-0 rounded-full overflow-hidden border bg-white flex items-center justify-center"
              style={{ borderColor: "rgba(197, 160, 40, 0.5)" }}
            >
              <Image
                src="/icons/icon-192x192.png"
                alt="MINEGEN YOUTH logo"
                width={48}
                height={48}
                className="object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono text-[0.58rem] uppercase tracking-[0.18em]"
                  style={{ color: "#c5a028" }}
                >
                  MINEGEN YOUTH App
                </span>
                <button
                  type="button"
                  onClick={handleDismissInstall}
                  aria-label="Close installation prompt"
                  className="p-1 text-fg-muted hover:text-fg-light transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2 className="font-display text-lg text-fg-light leading-snug mt-0.5">
                Install MINEGEN YOUTH
              </h2>
              <p className="text-xs text-fg-muted leading-relaxed mt-1.5">
                Get faster access to MINEGEN YOUTH directly from your home screen.
                Enjoy a convenient app-like experience without searching for the
                website every time.
              </p>

              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleInstallClick}
                  disabled={installing}
                  className="inline-flex items-center justify-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] px-4 py-2.5 transition-opacity cursor-pointer disabled:opacity-70"
                  style={{ background: "#c5a028", color: "#0b1f4d", fontWeight: 600 }}
                >
                  <Download className="w-3.5 h-3.5" />
                  {installing ? "Installing…" : "Install App"}
                </button>
                <button
                  type="button"
                  onClick={handleDismissInstall}
                  className="font-mono text-[0.66rem] uppercase tracking-[0.14em] px-3.5 py-2.5 border border-ink-600/50 text-fg-soft hover:border-copper-500 transition-colors cursor-pointer"
                >
                  Not Now
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}

      {/* iPhone & iPad Safari Installation Guidance */}
      {shouldShowIosInstall && (
        <aside
          role="dialog"
          aria-label="Add MINEGEN YOUTH to iPhone or iPad home screen"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[400px] z-[55] bg-white border shadow-2xl p-5"
          style={{ borderColor: "#c5a028" }}
        >
          <div className="flex items-start gap-3.5">
            <div
              className="w-12 h-12 shrink-0 rounded-full overflow-hidden border bg-white flex items-center justify-center"
              style={{ borderColor: "rgba(197, 160, 40, 0.5)" }}
            >
              <Image
                src="/icons/icon-192x192.png"
                alt="MINEGEN YOUTH logo"
                width={48}
                height={48}
                className="object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="font-mono text-[0.58rem] uppercase tracking-[0.18em]"
                  style={{ color: "#c5a028" }}
                >
                  iPhone &amp; iPad Guide
                </span>
                <button
                  type="button"
                  onClick={handleDismissInstall}
                  aria-label="Close installation guide"
                  className="p-1 text-fg-muted hover:text-fg-light transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2 className="font-display text-lg text-fg-light leading-snug mt-0.5">
                Install MINEGEN YOUTH
              </h2>
              <p className="text-xs text-fg-muted leading-relaxed mt-1.5">
                {isIosSafari
                  ? "Add MINEGEN YOUTH to your home screen in Safari for quick, full-screen access anytime:"
                  : "Open this page in Safari to add MINEGEN YOUTH to your home screen for full-screen access anytime:"}
              </p>

              <ol className="mt-3 space-y-2 text-xs text-fg-soft">
                <li className="flex items-center gap-2.5">
                  <span
                    className="w-5 h-5 shrink-0 flex items-center justify-center font-mono text-[0.6rem]"
                    style={{ background: "#f4ecdd", color: "#0b1f4d" }}
                  >
                    1
                  </span>
                  <span className="inline-flex items-center gap-1.5 flex-wrap">
                    Tap the <strong className="text-fg-light">Share</strong> button
                    <Share className="w-3.5 h-3.5 inline" style={{ color: "#0b1f4d" }} />
                    in Safari&rsquo;s menu bar.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span
                    className="w-5 h-5 shrink-0 flex items-center justify-center font-mono text-[0.6rem]"
                    style={{ background: "#f4ecdd", color: "#0b1f4d" }}
                  >
                    2
                  </span>
                  <span className="inline-flex items-center gap-1.5 flex-wrap">
                    Select <strong className="text-fg-light">Add to Home Screen</strong>
                    <PlusSquare className="w-3.5 h-3.5 inline" style={{ color: "#0b1f4d" }} />
                    and tap Add.
                  </span>
                </li>
              </ol>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleDismissInstall}
                  className="font-mono text-[0.66rem] uppercase tracking-[0.14em] px-4 py-2 border border-ink-600/50 text-fg-soft hover:border-copper-500 transition-colors cursor-pointer"
                >
                  Not Now
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
