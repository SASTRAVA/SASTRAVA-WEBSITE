import { createHash, randomUUID } from "node:crypto";
import { Pool } from "pg";
import type { NextRequest } from "next/server";
import { contactSchema } from "@/lib/validation";
import { enquiryWithAttribution } from "@/lib/campaign-attribution";

let pool: Pool | undefined;
const windows = new Map<string, number[]>();

export async function POST(request: NextRequest) {
  if (process.env.DATABASE_URL) {
    const { POST: prismaPost } = await import("@/lib/prisma-contact-handler");
    return prismaPost(request);
  }
  if (!process.env.POSTGRES_URL || !process.env.POSTGRES_CA_CERT) {
    return Response.json({ error: "Enquiries are temporarily unavailable. Please email neeraj@sastrava.com." }, { status: 503 });
  }
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return Response.json({ error: "A same-origin request is required." }, { status: 403 });
  }
  if (Number(request.headers.get("content-length") || 0) > 20000) {
    return Response.json({ error: "Request is too large." }, { status: 413 });
  }
  let body: unknown;
  try { body = await request.json(); } catch { return Response.json({ error: "Invalid request." }, { status: 400 }); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "Please check your enquiry details and consent." }, { status: 400 });
  const key = createHash("sha256").update(request.headers.get("x-real-ip") || parsed.data.email).digest("hex");
  const now = Date.now();
  const recent = (windows.get(key) || []).filter((time) => now - time < 600000);
  if (recent.length >= 8) return Response.json({ error: "Please try again later." }, { status: 429 });
  recent.push(now);
  windows.set(key, recent);
  if (windows.size > 5000) {
    for (const [entry, times] of windows) if (times.every((time) => now - time >= 600000)) windows.delete(entry);
  }
  try {
    if (!pool) {
      const url = new URL(process.env.POSTGRES_URL);
      url.searchParams.delete("sslmode");
      pool = new Pool({ connectionString: url.toString(), max: 1, ssl: { ca: process.env.POSTGRES_CA_CERT, rejectUnauthorized: true } });
    }
    const input = parsed.data;
    const [firstName, ...rest] = input.name.split(/\s+/);
    const id = randomUUID();
    await pool.query(
      `INSERT INTO public.contact_leads (id, first_name, last_name, email, phone, company, message, source_page, privacy_consent_at, submitted_at)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,now(),now())`,
      [id, firstName, rest.join(" ") || "", input.email.toLowerCase(), input.phone || null, input.organization || null, enquiryWithAttribution(input.description, input.attribution), input.serviceOfInterest || "/contact"],
    );
    return Response.json({ ok: true, enquiryId: id, message: "Your enquiry has been received." }, { status: 201 });
  } catch {
    console.error("Legacy contact storage unavailable.");
    return Response.json({ error: "We could not save your enquiry. Please email neeraj@sastrava.com." }, { status: 503 });
  }
}
