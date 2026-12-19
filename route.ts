import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

// Vapi appelle cette adresse à la fin de chaque appel
export async function POST(req: Request) {
  if (process.env.VAPI_WEBHOOK_SECRET &&
      req.headers.get("x-vapi-secret") !== process.env.VAPI_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { message } = await req.json();
  if (message?.type !== "end-of-call-report") return NextResponse.json({ ok: true });

  const assistantId = message.call?.assistantId ?? message.assistant?.id;
  const db = supabaseAdmin();
  const { data: biz } = await db.from("businesses").select("id").eq("vapi_assistant_id", assistantId).maybeSingle();
  if (!biz) return NextResponse.json({ ok: true });

  await db.from("calls").insert({
    business_id: biz.id,
    caller: message.call?.customer?.number ?? null,
    summary: message.analysis?.summary ?? message.summary ?? null,
    transcript: message.artifact?.transcript ?? message.transcript ?? null,
    duration_seconds: message.durationSeconds ?? null,
    ended_reason: message.endedReason ?? null,
    recording_url: message.artifact?.recordingUrl ?? message.recordingUrl ?? null
  });

  return NextResponse.json({ ok: true });
}
