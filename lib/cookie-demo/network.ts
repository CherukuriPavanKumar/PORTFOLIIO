/**
 * Network context: approximate location and provider for the current request.
 *
 * Two sources, never mixed silently:
 *  - "edge": headers the hosting platform attaches to the request (Vercel,
 *    Cloudflare, Netlify), echoed back by /api/edge-context. No IP is returned.
 *  - "ipwho.is": a third-party lookup made directly from the visitor's
 *    browser, only for what the edge didn't provide. The note under the
 *    section discloses it.
 */

export type NetworkSource = "vercel" | "cloudflare" | "netlify" | "ipwho.is";

export interface NetworkContext {
  source: NetworkSource;
  /** Header names / endpoint the values came from, for the "how?" drawer. */
  via: string[];
  city?: string;
  region?: string;
  countryCode?: string;
  country?: string;
  timezone?: string;
  asn?: number;
  isp?: string;
}

export function countryName(code?: string): string | undefined {
  if (!code || code.length !== 2) return undefined;
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code.toUpperCase());
  } catch {
    return code.toUpperCase();
  }
}

/** Ask our own route which location headers the host attached, if any. */
export async function fetchEdgeContext(): Promise<NetworkContext | null> {
  try {
    const res = await fetch("/api/edge-context", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { context: NetworkContext | null };
    if (!data.context) return null;
    return { ...data.context, country: countryName(data.context.countryCode) ?? data.context.country };
  } catch {
    return null;
  }
}

export const LOOKUP_ENDPOINT = "https://ipwho.is/";

/**
 * Third-party lookup. The `fields` filter means ipwho.is doesn't even echo the
 * IP back to us; it still sees it, which the note under the section says.
 */
export async function lookupViaThirdParty(): Promise<NetworkContext | null> {
  try {
    const url = `${LOOKUP_ENDPOINT}?fields=success,city,region,country,country_code,timezone,connection`;
    const res = await fetch(url, { cache: "no-store", credentials: "omit", referrerPolicy: "no-referrer" });
    if (!res.ok) return null;
    const d = (await res.json()) as {
      success?: boolean;
      city?: string;
      region?: string;
      country?: string;
      country_code?: string;
      timezone?: { id?: string };
      connection?: { asn?: number; isp?: string; org?: string };
    };
    if (!d.success) return null;
    return {
      source: "ipwho.is",
      via: [url],
      city: d.city || undefined,
      region: d.region || undefined,
      countryCode: d.country_code || undefined,
      country: d.country || countryName(d.country_code),
      timezone: d.timezone?.id || undefined,
      asn: typeof d.connection?.asn === "number" ? d.connection.asn : undefined,
      isp: d.connection?.isp || d.connection?.org || undefined,
    };
  } catch {
    return null;
  }
}
