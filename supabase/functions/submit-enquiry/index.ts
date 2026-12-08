import { createClient } from "npm:@supabase/supabase-js@2";
import { z } from "npm:zod@3.25.76";

const cors = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type" };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
const services = ["IMI Technologies", "IMI Media", "IMI Design", "Partnerships", "General Enquiry", "Other"] as const;
const schema = z.object({
  fullName: z.string().trim().min(2).max(100), email: z.string().trim().email().max(255),
  organisation: z.string().trim().max(150).optional().or(z.literal("")), phone: z.string().trim().max(40).optional().or(z.literal("")),
  service: z.enum(services), subject: z.string().trim().min(3).max(150), message: z.string().trim().min(20).max(3000),
  consent: z.literal(true), website: z.string().max(0).optional().or(z.literal("")), idempotencyKey: z.string().uuid(),
});
async function ipHash(req: Request, salt: string) {
  const ip = req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${salt}:${ip}`));
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const parsed = schema.safeParse(await req.json());
    if (!parsed.success) return json({ error: "Please check the enquiry fields", issues: parsed.error.issues }, 400);
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const input = parsed.data;
    const { data: existing } = await admin.from("contact_enquiries").select("id").eq("idempotency_key", input.idempotencyKey).maybeSingle();
    if (existing) return json({ stored: true, duplicate: true, emailSent: false, id: existing.id });
    const hash = await ipHash(req, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const since = new Date(Date.now() - 10 * 60 * 1000).toISOString();
    const { count } = await admin.from("contact_submission_attempts").select("id", { count: "exact", head: true }).eq("ip_hash", hash).gte("created_at", since);
    if ((count ?? 0) >= 5) return json({ error: "Too many submissions. Please wait ten minutes and try again." }, 429);
    await admin.from("contact_submission_attempts").insert({ ip_hash: hash });
    const { data, error } = await admin.from("contact_enquiries").insert({
      full_name: input.fullName, email: input.email, organisation: input.organisation || null, phone: input.phone || null,
      service: input.service, subject: input.subject, message: input.message, consent: true,
      idempotency_key: input.idempotencyKey, delivery_status: "not_configured",
      recipient_email: input.service === "Partnerships" ? "partnerships@imigroupzim.com" : input.service === "General Enquiry" ? "info@imigroupzim.com" : "enquiries@imigroupzim.com",
    }).select("id").single();
    if (error) throw error;
    return json({ stored: true, emailSent: false, id: data.id }, 201);
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Unable to save enquiry" }, 500);
  }
});
