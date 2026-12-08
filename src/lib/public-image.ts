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
