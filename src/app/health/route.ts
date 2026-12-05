import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UPSTREAM = (process.env.API_URL || "http://127.0.0.1:8080").replace(/\/$/, "");

export async function GET() {
  const res = await fetch(`${UPSTREAM}/health`, {
    headers: {
      "User-Agent": "sop-rf-vercel-proxy/1.0",
      "X-Pinggy-No-Screen": "1",
    },
    cache: "no-store",
  });
  const body = await res.arrayBuffer();
  const out = new NextResponse(body, { status: res.status });
  const ct = res.headers.get("content-type");
  if (ct) out.headers.set("content-type", ct);
  return out;
}