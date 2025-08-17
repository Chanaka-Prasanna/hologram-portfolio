import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Basic honeypot check
    if (body.website) return NextResponse.json({ ok: false }, { status: 400 });
    // This is a stub. Integrate email service or DB here.
    console.log("Contact message", body);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
