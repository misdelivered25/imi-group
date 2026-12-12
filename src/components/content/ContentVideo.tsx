import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
export default function ContentVideo({ src, label }: { src: string; label: string }) {
  const stored = !/^(https?:|\/)/.test(src);
  const signed = useQuery({ queryKey: ["content-image", src], enabled: stored, staleTime: 240000, queryFn: async () => { const { data, error } = await supabase.functions.invoke("content-image", { body: { path: src } }); if (error) throw error; return data.url as string; } });
  if (stored && signed.isPending) return <p role="status">Preparing video…</p>;
  if (signed.error) return <p className="text-muted-foreground">Video unavailable.</p>;
  return <video src={stored ? signed.data : src} controls preload="none" className="max-h-[75svh] w-full bg-muted" aria-label={label} />;
}