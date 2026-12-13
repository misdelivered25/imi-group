import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders as cors } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  try {
    const parsed = z.object({ path: z.string().regex(/^(projects|partnerships|insights|evidence)\/[a-zA-Z0-9-]+\.(jpg|jpeg|png|webp|avif|mp4|webm)$/) }).safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: "Invalid image path" }, 400);
    const { path } = parsed.data;
    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) throw new Error("Storage service unavailable");
    let allowed = false;
    const token = (req.headers.get("Authorization") || "").replace("Bearer ", "");
    if (token) {
      const caller = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: `Bearer ${token}` } } });
      const { data: { user } } = await caller.auth.getUser(token);
      if (user) {
        const roles = await Promise.all([caller.rpc("has_role", { _user_id: user.id, _role: "admin" }), caller.rpc("has_role", { _user_id: user.id, _role: "editor" })]);
        allowed = roles.some((result) => result.data === true);
      }
    }
    const admin = createClient(url, key);
    if (!allowed && !path.startsWith("evidence/")) {
      const [project, partnership, article, media] = await Promise.all([
        admin.from("projects").select("id").eq("cover_image_url", path).eq("published", true).eq("publication_permission", true).limit(1).maybeSingle(),
        admin.from("partnerships").select("id").or(`logo_url.eq.${path},image_url.eq.${path}`).eq("status", "published").eq("publication_permission", true).limit(1).maybeSingle(),
        admin.from("insights_articles").select("id").eq("featured_image_url", path).eq("status", "published").not("published_at", "is", null).lte("published_at", new Date().toISOString()).maybeSingle(),
        admin.from("project_media").select("id,projects!inner(published,publication_permission)").eq("file_url", path).eq("publication_permission", true).eq("projects.published", true).eq("projects.publication_permission", true).limit(1).maybeSingle(),
      ]);
      allowed = Boolean(project.data || partnership.data || article.data || media.data);
    }
    if (!allowed) return json({ error: "Image is not published" }, 403);
    const { data, error } = await admin.storage.from("portfolio-media").createSignedUrl(path, 300);
    if (error) throw error;
    return json({ url: data.signedUrl });
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : "Unable to open image" }, 500);
  }
});
