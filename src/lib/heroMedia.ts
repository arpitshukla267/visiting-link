export const HERO_BG_VIDEO = "/hero/hero_vid.mp4";

export const HERO_CARD_IMAGES = [
  "/work/videha.webp",
  "/work/loomstone.webp",
  "/work/crm.jpg",
  "/work/conbell.webp",
  "/work/allservoz.png",
  "/work/krishnayan.webp",
] as const;

const HERO_MEDIA_CACHE_KEY = "vl_hero_media_cached_v1";
const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

export function hasHeroMediaCache(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = window.localStorage.getItem(HERO_MEDIA_CACHE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { v?: number; ts?: number };
    if (parsed?.v !== 1 || typeof parsed.ts !== "number") return false;
    return Date.now() - parsed.ts < CACHE_TTL_MS;
  } catch {
    return false;
  }
}

export function markHeroMediaCached(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      HERO_MEDIA_CACHE_KEY,
      JSON.stringify({ v: 1, ts: Date.now() }),
    );
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

function preloadImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

function preloadVideo(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof document === "undefined") {
      resolve(false);
      return;
    }

    const video = document.createElement("video");
    video.preload = "auto";
    video.muted = true;
    video.playsInline = true;

    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      video.removeEventListener("canplaythrough", onReady);
      video.removeEventListener("loadeddata", onReady);
      video.removeEventListener("error", onError);
      resolve(ok);
    };

    const onReady = () => finish(true);
    const onError = () => finish(false);

    video.addEventListener("canplaythrough", onReady, { once: true });
    video.addEventListener("loadeddata", onReady, { once: true });
    video.addEventListener("error", onError, { once: true });
    video.src = src;
    video.load();
  });
}

/**
 * Preloads the hero background video and hero card images during StartupLoader,
 * capped at `maxDurationMs` so startup never stalls.
 */
export async function preloadHeroMedia({
  maxDurationMs = 4500,
  onProgress,
}: {
  maxDurationMs?: number;
  onProgress?: (loaded: number, total: number) => void;
} = {}): Promise<void> {
  if (typeof window === "undefined") return;

  const total = HERO_CARD_IMAGES.length + 1;
  let loaded = 0;

  const bump = () => {
    loaded += 1;
    onProgress?.(loaded, total);
  };

  const allAssetsPromise = Promise.all([
    ...HERO_CARD_IMAGES.map((src) =>
      preloadImage(src).then((ok) => {
        bump();
        return ok;
      }),
    ),
    preloadVideo(HERO_BG_VIDEO).then((ok) => {
      bump();
      return ok;
    }),
  ]).then((results) => {
    if (results.some(Boolean)) {
      markHeroMediaCached();
    }
  });

  await Promise.race([
    allAssetsPromise,
    new Promise<void>((resolve) => {
      window.setTimeout(resolve, maxDurationMs);
    }),
  ]);
}
