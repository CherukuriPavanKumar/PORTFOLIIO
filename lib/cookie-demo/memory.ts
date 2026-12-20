/**
 * The return-visit demonstration (the "evercookie" pattern).
 *
 * When the visitor presses Start, ONE random, meaningless identifier
 * plus a visit counter is written to five browser storage mechanisms. On a later
 * run, copies that went missing are restored from any survivor, which is how a
 * site can recognise a browser that cleared some of its storage.
 *
 * Guarantees:
 *  - Reading never creates a database or cache: IndexedDB opens are aborted
 *    on upgrade (meaning "didn't exist"), and Cache Storage is checked with
 *    `caches.has` before opening.
 *  - Nothing is written until the visitor starts the section, which calls
 *    `recall()` and, for a first visit, `enable()`.
 *  - Visitors can remove it by clearing this site's data in their browser.
 *  - The identifier is random bytes. It is never derived from, or combined with,
 *    the fingerprint, IP, location or browser identity, and never leaves the browser.
 */

const KEY = "pk-cookie-demo";
const DB_NAME = "pk-cookie-demo";
const STORE = "kv";
const CACHE_NAME = "pk-cookie-demo-v1";
const CACHE_URL = "/__pk-cookie-demo";
const NAME_PREFIX = "pk-cookie-demo::";

export type BackendName = "localStorage" | "sessionStorage" | "IndexedDB" | "Cache Storage" | "window.name";
export const BACKEND_NAMES: BackendName[] = ["localStorage", "sessionStorage", "IndexedDB", "Cache Storage", "window.name"];

interface Stored {
  id: string;
  first: number;
  count: number;
}

interface Backend {
  name: BackendName;
  get(): Promise<string | null>;
  set(v: string): Promise<void>;
}

const localBackend: Backend = {
  name: "localStorage",
  async get() { try { return localStorage.getItem(KEY); } catch { return null; } },
  async set(v) { try { localStorage.setItem(KEY, v); } catch { /* blocked */ } },
};

const sessionBackend: Backend = {
  name: "sessionStorage",
  async get() { try { return sessionStorage.getItem(KEY); } catch { return null; } },
  async set(v) { try { sessionStorage.setItem(KEY, v); } catch { /* blocked */ } },
};

/** Open the demo database. With `create: false` a missing DB is NOT created. */
function openDb(create: boolean): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    let req: IDBOpenDBRequest;
    try {
      req = indexedDB.open(DB_NAME, 1);
    } catch {
      resolve(null);
      return;
    }
    req.onupgradeneeded = () => {
      if (!create) {
        req.transaction?.abort(); // abort = the database is never created
        return;
      }
      req.result.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => resolve(null);
    req.onblocked = () => resolve(null);
  });
}

const idbBackend: Backend = {
  name: "IndexedDB",
  async get() {
    const db = await openDb(false);
    if (!db) return null;
    try {
      return await new Promise<string | null>((resolve) => {
        const r = db.transaction(STORE, "readonly").objectStore(STORE).get(KEY);
        r.onsuccess = () => resolve(typeof r.result === "string" ? r.result : null);
        r.onerror = () => resolve(null);
      });
    } catch {
      return null;
    } finally {
      db.close();
    }
  },
  async set(v) {
    const db = await openDb(true);
    if (!db) return;
    try {
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).put(v, KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
        tx.onabort = () => resolve();
      });
    } catch {
      /* blocked */
    } finally {
      db.close();
    }
  },
};

const cacheBackend: Backend = {
  name: "Cache Storage",
  async get() {
    try {
      if (!(await caches.has(CACHE_NAME))) return null;
      const res = await (await caches.open(CACHE_NAME)).match(CACHE_URL);
      return res ? await res.text() : null;
    } catch {
      return null;
    }
  },
  async set(v) {
    try {
      await (await caches.open(CACHE_NAME)).put(CACHE_URL, new Response(v));
    } catch {
      /* unavailable (insecure context, blocked) */
    }
  },
};

const windowNameBackend: Backend = {
  name: "window.name",
  async get() {
    try {
      return window.name.startsWith(NAME_PREFIX) ? window.name.slice(NAME_PREFIX.length) : null;
    } catch {
      return null;
    }
  },
  async set(v) {
    try {
      // Never overwrite a window.name something else put there.
      if (window.name === "" || window.name.startsWith(NAME_PREFIX)) window.name = NAME_PREFIX + v;
    } catch { /* ignore */ }
  },
};

const BACKENDS: Backend[] = [localBackend, sessionBackend, idbBackend, cacheBackend, windowNameBackend];

function parse(raw: string | null): Stored | null {
  if (!raw) return null;
  try {
    const p = JSON.parse(raw) as Stored;
    return p && typeof p.id === "string" && typeof p.count === "number" ? p : null;
  } catch {
    return null;
  }
}

function newId(): string {
  const b = new Uint8Array(12);
  crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

async function readAll() {
  return Promise.all(BACKENDS.map(async (b) => ({ name: b.name, rec: parse(await b.get()) })));
}

/** Which backends hold a copy right now (read-only, used for verification). */
async function holders(id?: string): Promise<BackendName[]> {
  const all = await readAll();
  return all.filter((f) => f.rec && (!id || f.rec.id === id)).map((f) => f.name);
}

export interface MemoryReport {
  count: number;
  /** Backends that held a matching copy before this run wrote anything. */
  hadCopy: BackendName[];
  /** Backends without a matching copy when this run started. */
  missing: BackendName[];
  /** Backends that hold a copy after this run's write. */
  stored: BackendName[];
  /** Missing backends this run wrote a copy back into. */
  restored: BackendName[];
  /** Backends a copy couldn't be written to (blocked, unsupported, insecure). */
  unavailable: BackendName[];
}

async function writeEverywhere(rec: Stored) {
  const payload = JSON.stringify(rec);
  await Promise.all(BACKENDS.map((b) => b.set(payload)));
}

/** First visit: create the identifier and write it everywhere. */
export async function enable(): Promise<MemoryReport> {
  const rec: Stored = { id: newId(), first: Date.now(), count: 1 };
  await writeEverywhere(rec);
  const stored = await holders(rec.id);
  return {
    count: 1,
    hadCopy: [],
    missing: [],
    stored,
    restored: [],
    unavailable: BACKEND_NAMES.filter((n) => !stored.includes(n)),
  };
}

/**
 * A returning browser: recover the identifier from any surviving copy, count
 * the visit and restore missing copies. Returns null (writing nothing) if no
 * copy exists.
 */
export async function recall(): Promise<MemoryReport | null> {
  const before = await readAll();
  const source = before.find((f) => f.rec)?.rec;
  if (!source) return null;

  const hadCopy = before.filter((f) => f.rec?.id === source.id).map((f) => f.name);
  const missing = BACKEND_NAMES.filter((n) => !hadCopy.includes(n));
  const highest = Math.max(...before.filter((f) => f.rec?.id === source.id).map((f) => f.rec!.count));
  const rec: Stored = { id: source.id, first: source.first, count: highest + 1 };

  await writeEverywhere(rec);
  const stored = await holders(rec.id);
  return {
    count: rec.count,
    hadCopy,
    missing,
    stored,
    restored: missing.filter((n) => stored.includes(n)),
    unavailable: BACKEND_NAMES.filter((n) => !stored.includes(n)),
  };
}
