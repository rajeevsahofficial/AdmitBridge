import { NextResponse } from "next/server";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots move on.
  if (clean(body.website, 100)) return NextResponse.json({ ok: true });

  const lead = {
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    email: clean(body.email, 120),
    level: clean(body.level, 20),
    message: clean(body.message, 1000),
    receivedAt: new Date().toISOString(),
  };

  if (lead.name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!/^[0-9+\s-]{10,15}$/.test(lead.phone)) return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
  if (lead.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(lead.email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (!["UG", "PG", "Not sure"].includes(lead.level)) return NextResponse.json({ error: "Please select UG or PG." }, { status: 400 });

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const r = await fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
      if (!r.ok) throw new Error(`Webhook ${r.status}`);
    } catch (err) {
      console.error("Contact webhook failed", err);
      return NextResponse.json({ error: "We could not send your enquiry. Please call or WhatsApp us." }, { status: 502 });
    }
  } else {
    console.log("New enquiry (set CONTACT_WEBHOOK_URL to forward these):", lead);
  }
  return NextResponse.json({ ok: true });
}
