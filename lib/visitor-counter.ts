// Persistent unique-visitor counter backed by Upstash Redis (REST API, no SDK).
// Env vars: UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
// (Vercel's Upstash integration names them KV_REST_API_URL / KV_REST_API_TOKEN;
// both spellings are accepted.)

const COUNTER_KEY = "portfolio:visitors";

function getConfig() {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function redis(command: string[]): Promise<unknown> {
  const config = getConfig();
  if (!config) throw new Error("Visitor counter: Upstash env vars not set");

  const res = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Visitor counter: Upstash ${res.status}`);

  const data = (await res.json()) as { result?: unknown; error?: string };
  if (data.error) throw new Error(`Visitor counter: ${data.error}`);
  return data.result;
}

export function isCounterConfigured() {
  return getConfig() !== null;
}

export async function incrementVisitors(): Promise<number> {
  return Number(await redis(["INCR", COUNTER_KEY]));
}

export async function getVisitors(): Promise<number> {
  return Number((await redis(["GET", COUNTER_KEY])) ?? 0);
}
