import { NextRequest, NextResponse } from "next/server";
import { eventSchema } from "@/lib/validation";
import { countEvent } from "@/lib/store";

/** Contador agregado sin cookies: no lee ni guarda IP, user-agent ni identificadores. */
export async function POST(request: NextRequest) {
  const parsed = eventSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    await countEvent(parsed.data.metric, parsed.data.group, parsed.data.page);
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  return NextResponse.json({ ok: true }, { status: 202 });
}
