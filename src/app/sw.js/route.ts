export const dynamic = "force-static";

const IS_DEV = process.env.NODE_ENV === "development";
const BUILD_STAMP = new Date().toISOString();
const APP_VERSION = IS_DEV
  ? "dev-local"
  : process.env.CF_PAGES_COMMIT_SHA?.slice(0, 12) ||
  process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 12) ||
  process.env.VERCEL_DEPLOYMENT_ID ||
  `mgy-${BUILD_STAMP}`;

const SERVICE_WORKER_SOURCE = `/* MINEGEN YOUTH Service Worker (${APP_VERSION}) */
const SW_VERSION = ${JSON.stringify(APP_VERSION)};
const IS_DEV = ${JSON.stringify(IS_DEV)};
const CACHE_PREFIX = "mgy-pwa";
const SHELL_CACHE = CACHE_PREFIX + "-shell-" + SW_VERSION;
const STATIC_CACHE = CACHE_PREFIX + "-static-" + SW_VERSION;
const MEDIA_CACHE = CACHE_PREFIX + "-media-" + SW_VERSION;
const PAGES_CACHE = CACHE_PREFIX + "-pages-" + SW_VERSION;

const ACTIVE_CACHES = new Set([
  SHELL_CACHE,
  STATIC_CACHE,
  MEDIA_CACHE,
  PAGES_CACHE,
]);

const PRECACHE_URLS = [
  "/offline",
  "/mgy-logo.jpg",
  "/images/hero-openpit.jpg",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "/icons/icon-maskable-512x512.png",
  "/icons/apple-touch-icon.png",
];

const BYPASS_PATH_PREFIXES = [
  "/api/",
  "/auth/",
  "/supabase/",
  "/login",
  "/signin",
  "/signup",
  "/logout",
  "/reset-password",
  "/dashboard",
  "/admin",
  "/account",
  "/profile",
  "/_next/webpack-hmr",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      await cache.add(new Request("/offline", { cache: "reload" }));
      await Promise.allSettled(
        PRECACHE_URLS.filter((url) => url !== "/offline").map((url) =>
          cache.add(new Request(url, { cache: "reload" }))
        )
      );
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => !ACTIVE_CACHES.has(key))
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  const data = event.data;
  if (!data || typeof data !== "object") return;

  if (data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }

  if (data.type === "GET_VERSION") {
    const payload = { type: "SW_VERSION", version: SW_VERSION };
    if (event.ports && event.ports[0]) {
      event.ports[0].postMessage(payload);
    } else if (event.source && "postMessage" in event.source) {
      event.source.postMessage(payload);
    }
  }
});

function shouldBypassRequest(request, url) {
  if (request.method !== "GET") return true;
  if (url.protocol !== "http:" && url.protocol !== "https:") return true;
  if (url.origin !== self.location.origin) return true;

  if (
    url.pathname === "/sw.js" ||
    url.pathname === "/manifest.webmanifest" ||
    url.pathname === "/manifest.json" ||
    url.pathname === "/api" ||
    url.pathname === "/auth"
  ) {
    return true;
  }

  for (const prefix of BYPASS_PATH_PREFIXES) {
    if (url.pathname.startsWith(prefix)) return true;
  }

  if (
    request.headers.has("authorization") ||
    request.headers.has("next-action") ||
    request.headers.get("rsc") === "1" ||
    url.searchParams.has("_rsc")
  ) {
    return true;
  }

  return false;
}

function isCacheablePublicResponse(response) {
  if (!response || !response.ok || response.status !== 200) return false;
  if (response.type !== "basic") return false;
  if (response.headers.has("set-cookie")) return false;

  const cacheControl = (response.headers.get("cache-control") || "").toLowerCase();
  if (cacheControl.includes("no-store") || cacheControl.includes("private")) {
    return false;
  }

  const vary = (response.headers.get("vary") || "").toLowerCase();
  if (vary.includes("cookie") || vary.includes("authorization")) {
    return false;
  }

  return true;
}

async function handleNavigation(request) {
  try {
    const networkResponse = await fetch(request);
    if (!IS_DEV && isCacheablePublicResponse(networkResponse)) {
      const cache = await caches.open(PAGES_CACHE);
      cache.put(request, networkResponse.clone()).catch(() => {});
    }
    return networkResponse;
  } catch {
    if (!IS_DEV) {
      const pagesCache = await caches.open(PAGES_CACHE);
      const cachedPage = await pagesCache.match(request);
      if (cachedPage) return cachedPage;
    }

    const shellCache = await caches.open(SHELL_CACHE);
    const offlinePage = await shellCache.match("/offline");
    if (offlinePage) return offlinePage;

    return new Response(
      "<!doctype html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Offline · MINEGEN YOUTH</title></head><body style='font-family:system-ui,sans-serif;background:#faf5ed;color:#0b1f4d;padding:2rem;text-align:center'><h1>MINEGEN YOUTH</h1><p>Internet connection is unavailable. Please reconnect and try again.</p></body></html>",
      {
        status: 503,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      }
    );
  }
}

async function handleCacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;

  const networkResponse = await fetch(request);
  if (isCacheablePublicResponse(networkResponse)) {
    cache.put(request, networkResponse.clone()).catch(() => {});
  }
  return networkResponse;
}

async function handleStaleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  const networkPromise = fetch(request)
    .then((response) => {
      if (isCacheablePublicResponse(response)) {
        cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    })
    .catch(() => null);

  if (cached) return cached;

  const networkResponse = await networkPromise;
  if (networkResponse) return networkResponse;

  return new Response("", { status: 504, statusText: "Gateway Timeout" });
}

async function handleNetworkFirstMedia(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const networkResponse = await fetch(request);
    if (isCacheablePublicResponse(networkResponse)) {
      cache.put(request, networkResponse.clone()).catch(() => {});
    }
    return networkResponse;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;
    return new Response("", { status: 504, statusText: "Offline" });
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (shouldBypassRequest(request, url)) return;

  if (request.mode === "navigate") {
    event.respondWith(handleNavigation(request));
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    if (IS_DEV) return;
    event.respondWith(handleCacheFirst(request, STATIC_CACHE));
    return;
  }

  if (url.pathname.startsWith("/_next/image")) {
    if (IS_DEV) return;
    event.respondWith(handleNetworkFirstMedia(request, MEDIA_CACHE));
    return;
  }

  if (url.pathname.startsWith("/brochures/")) {
    event.respondWith(handleNetworkFirstMedia(request, MEDIA_CACHE));
    return;
  }

  if (
    url.pathname.startsWith("/images/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/mgy-logo.jpg" ||
    url.pathname === "/favicon.ico"
  ) {
    event.respondWith(handleStaleWhileRevalidate(request, MEDIA_CACHE));
  }
});
`;

export function GET() {
  return new Response(SERVICE_WORKER_SOURCE, {
    status: 200,
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "Service-Worker-Allowed": "/",
      "Content-Security-Policy": "default-src 'self'; script-src 'self'",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
