import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-validation";
import { ENQUIRY_SERVICES } from "@/lib/content";
import { useSiteContent } from "@/hooks/useSiteContent";
import ScrollReveal from "@/components/visual/ScrollReveal";

const initialForm = { fullName: "", email: "", organisation: "", phone: "", service: "General Enquiry", subject: "", message: "", consent: false, website: "" };

export default function Contact() {
  const [params] = useSearchParams();
  const { content: contactContent } = useSiteContent("contact", { emailSetupActive: false, enquiryInbox: "enquiries@imigroupzim.com" });
  const requestedService = params.get("service") || "General Enquiry";
  const [form, setForm] = useState({ ...initialForm, service: ENQUIRY_SERVICES.includes(requestedService) ? requestedService : "General Enquiry" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const idempotencyKey = useRef(crypto.randomUUID());
  const update = (key: string, value: string | boolean) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const parsed = enquirySchema.safeParse(form);
    if (!parsed.success) { setErrors(Object.fromEntries(parsed.error.issues.map((issue) => [issue.path[0], issue.message]))); return; }
    setErrors({}); setSubmitting(true);
    try {
      const { data, error } = await supabase.functions.invoke("submit-enquiry", { body: { ...parsed.data, idempotencyKey: idempotencyKey.current } });
      if (error) throw error;
      if (!data?.stored) throw new Error(data?.error || "Your enquiry could not be saved.");
      setSubmitted(true); idempotencyKey.current = crypto.randomUUID();
    } catch (error) { toast.error(error instanceof Error ? error.message : "Your enquiry could not be saved. Please try WhatsApp."); }
    finally { setSubmitting(false); }
  };
  const fieldError = (key: string) => errors[key] ? <p className="text-xs text-destructive">{errors[key]}</p> : null;

  return (
    <>
      <section className="section border-b border-border"><div className="container mx-auto grid gap-8 px-4 lg:grid-cols-[1.15fr_0.85fr] lg:items-end"><div><div className="editorial-kicker">Contact IMI Group</div><h1 className="mt-6 font-editorial text-5xl md:text-7xl">Let’s discuss what you want to <em className="text-gold">build, communicate or create.</em></h1></div><p className="text-lg text-muted-foreground">Send a project, division, partnership or general business enquiry. Your information is validated and securely stored for administrator review.</p></div></section>
      <section className="section"><div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.7fr_1.3fr]">
        <ScrollReveal variant="left"><aside><div className="editorial-kicker">Business enquiries</div><h2 className="mt-5 font-display text-2xl">Choose the most relevant route.</h2><div className="mt-7 space-y-5">{[["IMI Technologies", "Software, websites, apps, AI and digital transformation"], ["IMI Media", "Photography, video, content and digital marketing"], ["IMI Design", "Graphic design, logos, identity and rebranding"], ["Partnerships", "Institutional relationships and strategic collaborations"]].map(([title, text]) => <div key={title} className="border-t border-border pt-4"><h3 className="font-display text-base">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{text}</p></div>)}</div><a href="https://wa.me/message/VJEAZTDJ3XBBG1" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm text-gold"><MessageCircle className="h-4 w-4" />Chat on WhatsApp instead</a><div className="mt-8 flex gap-3 rounded-lg border border-border bg-card p-4 text-xs text-muted-foreground"><ShieldCheck className="h-5 w-5 shrink-0 text-gold" /><p>{contactContent.emailSetupActive ? `Business email: ${contactContent.enquiryInbox}. Form submissions are also saved for administrator review.` : "Business mailboxes are being configured. Form submissions are saved now; no email-delivery success is claimed until sending is active."}</p></div></aside></ScrollReveal>
        <ScrollReveal variant="right" delayMs={80}><div className="form-surface rounded-xl border border-border bg-card p-6 md:p-9">{submitted ? <div className="py-10 text-center"><CheckCircle2 className="success-pop mx-auto h-12 w-12 text-gold" /><h2 className="mt-5 font-display text-3xl">Your enquiry has been received.</h2><p className="mx-auto mt-4 max-w-md text-muted-foreground">Thank you, {form.fullName}. Your {form.service} enquiry is saved for the IMI Group team to review. Keep your contact details available for a response.</p><Button className="mt-7" variant="outline" onClick={() => { setSubmitted(false); setForm(initialForm); }}>Send another enquiry</Button></div> : <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2" noValidate>
          <div><Label htmlFor="fullName">Full name *</Label><Input id="fullName" value={form.fullName} onChange={(e) => update("fullName", e.target.value)} autoComplete="name" className="mt-2" />{fieldError("fullName")}</div>
          <div><Label htmlFor="email">Email address *</Label><Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} autoComplete="email" className="mt-2" />{fieldError("email")}</div>
          <div><Label htmlFor="organisation">Organisation or company</Label><Input id="organisation" value={form.organisation} onChange={(e) => update("organisation", e.target.value)} autoComplete="organization" className="mt-2" />{fieldError("organisation")}</div>
          <div><Label htmlFor="phone">Phone number (optional)</Label><Input id="phone" type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} autoComplete="tel" className="mt-2" />{fieldError("phone")}</div>
          <div><Label htmlFor="service">Service required *</Label><select id="service" value={form.service} onChange={(e) => update("service", e.target.value)} className="mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">{ENQUIRY_SERVICES.map((service) => <option key={service}>{service}</option>)}</select>{fieldError("service")}</div>
          <div><Label htmlFor="subject">Enquiry subject *</Label><Input id="subject" value={form.subject} onChange={(e) => update("subject", e.target.value)} className="mt-2" />{fieldError("subject")}</div>
          <div className="sm:col-span-2"><Label htmlFor="message">Message *</Label><Textarea id="message" rows={6} value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="Tell us about your goals, audience, timeline and what you need." className="mt-2" />{fieldError("message")}</div>
          <div className="absolute -left-[10000px]" aria-hidden="true"><Label htmlFor="website">Website</Label><Input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => update("website", e.target.value)} /></div>
          <div className="sm:col-span-2"><label className="flex items-start gap-3 text-sm text-muted-foreground"><input type="checkbox" checked={form.consent} onChange={(e) => update("consent", e.target.checked)} className="mt-1 h-4 w-4 accent-[hsl(var(--primary))]" /><span>I consent to IMI Group using these details to review and respond to this enquiry. Information is not published or added to marketing lists. *</span></label>{fieldError("consent")}</div>
          <div className="sm:col-span-2"><Button type="submit" size="lg" disabled={submitting}>{submitting ? "Saving enquiry…" : "Send enquiry"}<ArrowRight className="ml-2 h-4 w-4" /></Button></div>
        </form>}</div></ScrollReveal>
      </div></section>
    </>
  );
}
