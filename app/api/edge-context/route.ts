import { headers } from "next/headers";

/**
 * Echoes the approximate-location metadata a hosting edge attaches to the
 * request, for the "I didn't set a cookie" demonstration on the homepage.
 *
 * - Reads only geo headers set by the platform; never the client IP.
 * - Returns nothing it can't find: on a host (or localhost) without these
 *   headers the response is `{ context: null }` and the page says so.
 * - Stateless: nothing is logged, stored or forwarded by this handler. The
 *   hosting platform's own request logs are outside this code's control.
 */

type Context = {
  source: "vercel" | "cloudflare" | "netlify";
  via: string[];
  city?: string;
  region?: string;
  countryCode?: string;
  timezone?: string;
};

const clean = (v: string | null) => {
  if (!v) return undefined;
  try {
    return decodeURIComponent(v).trim() || undefined;
  } catch {
    return v.trim() || undefined;
  }
};

// Cloudflare uses XX for unknown and T1 for Tor exit nodes.
const validCountry = (v?: string) => (v && /^[A-Z]{2}$/i.test(v) && !/^(XX|T1)$/i.test(v) ? v.toUpperCase() : undefined);

function fromVercel(h: Headers): Context | null {
  const country = validCountry(clean(h.get("x-vercel-ip-country")));
  if (!country) return null;
  return {
    source: "vercel",
    via: ["x-vercel-ip-city", "x-vercel-ip-country-region", "x-vercel-ip-country", "x-vercel-ip-timezone"],
    city: clean(h.get("x-vercel-ip-city")),
    region: clean(h.get("x-vercel-ip-country-region")),
    countryCode: country,
    timezone: clean(h.get("x-vercel-ip-timezone")),
  };
}

function fromCloudflare(h: Headers): Context | null {
  const country = validCountry(clean(h.get("cf-ipcountry")));
  if (!country) return null;
  // City, region and timezone only arrive with Cloudflare's
  // "Add visitor location headers" managed transform enabled.
  return {
    source: "cloudflare",
    via: ["cf-ipcountry", "cf-ipcity", "cf-region", "cf-timezone"],
    city: clean(h.get("cf-ipcity")),
    region: clean(h.get("cf-region")),
    countryCode: country,
    timezone: clean(h.get("cf-timezone")),
  };
}

function fromNetlify(h: Headers): Context | null {
  const raw = h.get("x-nf-geo");
  if (!raw) return null;
  try {
    const geo = JSON.parse(Buffer.from(raw, "base64").toString("utf8")) as {
      city?: string;
      country?: { code?: string };
      subdivision?: { name?: string; code?: string };
      timezone?: string;
    };
    const country = validCountry(geo.country?.code);
    if (!country) return null;
    return {
      source: "netlify",
      via: ["x-nf-geo"],
      city: geo.city || undefined,
      region: geo.subdivision?.name || geo.subdivision?.code || undefined,
      countryCode: country,
      timezone: geo.timezone || undefined,
    };
  } catch {
    return null;
  }
}

export async function GET() {
  const h = await headers();
  const context = fromVercel(h) ?? fromCloudflare(h) ?? fromNetlify(h);
  return Response.json(
    { context },
    { headers: { "cache-control": "no-store, private" } },
  );
}
