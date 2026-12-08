import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export function useSiteContent<T>(key: string, fallback: T) {
  const query = useQuery({
    queryKey: ["site-content", key],
    queryFn: async () => {
      const { data, error } = await supabase.from("site_content").select("data").eq("key", key).maybeSingle();
      if (error) throw error;
      return (data?.data ?? fallback) as T;
    },
  });
  return { ...query, content: query.data ?? fallback };
}
