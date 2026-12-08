import { useId, type ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function Field({ label, value, onChange, type = "text", required = false, placeholder = "" }: { label: string; value: string | number; onChange: (value: string) => void; type?: string; required?: boolean; placeholder?: string }) {
  const id = useId();
  return <div><Label htmlFor={id}>{label}{required ? " *" : ""}</Label><Input id={id} className="mt-2" type={type} value={value} required={required} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} /></div>;
}
export function LongField({ label, value, onChange, rows = 4, required = false }: { label: string; value: string; onChange: (value: string) => void; rows?: number; required?: boolean }) {
  const id = useId();
  return <div><Label htmlFor={id}>{label}{required ? " *" : ""}</Label><Textarea id={id} className="mt-2" rows={rows} value={value} required={required} onChange={(event) => onChange(event.target.value)} /></div>;
}
export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-[hsl(var(--primary))]" />{label}</label>;
}
export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="rounded-lg border border-border bg-card p-5"><h2 className="mb-5 font-display text-xl">{title}</h2><div className="grid gap-5 md:grid-cols-2">{children}</div></section>;
}
