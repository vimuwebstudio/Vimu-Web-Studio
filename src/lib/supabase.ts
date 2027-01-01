// Server only: the secret key must never reach the browser.
export function supabase(path: string, init: RequestInit = {}) {
  const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Supabase is not configured");
  return fetch(url + path, { ...init, cache: "no-store", headers: { apikey: key, ...init.headers } });
}

export async function readContent(): Promise<Record<string, unknown>> {
  const res = await supabase("/rest/v1/site_content?select=key,value");
  if (!res.ok) throw new Error(`Supabase read failed: ${res.status} ${await res.text()}`);
  const rows: { key: string; value: unknown }[] = await res.json();
  return Object.fromEntries(rows.map(r => [r.key, r.value]));
}

export function isAdmin(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  return !!expected && request.headers.get("x-admin-password") === encodeURIComponent(expected);
}
