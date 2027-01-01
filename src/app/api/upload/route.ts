import { isAdmin, supabase } from "@/lib/supabase";

const types: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export async function POST(request: Request) {
  if (!isAdmin(request)) return Response.json({}, { status: 401 });
  const file = (await request.formData()).get("file");
  if (!(file instanceof File) || !types[file.type] || file.size > 4 * 1024 * 1024) return Response.json({}, { status: 400 });
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${types[file.type]}`;
  const res = await supabase(`/storage/v1/object/project-images/${name}`, { method: "POST", headers: { "Content-Type": file.type }, body: await file.arrayBuffer() });
  if (!res.ok) { console.error(await res.text()); return Response.json({}, { status: 502 }); }
  return Response.json({ url: `${process.env.SUPABASE_URL}/storage/v1/object/public/project-images/${name}` });
}
