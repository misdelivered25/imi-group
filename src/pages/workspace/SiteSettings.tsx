import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import StaffWorkspace from "@/components/invoices/StaffWorkspace";
import { Field, LongField, Toggle } from "@/components/workspace/ManagerUI";
import { Button } from "@/components/ui/button";

const defaults: Record<string, any> = {
  homepage: { headline: "Engineering Ideas. Creating Impact.", description: "IMI Group brings technology, creative media and graphic design together to help organisations build, communicate and grow." },
  contact: { whatsapp: "+263785693657", emailSetupActive: false, generalInbox: "info@imigroupzim.com", enquiryInbox: "enquiries@imigroupzim.com", partnershipInbox: "partnerships@imigroupzim.com" },
  "division-technologies": { mission: "Build useful digital products and technology solutions for organisations navigating growth and digital transformation." },
  "division-media": { mission: "Produce purposeful media content and manage digital communication that helps organisations connect with their audiences." },
  "division-design": { mission: "Create distinctive graphic artwork, visual identities and design assets for businesses, institutions, organisations and individuals." },
};
export default function SiteSettings() {
  const [form, setForm] = useState(defaults); const [saving, setSaving] = useState(false);
  const { data } = useQuery({ queryKey: ["manage-site-content"], queryFn: async () => { const { data, error } = await supabase.from("site_content").select("key,data"); if (error) throw error; return data; } });
  useEffect(() => { if (!data) return; setForm((current) => { const next = { ...current }; data.forEach((row) => { if (next[row.key]) next[row.key] = { ...next[row.key], ...(row.data as object) }; }); return next; }); }, [data]);
  const set = (section: string, key: string, value: any) => setForm((current) => ({ ...current, [section]: { ...current[section], [key]: value } }));
  const save = async () => { setSaving(true); const rows = Object.entries(form).map(([key, data]) => ({ key, data })); const { error } = await supabase.from("site_content").upsert(rows); setSaving(false); if (error) toast.error(error.message); else toast.success("Site content saved."); };
  return <StaffWorkspace title="Homepage, divisions and contact" subtitle="Edit core public content without changing code."><div className="space-y-6"><section className="rounded-lg border border-border bg-card p-6"><h2 className="font-display text-xl">Homepage hero</h2><div className="mt-5 grid gap-5"><Field label="Headline" value={form.homepage.headline} onChange={(v) => set("homepage", "headline", v)} /><LongField label="Supporting description" value={form.homepage.description} onChange={(v) => set("homepage", "description", v)} /></div></section><section className="rounded-lg border border-border bg-card p-6"><h2 className="font-display text-xl">Division missions</h2><div className="mt-5 grid gap-5">{(["technologies", "media", "design"] as const).map((division) => <LongField key={division} label={`IMI ${division[0].toUpperCase() + division.slice(1)}`} value={form[`division-${division}`].mission} onChange={(v) => set(`division-${division}`, "mission", v)} />)}</div></section><section className="rounded-lg border border-border bg-card p-6"><h2 className="font-display text-xl">Contact and planned email routing</h2><div className="mt-5 grid gap-5 md:grid-cols-2"><Field label="WhatsApp number" value={form.contact.whatsapp} onChange={(v) => set("contact", "whatsapp", v)} /><Field label="General inbox" value={form.contact.generalInbox} onChange={(v) => set("contact", "generalInbox", v)} /><Field label="Enquiry inbox" value={form.contact.enquiryInbox} onChange={(v) => set("contact", "enquiryInbox", v)} /><Field label="Partnership inbox" value={form.contact.partnershipInbox} onChange={(v) => set("contact", "partnershipInbox", v)} /><Toggle label="Google Workspace mailboxes are active" checked={form.contact.emailSetupActive} onChange={(v) => set("contact", "emailSetupActive", v)} /></div><p className="mt-4 text-xs text-muted-foreground">Changing this setting does not configure Google Workspace, DNS or sender verification.</p></section><Button onClick={save} disabled={saving}>{saving ? "Saving…" : "Save site content"}</Button></div></StaffWorkspace>;
}
