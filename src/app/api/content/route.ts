import { isAdmin, readContent, supabase } from "@/lib/supabase";
export const dynamic = "force-dynamic";

export async function GET() {
  try { return Response.json(await readContent()); }
  catch (error) { console.error(error); return Response.json({}, { status: 503 }); }
}

export async function PUT(request: Request) {
  if (!isAdmin(request)) return Response.json({}, { status: 401 });
  const body = await request.json().catch(() => null);
  if (!["projects", "packages", "maintenance", "contact"].includes(body?.key) || !body.value) return Response.json({}, { status: 400 });
  const res = await supabase("/rest/v1/site_content", {
    method: "POST",
    headers: { "Content-Type": "application/json", Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({ key: body.key, value: body.value }),
  });
  if (!res.ok) console.error(await res.text());
  return Response.json({}, { status: res.ok ? 200 : 502 });
}
