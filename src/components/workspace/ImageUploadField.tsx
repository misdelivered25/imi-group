import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { uploadPublicImage } from "@/lib/public-image";
import { toast } from "sonner";
import ContentImage from "@/components/content/ContentImage";

export default function ImageUploadField({ label, value, onChange, folder, altValue, onAltChange }: { label: string; value: string; onChange: (value: string) => void; folder: string; altValue?: string; onAltChange?: (value: string) => void }) {
  const [uploading, setUploading] = useState(false);
  const upload = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try { onChange(await uploadPublicImage(file, folder)); toast.success("Image uploaded."); }
    catch (error) { toast.error(error instanceof Error ? error.message : "Image upload failed."); }
    finally { setUploading(false); }
  };
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex flex-wrap gap-2">
        <Input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Image URL or upload below" />
        <Input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={uploading} onChange={(event) => upload(event.target.files?.[0])} />
      </div>
      {uploading && <Button type="button" disabled variant="outline">Uploading…</Button>}
      {value && <ContentImage src={value} alt={altValue || "Uploaded content preview"} className="h-32 w-full rounded-md object-cover border border-border" />}
      {onAltChange && <><Label>Image description for accessibility</Label><Input value={altValue} onChange={(event) => onAltChange(event.target.value)} /></>}
    </div>
  );
}
