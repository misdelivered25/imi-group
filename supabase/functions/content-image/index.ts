import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const { path } = await req.json();
    if (typeof path !== "string" || !/^(projects|partnerships|insights)\/[a-zA-Z0-9-]+\.(jpg|jpeg|png|webp|avif)$/.test(path)) {
      return json({ error: "Invalid image path" }, 400);
    }
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    let allowed = false;
    const token = (req.headers.get("Authorization") || "").replace("Bearer ", "");
    if (token) {
      const { data: { user } } = await admin.auth.getUser(token);
      if (user) {
        const { data: roles } = await admin.from("user_roles").select("role").eq("user_id", user.id);
        allowed = (roles ?? []).some((row) => ["admin", "editor", "super_admin"].includes(row.role));
      }
    }
    if (!allowed) {
      const [project, partnership, article] = await Promise.all([
        admin.from("projects").select("id").eq("cover_image_url", path).eq("published", true).maybeSingle(),
        admin.from("partnerships").select("id").or(`logo_url.eq.${path},image_url.eq.${path}`).eq("status", "published").maybeSingle(),
        admin.from("insights_articles").select("id").eq("featured_image_url", path).eq("status", "published").not("published_at", "is", null).lte("published_at", new Date().toISOString()).maybeSingle(),
      ]);
      allowed = Boolean(project.data || partnership.data || article.data);
    }
    if (!allowed) return json({ error: "Image is not published" }, 403);
    const { data, error } = await admin.storage.from("portfolio-media").createSignedUrl(path, 300);
    if (error) throw error;
    return json({ url: data.signedUrl });
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Unable to open image" }, 500);
  }
});
