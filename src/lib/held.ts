import { CABS } from "@/lib/fleet";

export type Held = Record<string, number>;

export function decodeHeld(raw: string | undefined): Held {
  const out: Held = {};
  if (!raw) return out;
  for (const part of raw.split(",")) {
    const [id, n] = part.split(":");
    const qty = Number(n);
    if (id && Number.isFinite(qty) && qty > 0) out[id] = Math.floor(qty);
  }
  return out;
}

export function encodeHeld(held: Held): string {
  return Object.entries(held)
    .filter(([, n]) => n > 0)
    .map(([id, n]) => `${id}:${n}`)
    .join(",");
}

export function withHeld(path: string, held: string, qty?: number): string {
  const params = new URLSearchParams();
  if (held) params.set("held", held);
  if (qty && qty > 0) params.set("qty", String(Math.floor(qty)));
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}

export function addPurchase(held: string, id: string, qty: number, cap: number): string {
  const map = decodeHeld(held);
  const next = Math.min(cap, (map[id] ?? 0) + Math.max(1, Math.floor(qty)));
  if (next < 1) return encodeHeld(map);
  map[id] = next;
  return encodeHeld(map);
}

export function readHeldSearch(search: Record<string, unknown>) {
  const qty = Number(search.qty);
  return {
    held: typeof search.held === "string" ? search.held : "",
    qty: Number.isFinite(qty) && qty > 0 ? Math.floor(qty) : 10,
  };
}

export function holdingTotals(held: Held) {
  let count = 0;
  let monthly = 0;
  let projected = 0;
  let invested = 0;
  let vehicles = 0;
  for (const cab of CABS) {
    const owned = Math.min(cab.shares, held[cab.id] ?? 0);
    if (!owned) continue;
    vehicles += 1;
    count += owned;
    const share = (owned / cab.shares) * cab.pool;
    if (cab.status === "Funding") projected += share;
    else monthly += share;
    invested += owned * cab.price;
  }
  return { count, monthly, projected, invested, vehicles };
}
