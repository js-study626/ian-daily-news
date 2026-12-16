import { NextResponse } from "next/server";

export const maxDuration = 60;

/**
 * Vercel Cron Endpoint: 매일 21:00 KST (12:00 UTC) 자동 호출
 * 실제 운영 시 Supabase / Vercel KV / Vercel Blob 저장소를 연결해 생성된 호를 영구 저장하세요.
 */
export async function GET(req: Request) {
  const authHeader = req.headers.get("authorization");
  const secret = process.env.CRON_SECRET;
  if (secret && authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const origin = new URL(req.url).origin;
  const tomorrowKst = new Date(Date.now() + 9 * 3600 * 1000 + 24 * 3600 * 1000)
    .toISOString()
    .slice(0, 10);

  const res = await fetch(`${origin}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ date: tomorrowKst }),
  });

  const data = await res.json();
  return NextResponse.json({
    ok: res.ok,
    scheduledDate: tomorrowKst,
    headline: data?.issue?.headline ?? null,
    error: data?.error ?? null,
  });
}
