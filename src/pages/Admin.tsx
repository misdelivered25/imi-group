import { useQuery } from "@tanstack/react-query";
import { ArrowRight, FileText, Handshake, Image, Mail, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";
import StaffWorkspace from "@/components/invoices/StaffWorkspace";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { formatPublishedDate } from "@/lib/content";

export default function Admin() {
  const auth = useAuth();
  const { data } = useQuery({ queryKey: ["admin-overview", auth.isAdmin], enabled: auth.isStaff, queryFn: async () => {
    const [projects, partners, articles] = await Promise.all([
      supabase.from("projects").select("id", { count: "exact", head: true }),
      supabase.from("partnerships").select("id", { count: "exact", head: true }),
      supabase.from("insights_articles").select("id", { count: "exact", head: true }),
    ]);
    let consultations = 0, enquiries = 0, recent: any[] = [];
    if (auth.isAdmin) {
      const [c, e, r] = await Promise.all([
        supabase.from("consultation_requests").select("id", { count: "exact", head: true }),
        supabase.from("contact_enquiries").select("id", { count: "exact", head: true }),
        supabase.from("consultation_requests").select("id,name,interest,status,created_at").order("created_at", { ascending: false }).limit(5),
      ]);
      consultations = c.count ?? 0; enquiries = e.count ?? 0; recent = r.data ?? [];
    }
    return { projects: projects.count ?? 0, partners: partners.count ?? 0, articles: articles.count ?? 0, consultations, enquiries, recent };
  } });
  const cards = [
    { label: "Portfolio projects", value: data?.projects ?? 0, to: "/admin/portfolio", icon: Image },
    { label: "Partners", value: data?.partners ?? 0, to: "/admin/partnerships", icon: Handshake },
    { label: "Insights articles", value: data?.articles ?? 0, to: "/admin/insights", icon: Newspaper },
    ...(auth.isAdmin ? [{ label: "Contact enquiries", value: data?.enquiries ?? 0, to: "/admin/enquiries", icon: Mail }, { label: "Consultation requests", value: data?.consultations ?? 0, to: "/admin/enquiries", icon: FileText }] : []),
  ];
  return <StaffWorkspace title="Overview" subtitle="Live content and enquiry administration—no demonstration metrics."><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{cards.map((card) => <Link key={card.label} to={card.to} className="rounded-lg border border-border bg-card p-5 transition-smooth hover:border-gold/50"><card.icon className="h-5 w-5 text-gold" /><div className="mt-5 font-display text-3xl">{card.value}</div><div className="mt-1 text-sm text-muted-foreground">{card.label}</div><span className="mt-4 inline-flex items-center gap-2 text-xs text-gold">Manage <ArrowRight className="h-3 w-3" /></span></Link>)}</div>
    {auth.isAdmin && <section className="mt-8 rounded-lg border border-border bg-card p-6"><div className="flex items-center justify-between"><h2 className="font-display text-xl">Recent consultation requests</h2><Link to="/admin/enquiries" className="text-sm text-gold">View all</Link></div>{data?.recent.length ? <div className="mt-4 divide-y divide-border">{data.recent.map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"><div><span className="font-medium">{item.name}</span><span className="ml-2 text-muted-foreground">{item.interest || "General consultation"}</span></div><div className="text-xs text-muted-foreground">{item.status} · {formatPublishedDate(item.created_at)}</div></div>)}</div> : <p className="mt-4 text-sm text-muted-foreground">No consultation requests have been received yet.</p>}</section>}
  </StaffWorkspace>;
}
