import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import StaffWorkspace from "@/components/invoices/StaffWorkspace";
import ImageUploadField from "@/components/workspace/ImageUploadField";
import { Field, LongField, Toggle } from "@/components/workspace/ManagerUI";
import { Button } from "@/components/ui/button";
import { slugify } from "@/lib/content";

const blank = { name: "", slug: "", client_name: "", description: "", summary: "", content: "", project_type: "Graphic Design", division: "IMI Design", cover_image_url: "", image_alt: "", external_url: "", date_completed: "", status: "active", project_kind: "selected_work", featured: false, published: false, sort_order: 0 };

export default function PortfolioManager() {
  const [form, setForm] = useState<any>(blank);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const { data: projects = [], refetch } = useQuery({ queryKey: ["manage-projects"], queryFn: async () => { const { data, error } = await supabase.from("projects").select("*").order("sort_order"); if (error) throw error; return data; } });
  const set = (key: string, value: any) => setForm((current: any) => ({ ...current, [key]: value }));
  const edit = (project: any) => { setForm({ ...blank, ...project, date_completed: project.date_completed || "" }); setEditingId(project.id); setOpen(true); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const save = async (event: React.FormEvent) => {
    event.preventDefault(); if (!form.name.trim()) return toast.error("Project name is required."); setSaving(true);
    const payload = { ...form, slug: slugify(form.slug || form.name), sort_order: Number(form.sort_order) || 0, date_completed: form.date_completed || null, client_name: form.client_name || null, external_url: form.external_url || null, cover_image_url: form.cover_image_url || null, image_alt: form.image_alt || null };
    delete payload.id; delete payload.created_at; delete payload.updated_at;
    const { error } = editingId ? await supabase.from("projects").update(payload).eq("id", editingId) : await supabase.from("projects").insert(payload);
    setSaving(false); if (error) return toast.error(error.message); toast.success(editingId ? "Project updated." : "Project created."); setOpen(false); setEditingId(null); setForm(blank); await refetch();
  };
  const remove = async (id: string, name: string) => { if (!window.confirm(`Remove ${name} from the portfolio manager?`)) return; const { error } = await supabase.from("projects").delete().eq("id", id); if (error) toast.error(error.message); else { toast.success("Project removed."); await refetch(); } };
  return <StaffWorkspace title="Portfolio management" subtitle="Publish verified work and label internal products or concepts accurately."><Button onClick={() => { setForm(blank); setEditingId(null); setOpen(true); }}><Plus className="mr-2 h-4 w-4" />New project</Button>
    {open && <form onSubmit={save} className="mt-6 space-y-6 rounded-lg border border-border bg-card p-6"><div className="grid gap-5 md:grid-cols-2"><Field label="Project name" value={form.name} onChange={(v) => set("name", v)} required /><Field label="URL slug" value={form.slug} onChange={(v) => set("slug", v)} placeholder="generated-from-name" /><Field label="Division" value={form.division} onChange={(v) => set("division", v)} required /><Field label="Category" value={form.project_type} onChange={(v) => set("project_type", v)} required /><Field label="Organisation (only if approved)" value={form.client_name} onChange={(v) => set("client_name", v)} /><Field label="Project status" value={form.project_kind} onChange={(v) => set("project_kind", v)} placeholder="selected_work, internal_product, concept" /><LongField label="Short summary" value={form.summary || ""} onChange={(v) => set("summary", v)} /><LongField label="Public description" value={form.description || ""} onChange={(v) => set("description", v)} /><div className="md:col-span-2"><LongField label="Full project detail" value={form.content || ""} onChange={(v) => set("content", v)} rows={6} /></div><div className="md:col-span-2"><ImageUploadField label="Cover image" value={form.cover_image_url || ""} onChange={(v) => set("cover_image_url", v)} folder="projects" altValue={form.image_alt || ""} onAltChange={(v) => set("image_alt", v)} /></div><Field label="External gallery or project link" value={form.external_url || ""} onChange={(v) => set("external_url", v)} /><Field label="Completion date" type="date" value={form.date_completed} onChange={(v) => set("date_completed", v)} /><Field label="Display order" type="number" value={form.sort_order} onChange={(v) => set("sort_order", v)} /><div className="flex items-end gap-6 pb-2"><Toggle label="Featured" checked={form.featured} onChange={(v) => set("featured", v)} /><Toggle label="Published" checked={form.published} onChange={(v) => set("published", v)} /></div></div><div className="flex gap-3"><Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save project"}</Button><Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button></div></form>}
    <div className="mt-8 space-y-3">{projects.map((project) => <div key={project.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-4"><div><div className="font-medium">{project.name}</div><div className="mt-1 text-xs text-muted-foreground">{project.division} · {project.project_kind} · {project.published ? "Published" : "Draft"}{project.featured ? " · Featured" : ""}</div></div><div className="flex gap-2"><Button size="sm" variant="outline" onClick={() => edit(project)}><Pencil className="mr-1 h-3 w-3" />Edit</Button><Button size="sm" variant="outline" onClick={() => remove(project.id, project.name)}><Trash2 className="h-3 w-3" /><span className="sr-only">Remove {project.name}</span></Button></div></div>)}</div>
  </StaffWorkspace>;
}
