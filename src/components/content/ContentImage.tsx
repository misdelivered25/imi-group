import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export default function ContentImage({ src, alt, className, loading = "lazy" }: { src: string; alt: string; className?: string; loading?: "lazy" | "eager" }) {
  const isStoredFile = Boolean(src && !/^(https?:|\/|data:)/.test(src));
  const signed = useQuery({
    queryKey: ["content-image", src],
    enabled: isStoredFile,
    staleTime: 4 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke("content-image", { body: { path: src } });
      if (error) throw error;
      return data.url as string;
    },
  });
  if (isStoredFile && signed.isPending) return <div className={className} role="img" aria-label={alt} />;
  if (isStoredFile && signed.error) return <div className={`${className} grid place-items-center text-xs text-muted-foreground`} role="img" aria-label={alt}>Image unavailable</div>;
  return <img src={isStoredFile ? signed.data : src} alt={alt} className={className} loading={loading} />;
}
