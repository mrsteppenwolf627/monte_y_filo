import { NextRequest, NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";
import { saveLead } from "@/lib/store";

export async function POST(request: NextRequest) {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    await saveLead(parsed.data.email, parsed.data.locale, parsed.data.source);
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
