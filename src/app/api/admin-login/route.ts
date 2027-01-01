export async function POST(request: Request) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return Response.json({ ok: false }, { status: 500 });
  const body = await request.json().catch(() => null);
  const ok = body?.password === expected;
  return Response.json({ ok }, { status: ok ? 200 : 401 });
}
