import { supabase } from "@/integrations/supabase/client";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];

export async function uploadPublicImage(file: File, folder: string) {
  if (!ALLOWED_TYPES.includes(file.type)) throw new Error("Choose a JPEG, PNG, WebP or AVIF image.");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("Images must be 5 MB or smaller.");
  const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
  const path = `${folder}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from("portfolio-media").upload(path, file, { cacheControl: "31536000", upsert: false });
  if (error) throw error;
  return path;
}

export async function uploadProjectMedia(file: File) {
  if (!file.type.startsWith("video/")) return uploadPublicImage(file, "projects");
  if (!["video/mp4", "video/webm"].includes(file.type)) throw new Error("Choose an MP4 or WebM video.");
  if (file.size > 25 * 1024 * 1024) throw new Error("Videos must be 25 MB or smaller.");
  const path = `projects/${crypto.randomUUID()}.${file.type === "video/mp4" ? "mp4" : "webm"}`;
  const { error } = await supabase.storage.from("portfolio-media").upload(path, file, { upsert: false });
  if (error) throw error;
  return path;
}
