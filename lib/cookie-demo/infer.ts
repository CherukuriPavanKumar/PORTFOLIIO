/**
 * Inference engine: turns raw signals into narrated claims.
 *
 * Every claim carries a confidence level and a "how?" explanation listing the
 * API used, the value observed, the reasoning and its limits. If a signal is
 * missing or contradictory the claim is omitted or marked unknown — nothing is
 * filled in with a guess dressed up as fact.
 *
 * Narrative structure and several turns of phrase are adapted from
 * "I didn't set a cookie" by Kuber Mehta (https://github.com/Kuberwastaken/cookie),
 * used under its modified MIT license; see components/cookie-demo/NOTICE.md.
 */

import type { BrowserSignals } from "./signals";
import type { NetworkContext } from "./network";

export type Confidence = "certain" | "likely" | "approximate" | "unknown";

export interface How {
  /** The API or metadata read. */
  source: string;
  /** The raw value observed. */
  observed: string;
  /** How the claim was derived from it. */
  reasoning: string;
  /** What can make it wrong. */
  limits: string;
}

/** `text` may contain *emphasis* markers. */
export interface Claim {
  id: string;
  text: string;
  confidence?: Confidence;
  how?: How;
}

const line = (id: string, text: string): Claim => ({ id, text });

export const list = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const spell = (n: number) => NUMBER_WORDS[n] ?? String(n);

// ---------------------------------------------------------------------------
// Operating system
// ---------------------------------------------------------------------------

export type OSName = "Windows" | "macOS" | "Linux" | "ChromeOS" | "Android" | "iOS" | "iPadOS";

export interface OSResult {
  name?: OSName;
  version?: string;
  confidence: Confidence;
  how: How;
}

export function detectOS(s: BrowserSignals): OSResult {
  const ua = s.ua;
  const ipadAsMac = /Macintosh/.test(ua) && s.maxTouchPoints > 1;

  if (s.uaData?.platform) {
    const p = s.uaData.platform.toLowerCase();
    const map: Record<string, OSName> = {
      windows: "Windows", macos: "macOS", linux: "Linux", "chrome os": "ChromeOS", chromeos: "ChromeOS", android: "Android", ios: "iOS",
    };
    const name = map[p];
    let version: string | undefined;
    if (name === "Windows" && s.uaData.platformVersion) {
      // Per Microsoft: platformVersion major >= 13 means Windows 11.
      const major = Number(s.uaData.platformVersion.split(".")[0]);
      version = major >= 13 ? "11" : major > 0 ? "10" : undefined;
    }
    if (name === "macOS" && s.uaData.platformVersion) version = s.uaData.platformVersion.split(".").slice(0, 2).join(".");
    if (name === "Android" && s.uaData.platformVersion) version = s.uaData.platformVersion.split(".")[0];
    if (name) {
      return {
        name,
        version,
        confidence: "certain",
        how: {
          source: "navigator.userAgentData.platform (User-Agent Client Hints)",
          observed: `platform: "${s.uaData.platform}"${s.uaData.platformVersion ? `, platformVersion: "${s.uaData.platformVersion}"` : ""}`,
          reasoning: "Chromium-based browsers report the operating system directly through User-Agent Client Hints, so this one is read rather than inferred.",
          limits: "Client Hints can be spoofed by extensions or developer tools, and some browsers reduce or freeze the version they report.",
        },
      };
    }
  }

  const rules: [RegExp, OSName][] = [
    [/iPhone|iPod/, "iOS"],
    [/iPad/, "iPadOS"],
    [/Android/, "Android"],
    [/CrOS/, "ChromeOS"],
    [/Windows NT/, "Windows"],
    [/Macintosh|Mac OS X/, "macOS"],
    [/Linux|X11/, "Linux"],
  ];
  const hit = ipadAsMac ? (["", "iPadOS"] as const) : rules.find(([re]) => re.test(ua));
  const name = hit?.[1] as OSName | undefined;

  return {
    name,
    confidence: name ? "likely" : "unknown",
    how: {
      source: "navigator.userAgent" + (ipadAsMac ? " + navigator.maxTouchPoints" : ""),
      observed: ipadAsMac ? `"Macintosh" in the User-Agent with ${s.maxTouchPoints} touch points` : truncate(ua, 140),
      reasoning: ipadAsMac
        ? "Since iPadOS 13, iPads send a desktop Mac User-Agent. No Mac has a touchscreen, so a \"Macintosh\" that reports multi-touch is almost certainly an iPad."
        : name
          ? `This browser doesn't support User-Agent Client Hints, so the operating system was read from the platform token in the User-Agent string.`
          : "The User-Agent string didn't contain a platform token we could recognise.",
      limits: "The User-Agent string is easy to change and some privacy modes deliberately make it generic.",
    },
  };
}

// ---------------------------------------------------------------------------
// CPU architecture
// ---------------------------------------------------------------------------

export interface ArchResult {
  family?: "x86-family" | "ARM-family";
  bitness?: string;
  confidence: Confidence;
  how: How;
}

export function detectArch(s: BrowserSignals, os: OSResult): ArchResult {
  const arch = s.uaData?.architecture?.toLowerCase();
  if (arch === "x86" || arch === "arm") {
    return {
      family: arch === "x86" ? "x86-family" : "ARM-family",
      bitness: s.uaData?.bitness,
      confidence: "certain",
      how: {
        source: "navigator.userAgentData.getHighEntropyValues(['architecture', 'bitness'])",
        observed: `architecture: "${s.uaData?.architecture}"${s.uaData?.bitness ? `, bitness: "${s.uaData.bitness}"` : ""}`,
        reasoning: "Chromium browsers hand over the CPU architecture as a high-entropy Client Hint. Any page can ask for it, and no prompt is shown.",
        limits: "It reports the architecture the browser was built for, so an x86 browser running under emulation on an ARM machine would say x86.",
      },
    };
  }

  const ua = s.ua;
  const platform = s.navPlatform ?? "";
  const x86 = /x86_64|x64|Win64|WOW64|amd64|i[3-6]86/i;
  const armRe = /aarch64|arm64|armv\d/i;
  const gpu = s.webgl.renderer ?? "";

  let family: ArchResult["family"];
  let reasoning = "";
  let observed = "";
  if (armRe.test(ua) || armRe.test(platform)) {
    family = "ARM-family";
    observed = `User-Agent / navigator.platform mentions "${(ua.match(armRe) ?? platform.match(armRe))?.[0]}"`;
    reasoning = "The browser names an ARM architecture in its User-Agent or platform string.";
  } else if (x86.test(ua) || x86.test(platform)) {
    family = "x86-family";
    observed = `User-Agent / navigator.platform mentions "${(ua.match(x86) ?? platform.match(x86))?.[0]}"`;
    reasoning = "The browser names an x86 architecture (x86_64, Win64 and similar) in its User-Agent or platform string.";
  } else if (os.name === "iOS" || os.name === "iPadOS") {
    family = "ARM-family";
    observed = `operating system: ${os.name}`;
    reasoning = "Every iPhone and iPad runs on Apple's ARM-based chips.";
  } else if (os.name === "macOS" && /apple (m\d|gpu)/i.test(gpu)) {
    family = "ARM-family";
    observed = `WebGL renderer: "${gpu}"`;
    reasoning = "Mac browsers always claim \"Intel\" in their User-Agent, but the graphics renderer names Apple's own GPU, which only ships in Apple Silicon (ARM) Macs.";
  }

  return {
    family,
    confidence: family ? "likely" : "unknown",
    how: {
      source: "navigator.userAgent, navigator.platform, WebGL renderer",
      observed: observed || `User-Agent: ${truncate(ua, 120)}`,
      reasoning: reasoning || "None of the available strings named a CPU architecture. Mac browsers, for example, report \"Intel\" even on Apple Silicon, so the User-Agent can't be trusted here.",
      limits: "User-Agent strings are frozen or reduced by modern browsers, and can be changed by extensions.",
    },
  };
}

// ---------------------------------------------------------------------------
// Browser
// ---------------------------------------------------------------------------

export interface BrowserResult {
  name?: string;
  version?: string;
  engine?: string;
  confidence: Confidence;
  how: How;
}

export function detectBrowser(s: BrowserSignals): BrowserResult {
  const ua = s.ua;
  const brands = s.uaData?.brands ?? [];
  const versionOf = (brand: string) =>
    s.uaData?.fullVersionList?.find((b) => b.brand === brand)?.version.split(".")[0];

  if (s.isBrave === true) {
    return {
      name: "Brave",
      version: versionOf("Brave") ?? versionOf("Chromium"),
      engine: "Chromium",
      confidence: "certain",
      how: {
        source: "navigator.brave.isBrave()",
        observed: "navigator.brave.isBrave() resolved to true",
        reasoning: "Brave hides its name from the User-Agent (it looks like Chrome), but it exposes its own navigator.brave interface. We checked for that interface instead of assuming every Chromium browser is Brave.",
        limits: "Another browser could imitate the interface, though none commonly does.",
      },
    };
  }

  const known: [string, string][] = [
    ["Microsoft Edge", "Edge"],
    ["Opera", "Opera"],
    ["Opera GX", "Opera GX"],
    ["Vivaldi", "Vivaldi"],
    ["Google Chrome", "Chrome"],
  ];
  for (const [brand, name] of known) {
    if (brands.includes(brand)) {
      return {
        name,
        version: versionOf(brand) ?? versionOf("Chromium"),
        engine: "Chromium",
        confidence: "certain",
        how: {
          source: "navigator.userAgentData.brands (User-Agent Client Hints)",
          observed: `brands: ${brands.map((b) => `"${b}"`).join(", ")}`,
          reasoning: `The browser lists itself as "${brand}" in its Client Hints brand list.`,
          limits: "Brand lists include deliberate decoy entries and can be overridden by extensions or developer tools.",
        },
      };
    }
  }

  const uaRules: [RegExp, string, string][] = [
    [/Edg(?:e|A|iOS)?\/(\d+)/, "Edge", "Chromium"],
    [/OPR\/(\d+)/, "Opera", "Chromium"],
    [/SamsungBrowser\/(\d+)/, "Samsung Internet", "Chromium"],
    [/Firefox\/(\d+)/, "Firefox", "Gecko"],
    [/FxiOS\/(\d+)/, "Firefox", "WebKit"],
    [/CriOS\/(\d+)/, "Chrome", "WebKit"],
    [/Chrome\/(\d+)/, "Chrome", "Chromium"],
    [/Version\/(\d+)[\d.]* .*Safari\//, "Safari", "WebKit"],
  ];
  for (const [re, name, engine] of uaRules) {
    const m = ua.match(re);
    if (!m) continue;
    // A Chromium UA with Client Hints but no recognised brand could be any
    // Chromium browser that doesn't name itself, so don't call it Chrome.
    const vague = name === "Chrome" && engine === "Chromium" && brands.length > 0;
    return {
      name: vague ? "a Chromium-based browser" : name,
      version: vague ? undefined : m[1],
      engine,
      confidence: vague ? "unknown" : "likely",
      how: {
        source: "navigator.userAgent" + (brands.length ? " + navigator.userAgentData.brands" : ""),
        observed: brands.length ? `brands: ${brands.map((b) => `"${b}"`).join(", ")}` : `User-Agent contains "${m[0]}"`,
        reasoning: vague
          ? "The browser identifies as Chromium but not as any specific product, so we can only say which engine it uses."
          : `The User-Agent string contains the "${m[0]}" token that ${name} sends.`,
        limits: "User-Agent strings are shared between browsers for compatibility and are trivially changed.",
      },
    };
  }

  return {
    confidence: "unknown",
    how: {
      source: "navigator.userAgent",
      observed: truncate(ua, 140),
      reasoning: "The User-Agent didn't match any browser we recognise.",
      limits: "Uncommon or privacy-hardened browsers often look generic on purpose.",
    },
  };
}

// ---------------------------------------------------------------------------
// Acts
// ---------------------------------------------------------------------------

function machineHeadline(s: BrowserSignals, os: OSResult, arch: ArchResult): string | null {
  const ua = s.ua;
  switch (os.name) {
    case "iOS":
      return /iPod/.test(ua) ? "An iPod touch. Respect." : "An iPhone.";
    case "iPadOS":
      return /iPad/.test(ua) ? "An iPad." : "An iPad dressed up as a Mac (the touchscreen gave it away).";
    case "Android":
      return s.uaData?.model ? `An Android phone, a ${s.uaData.model} to be exact.` : "An Android device.";
    case "ChromeOS":
      return "A Chromebook.";
    case "macOS":
      return arch.family === "ARM-family" ? "An Apple Silicon Mac." : "A Mac.";
    case "Windows":
      return os.version ? `A Windows ${os.version} PC.` : "A Windows PC.";
    case "Linux":
      return "A Linux box (of course it is).";
    default:
      return null;
  }
}

export function machineAct(s: BrowserSignals, os: OSResult, arch: ArchResult): Claim[] {
  const out: Claim[] = [];
  const headline = machineHeadline(s, os, arch);
  if (headline) {
    out.push({
      id: "machine.headline",
      text: `Nice machine, by the way. *${headline}*`,
      confidence: os.confidence,
      how: os.how,
    });
  }

  const bits: string[] = [];
  const observed: string[] = [];
  if (s.hardwareConcurrency) {
    bits.push(`*${cap(spell(s.hardwareConcurrency))}* logical CPU threads that it admits to`);
    observed.push(`navigator.hardwareConcurrency = ${s.hardwareConcurrency}`);
  }
  if (s.deviceMemory) {
    bits.push(`*${s.deviceMemory} GB* of memory it's willing to mention`);
    observed.push(`navigator.deviceMemory = ${s.deviceMemory}`);
  }
  const article = /^(8|11|18)/.test(String(s.screen.width)) ? "an" : "a";
  bits.push(`${article} *${s.screen.width}\u00a0×\u00a0${s.screen.height}* screen`);
  observed.push(`screen.width × screen.height = ${s.screen.width} × ${s.screen.height}`);

  out.push({
    id: "machine.specs",
    text: `${list(bits)}. A perfectly capable setup.`.replace(/^\*?([a-z])/, (m) => m.toUpperCase()),
    confidence: "certain",
    how: {
      source: "navigator.hardwareConcurrency, navigator.deviceMemory, screen.width / screen.height",
      observed: observed.join("; "),
      reasoning:
        "These are read straight from the browser. hardwareConcurrency is the number of logical processors (threads) the browser exposes, not physical cores. Screen size is in CSS pixels, which on a high-density display is smaller than the panel's physical resolution.",
      limits:
        "Browsers may cap or round these values on purpose: deviceMemory is rounded to a power of two and capped, and some privacy modes report a fixed thread count.",
    },
  });

  out.push({
    id: "machine.viewport",
    text: `Right now your window is *${s.viewport.width}\u00a0×\u00a0${s.viewport.height}*, drawn at *${s.pixelRatio}×* pixel density.`,
    confidence: "certain",
    how: {
      source: "window.innerWidth / innerHeight, window.devicePixelRatio",
      observed: `${s.viewport.width} × ${s.viewport.height} CSS px, devicePixelRatio = ${s.pixelRatio}`,
      reasoning: `Your viewport size and pixel ratio are exposed to every page. Multiplying out, the screen is roughly ${Math.round(s.screen.width * s.pixelRatio)} × ${Math.round(s.screen.height * s.pixelRatio)} device pixels.`,
      limits: "Browser zoom changes devicePixelRatio, so this reflects your current zoom as well as your display.",
    },
  });
  return out;
}

// Old and new IANA names for the same zone (browsers still report some old ones).
const ZONE_ALIASES: Record<string, string> = {
  "Asia/Calcutta": "Asia/Kolkata",
  "Asia/Saigon": "Asia/Ho_Chi_Minh",
  "Asia/Katmandu": "Asia/Kathmandu",
  "Asia/Rangoon": "Asia/Yangon",
  "Europe/Kiev": "Europe/Kyiv",
  "America/Buenos_Aires": "America/Argentina/Buenos_Aires",
  "Pacific/Truk": "Pacific/Chuuk",
};
const canonicalZone = (z: string) => ZONE_ALIASES[z] ?? z;

function utcOffset(zone: string): string | undefined {
  try {
    return new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "longOffset" })
      .formatToParts(new Date())
      .find((p) => p.type === "timeZoneName")?.value;
  } catch {
    return undefined;
  }
}

/** Same zone by name (aliases included), or at least the same clock time right now. */
function sameZone(a: string, b: string) {
  if (canonicalZone(a) === canonicalZone(b)) return true;
  const oa = utcOffset(a);
  return !!oa && oa === utcOffset(b);
}

export function networkClaims(ctx: NetworkContext, s: BrowserSignals): Claim[] {
  const out: Claim[] = [];
  const sourceLabel =
    ctx.source === "ipwho.is"
      ? "ipwho.is (third-party IP lookup from your browser)"
      : `${cap(ctx.source)} edge request headers`;
  const viaText = ctx.via.join(", ");

  if (ctx.isp) {
    out.push({
      id: "net.isp",
      text: `Your internet provider is *${ctx.isp}*.`,
      confidence: "likely",
      how: {
        source: sourceLabel,
        observed: `${ctx.asn ? `AS${ctx.asn} · ` : ""}${ctx.isp}`,
        reasoning: "Every IP address belongs to a block registered to a network operator, identified by an Autonomous System Number (ASN). Looking up who your address's block is registered to names your provider.",
        limits: "A VPN, proxy, corporate network or iCloud Private Relay shows their provider instead of yours.",
      },
    });
  }

  const place = [ctx.city, ctx.region].filter(Boolean).join(", ");
  if (place || ctx.country) {
    out.push({
      id: "net.location",
      text: place
        ? `You're in or near *${place}*${ctx.country ? `, ${ctx.country}` : ""}.`
        : `Your IP address resolves to *${ctx.country}*.`,
      confidence: "approximate",
      how: {
        source: sourceLabel,
        observed: `${viaText}: ${[ctx.city, ctx.region, ctx.countryCode].filter(Boolean).join(" / ")}`,
        reasoning: "Your IP address resolves to this region in a geolocation database. No GPS, no location permission. This is where the network you're on is registered as being.",
        limits: "Usually accurate to the city at best, and often only to the region. VPNs, mobile networks and corporate gateways can put you somewhere else entirely.",
      },
    });
  }

  if (ctx.timezone) {
    const agrees = !!s.timezone && sameZone(s.timezone, ctx.timezone);
    out.push({
      id: "net.timezone",
      text: agrees
        ? `Your network and your device clock agree: *${ctx.timezone}*.`
        : s.timezone
          ? `Your network says *${ctx.timezone}*, but your device clock says *${s.timezone}*. That happens with VPNs, travel, or networks registered somewhere else.`
          : `Your network is in the *${ctx.timezone}* timezone.`,
      confidence: "approximate",
      how: {
        source: `${sourceLabel} + Intl.DateTimeFormat().resolvedOptions().timeZone`,
        observed: `network: ${ctx.timezone}; device: ${s.timezone ?? "not exposed"}`,
        reasoning: "The network timezone comes from IP geolocation; the device timezone is your system clock setting, which every page can read. Comparing the two (by name, or by the current UTC offset when the names differ) is a common way to spot VPN use.",
        limits: "Neighbouring regions share timezones, and a mismatch has many innocent explanations.",
      },
    });
  }

  const effectiveType = s.connection?.effectiveType;
  if (s.connection && effectiveType) {
    const c = s.connection;
    out.push({
      id: "net.connection",
      text: `Your connection currently behaves like *${effectiveType.toUpperCase()}*${c.rtt != null ? `, with about *${c.rtt} ms* of round-trip delay` : ""}${c.saveData ? ", and you've asked sites to save data" : ""}.`,
      confidence: "approximate",
      how: {
        source: "navigator.connection (Network Information API)",
        observed: `effectiveType: "${c.effectiveType}", downlink: ${c.downlink ?? "?"} Mb/s, rtt: ${c.rtt ?? "?"} ms, saveData: ${c.saveData ?? false}`,
        reasoning: "Chromium browsers estimate your connection quality from recent traffic and share the bucketed result with every page.",
        limits: "The values are rounded on purpose and describe recent performance, not the type of network (4G here means \"fast\", not mobile data).",
      },
    });
  }
  return out;
}

export function usingAct(s: BrowserSignals, os: OSResult, arch: ArchResult, browser: BrowserResult): Claim[] {
  const out: Claim[] = [];
  if (os.name) {
    out.push({
      id: "using.os",
      text: `Your operating system is *${os.name}${os.version ? ` ${os.version}` : ""}*.`,
      confidence: os.confidence,
      how: os.how,
    });
  }
  out.push({
    id: "using.arch",
    text: arch.family
      ? `Your CPU is *${arch.family}*${arch.bitness ? `, ${arch.bitness}-bit` : ""}.`
      : "Your CPU architecture is *not something your browser gives away*. Good for it.",
    confidence: arch.confidence,
    how: arch.how,
  });
  if (browser.name) {
    const isBrave = browser.name === "Brave";
    out.push({
      id: "using.browser",
      text: isBrave
        ? `You're using *Brave*${browser.version ? ` ${browser.version}` : ""}. You didn't tell us, but the browser gives itself away.`
        : browser.confidence === "unknown"
          ? `You're using *${browser.name}*, but it isn't saying which one.`
          : `You're using *${browser.name}*${browser.version ? ` ${browser.version}` : ""}.`,
      confidence: browser.confidence,
      how: browser.how,
    });
  }
  return out;
}

function prettyRenderer(raw?: string): string | undefined {
  if (!raw) return undefined;
  let r = raw;
  const angle = r.match(/^ANGLE \((.*)\)$/);
  if (angle) {
    const parts = angle[1].split(", ");
    r = parts.length >= 2 ? parts[1] : parts[0];
  }
  r = r
    .replace(/\((R|TM)\)/gi, "")
    .replace(/\s*\(0x[0-9a-f]+\)/gi, "")
    .replace(/\s*Direct3D.*$/i, "")
    .replace(/\s*OpenGL.*$/i, "")
    .replace(/\s*\/.*$/, "")
    .replace(/\s+/g, " ")
    .trim();
  return r || undefined;
}

export function exposedAct(s: BrowserSignals): Claim[] {
  const out: Claim[] = [];

  const gpu = prettyRenderer(s.webgl.renderer);
  const software = /swiftshader|llvmpipe|softpipe|basic render|microsoft basic|virtualbox|vmware|parallels/i.test(s.webgl.renderer ?? "");
  if (gpu && software) {
    out.push({
      id: "exposed.gpu",
      text: "Your graphics are being drawn *in software*, not by a real GPU. That usually means a virtual machine, a headless or automated browser, or hardware acceleration switched off.",
      confidence: "likely",
      how: {
        source: "WebGL getParameter(UNMASKED_RENDERER_WEBGL)",
        observed: s.webgl.renderer ?? "",
        reasoning: "The renderer names a software rasteriser (such as SwiftShader or llvmpipe) or a virtual GPU, which real desktop and mobile graphics hardware never report.",
        limits: "Software rendering also happens on real machines when the GPU driver is blocklisted or acceleration is disabled in settings.",
      },
    });
  } else if (gpu && !/^(webkit webgl|mozilla|generic renderer)$/i.test(gpu)) {
    out.push({
      id: "exposed.gpu",
      text: `Your graphics hardware introduces itself as *${gpu}*.`,
      confidence: "certain",
      how: {
        source: "WebGL getParameter(UNMASKED_RENDERER_WEBGL)",
        observed: s.webgl.renderer ?? "",
        reasoning: "Drawing a single WebGL context lets a page ask which renderer is behind it. Many browsers return the actual GPU and driver name.",
        limits: "Safari and Firefox increasingly return a generic or rounded name; virtual machines show a software renderer.",
      },
    });
  }

  const touch = s.maxTouchPoints > 0;
  const input =
    s.pointer === "fine"
      ? touch
        ? `a *precise pointer* and a *touchscreen* (${s.maxTouchPoints} touch points)`
        : "a *mouse or trackpad*, no touchscreen"
      : s.pointer === "coarse"
        ? `a *touchscreen*${touch ? ` that tracks ${s.maxTouchPoints} fingers at once` : ""}`
        : "no pointing device the browser will admit to";
  out.push({
    id: "exposed.input",
    text: `You're using ${input}.`,
    confidence: "certain",
    how: {
      source: "matchMedia('(pointer: …)'), matchMedia('(hover: hover)'), navigator.maxTouchPoints",
      observed: `pointer: ${s.pointer}, hover: ${s.canHover}, maxTouchPoints: ${s.maxTouchPoints}`,
      reasoning: "CSS media queries describe your primary input device so sites can size buttons, and scripts can read the same answers.",
      limits: "Convertible laptops and tablets with keyboards can report either mode.",
    },
  });

  out.push({
    id: "exposed.prefs",
    text: `You prefer *${s.colorScheme} mode*${s.reducedMotion ? ", and you've asked for *reduced motion*" : ", and you haven't asked for reduced motion"}.`,
    confidence: "certain",
    how: {
      source: "matchMedia('(prefers-color-scheme: dark)'), matchMedia('(prefers-reduced-motion: reduce)')",
      observed: `prefers-color-scheme: ${s.colorScheme}; prefers-reduced-motion: ${s.reducedMotion ? "reduce" : "no-preference"}`,
      reasoning: "Accessibility and appearance preferences are exposed to every page so it can adapt. Each one is also a bit of fingerprint.",
      limits: "Some browsers follow the system setting, others their own theme.",
    },
  });

  if (s.languages.length) {
    const names = s.languages.map((l) => {
      try {
        return new Intl.DisplayNames(["en"], { type: "language" }).of(l) ?? l;
      } catch {
        return l;
      }
    });
    out.push({
      id: "exposed.language",
      text: `Your browser asks for pages in *${list([...new Set(names)].slice(0, 3))}*${s.timezone ? `, and your clock is set to *${s.timezone}*` : ""}.`,
      confidence: "certain",
      how: {
        source: "navigator.languages, Intl.DateTimeFormat().resolvedOptions()",
        observed: `languages: ${JSON.stringify(s.languages)}; timeZone: ${s.timezone ?? "?"}; locale: ${s.locale ?? "?"}`,
        reasoning: "Your preferred languages are sent with every request and readable by scripts; the timezone comes from your system clock.",
        limits: "These reflect settings, not where you are or what you can read.",
      },
    });
  }

  return out;
}

const REFERRERS: [RegExp, string][] = [
  [/(^|\.)github\.com$/, "You arrived from *GitHub*."],
  [/(^|\.)linkedin\.com$|^lnkd\.in$/, "You arrived from *LinkedIn*."],
  [/(^|\.)(twitter|x)\.com$|^t\.co$/, "You arrived from *X*."],
  [/(^|\.)google\./, "You arrived from a *Google* search."],
  [/(^|\.)(bing|duckduckgo)\.com$|search\.brave\.com$/, "You arrived from a *search engine*."],
  [/(^|\.)reddit\.com$/, "You arrived from *Reddit*."],
  [/news\.ycombinator\.com$/, "You arrived from *Hacker News*."],
];

export function referrerClaim(s: BrowserSignals): Claim {
  const host = s.referrerHost;
  const known = host ? REFERRERS.find(([re]) => re.test(host))?.[1] : undefined;
  return {
    id: "session.referrer",
    text: host ? known ?? `You arrived from *${host.replace(/^www\./, "")}*.` : "Your browser didn't send a referrer for this visit.",
    confidence: host ? "certain" : "unknown",
    how: {
      source: "document.referrer",
      observed: host ? `hostname: ${host}` : "empty",
      reasoning: host
        ? "When you follow a link, your browser usually tells the destination which site you came from. Only the hostname is used here, and it isn't stored."
        : "No referrer doesn't mean you typed the address: browsers, apps, privacy settings and the linking site can all strip it.",
      limits: "Referrers are routinely trimmed to the bare origin or removed entirely.",
    },
  };
}

export function closingLines(): Claim[] {
  return [
    line("close.1", "None of that needed a cookie. None of it needed your permission."),
    line("close.2", "And the next site you visit can read every bit of it too, *without telling you*."),
  ];
}

function truncate(s: string, n: number) {
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
}
