import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import ImageUploadField from "./ImageUploadField";

export default function PublicationEvidence({ id, kind }: { id: string; kind: "project" | "partnership" }) {
  const column = kind === "project" ? "project_id" : "partnership_id";
  const [notes, setNotes] = useState<string | null>(null);
  const [file, setFile] = useState<string | null>(null);
  const { data, refetch } = useQuery({ queryKey: ["private-evidence", kind, id], queryFn: async () => { const { data, error } = await supabase.from("publication_evidence").select("*").eq(column, id).limit(1).maybeSingle(); if (error) throw error; return data; } });
  const save = async () => { const payload = { project_id: kind === "project" ? id : null, partnership_id: kind === "partnership" ? id : null, notes: notes ?? data?.notes ?? "", file_url: file ?? data?.file_url ?? null }; const { error } = data ? await supabase.from("publication_evidence").update(payload).eq("id", data.id) : await supabase.from("publication_evidence").insert(payload); if (error) toast.error(error.message); else { toast.success("Private evidence saved."); await refetch(); } };
  return <div className="space-y-4 border-t border-border pt-6"><h3 className="font-display text-lg">Staff-private publication evidence</h3><Textarea aria-label="Private permission notes" value={notes ?? data?.notes ?? ""} onChange={(event) => setNotes(event.target.value)} /><ImageUploadField label="Private supporting image" value={file ?? data?.file_url ?? ""} onChange={setFile} folder="evidence" /><Button type="button" variant="outline" onClick={save}>Save private evidence</Button></div>;
}