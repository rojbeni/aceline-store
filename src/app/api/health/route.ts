import { NextResponse } from "next/server"

// Liveness probe for Uptime Kuma / Docker: only proves the Next.js server is
// up and responding. Deliberately calls nothing else (no Medusa backend).
export const dynamic = "force-dynamic"

export function GET() {
  return NextResponse.json(
    { status: "ok" },
    { headers: { "Cache-Control": "no-store" } }
  )
}
