/**
 * Browser signal collector for the "I didn't set a cookie" demonstration.
 *
 * Everything here is read passively from APIs any page can call without a
 * permission prompt. Nothing is sent anywhere: the result lives in component
 * state for the current visit only.
 *
 * Deliberately NOT collected (see the experience's privacy note): canvas/audio
 * hashes, font enumeration, extension probes, WebRTC/STUN, local-network scans,
 * clipboard, input or keystrokes, camera, microphone, geolocation.
 */

export interface UAData {
  brands: string[];
  mobile: boolean;
  platform: string;
  architecture?: string;
  bitness?: string;
  platformVersion?: string;
  model?: string;
  fullVersionList?: { brand: string; version: string }[];
}

export interface BrowserSignals {
  ua: string;
  /** navigator.platform: deprecated but still populated everywhere. */
  navPlatform?: string;
  uaData?: UAData;
  /** true/false when navigator.brave exists, null when it doesn't. */
  isBrave: boolean | null;
  hardwareConcurrency?: number;
  deviceMemory?: number;
  screen: { width: number; height: number };
  viewport: { width: number; height: number };
  pixelRatio: number;
  maxTouchPoints: number;
  pointer: "fine" | "coarse" | "none";
  canHover: boolean;
  colorScheme: "dark" | "light";
  reducedMotion: boolean;
  languages: string[];
  timezone?: string;
  locale?: string;
  webgl: { supported: boolean; renderer?: string };
  connection?: { effectiveType?: string; downlink?: number; rtt?: number; saveData?: boolean };
  /** Hostname only; the full referrer URL is never kept. */
  referrerHost?: string;
}

type NavigatorExtras = Navigator & {
  userAgentData?: {
    brands: { brand: string; version: string }[];
    mobile: boolean;
    platform: string;
    getHighEntropyValues?: (hints: string[]) => Promise<Record<string, unknown>>;
  };
  brave?: { isBrave?: () => Promise<boolean> };
  deviceMemory?: number;
  connection?: { effectiveType?: string; downlink?: number; rtt?: number; saveData?: boolean };
};

const withTimeout = <T,>(p: Promise<T>, ms: number, fallback: T) =>
  Promise.race([p, new Promise<T>((r) => setTimeout(() => r(fallback), ms))]).catch(() => fallback);

async function readUAData(nav: NavigatorExtras): Promise<UAData | undefined> {
  const d = nav.userAgentData;
  if (!d) return undefined;
  const base: UAData = {
    // "Not A;Brand"-style GREASE entries exist to stop exactly this kind of sniffing.
    brands: d.brands.map((b) => b.brand).filter((b) => !/not.?a.?brand/i.test(b)),
    mobile: d.mobile,
    platform: d.platform,
  };
  if (!d.getHighEntropyValues) return base;
  // High-entropy hints resolve without a prompt; the browser decides what to reveal.
  const high = await withTimeout(
    d.getHighEntropyValues(["architecture", "bitness", "platformVersion", "model", "fullVersionList"]),
    800,
    {} as Record<string, unknown>,
  );
  return {
    ...base,
    architecture: typeof high.architecture === "string" && high.architecture ? high.architecture : undefined,
    bitness: typeof high.bitness === "string" && high.bitness ? high.bitness : undefined,
    platformVersion: typeof high.platformVersion === "string" && high.platformVersion ? high.platformVersion : undefined,
    model: typeof high.model === "string" && high.model ? high.model : undefined,
    fullVersionList: Array.isArray(high.fullVersionList)
      ? (high.fullVersionList as { brand: string; version: string }[]).filter((b) => !/not.?a.?brand/i.test(b.brand))
      : undefined,
  };
}

function readWebGL(): BrowserSignals["webgl"] {
  try {
    const canvas = document.createElement("canvas");
    const gl = (canvas.getContext("webgl2") ?? canvas.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return { supported: false };
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? "") || undefined;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return { supported: true, renderer };
  } catch {
    return { supported: false };
  }
}

function referrerHost(): string | undefined {
  try {
    if (!document.referrer) return undefined;
    const host = new URL(document.referrer).hostname;
    // Same-site navigation isn't an "arrival".
    return host && host !== window.location.hostname ? host : undefined;
  } catch {
    return undefined;
  }
}

export async function collectBrowserSignals(): Promise<BrowserSignals> {
  const nav = navigator as NavigatorExtras;
  const mq = (q: string) => window.matchMedia(q).matches;

  const [uaData, isBrave] = await Promise.all([
    readUAData(nav),
    nav.brave?.isBrave ? withTimeout(nav.brave.isBrave(), 800, false) : Promise.resolve(null),
  ]);

  let timezone: string | undefined;
  let locale: string | undefined;
  try {
    const opts = Intl.DateTimeFormat().resolvedOptions();
    timezone = opts.timeZone;
    locale = opts.locale;
  } catch {
    /* Intl unavailable */
  }

  const c = nav.connection;

  return {
    ua: nav.userAgent,
    navPlatform: nav.platform || undefined,
    uaData,
    isBrave,
    hardwareConcurrency: nav.hardwareConcurrency || undefined,
    deviceMemory: typeof nav.deviceMemory === "number" ? nav.deviceMemory : undefined,
    screen: { width: screen.width, height: screen.height },
    viewport: { width: window.innerWidth, height: window.innerHeight },
    pixelRatio: Math.round(window.devicePixelRatio * 100) / 100,
    maxTouchPoints: nav.maxTouchPoints ?? 0,
    pointer: mq("(pointer: fine)") ? "fine" : mq("(pointer: coarse)") ? "coarse" : "none",
    canHover: mq("(hover: hover)"),
    colorScheme: mq("(prefers-color-scheme: dark)") ? "dark" : "light",
    reducedMotion: mq("(prefers-reduced-motion: reduce)"),
    languages: [...(nav.languages ?? [nav.language])].filter(Boolean),
    timezone,
    locale,
    webgl: readWebGL(),
    connection: c
      ? { effectiveType: c.effectiveType, downlink: c.downlink, rtt: c.rtt, saveData: c.saveData }
      : undefined,
    referrerHost: referrerHost(),
  };
}
