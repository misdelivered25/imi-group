import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookUser, Building2, FileText, Handshake, Image, LayoutDashboard, LogOut, Mail, Newspaper, Settings, Users } from "lucide-react";
import { Link, Navigate, NavLink } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

export default function WorkspaceLayout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle?: string }) {
  const auth = useAuth();
  const access = useQuery({ queryKey: ["workspace-access", auth.user?.id], enabled: !!auth.user, queryFn: async () => { const { data, error } = await supabase.from("account_access").select("active").eq("user_id", auth.user?.id || "").maybeSingle(); if (error) throw error; return data?.active ?? true; } });
  if (auth.loading || (auth.user && access.isPending)) return <div className="section container-tight" role="status">Loading workspace…</div>;
  if (!auth.user) return <Navigate to={`/auth?redirect=${encodeURIComponent(window.location.pathname)}`} replace />;
  if (access.error) return <div className="section container-tight">Unable to check account access. <Button onClick={() => access.refetch()}>Retry</Button></div>;
  if (access.data === false) return <div className="section container-tight"><h1>Account inactive</h1><p className="mt-3">Contact your administrator to restore access.</p></div>;
  const links = [
    { to: "/admin", label: "Overview", icon: LayoutDashboard },
    { to: "/admin/invoices", label: "Invoices", icon: FileText },
    { to: "/admin/customers", label: "Customers", icon: BookUser },
    { to: "/admin/businesses", label: "Business profiles", icon: Building2 },
    ...(auth.isStaff ? [
      { to: "/admin/portfolio", label: "Portfolio", icon: Image },
      { to: "/admin/partnerships", label: "Partnerships", icon: Handshake },
      { to: "/admin/insights", label: "Insights", icon: Newspaper },
      { to: "/admin/content", label: "Site content", icon: Settings },
      { to: "/admin/gallery", label: "Media studio", icon: Image },
    ] : []),
    ...(auth.isAdmin ? [{ to: "/admin/enquiries", label: "Enquiries", icon: Mail }, { to: "/admin/users", label: "Users", icon: Users }] : []),
  ];
  return <div className="workspace"><aside className="workspace-sidebar"><Link to="/admin" className="block px-3 py-4 font-display text-xl">IMI <span className="text-gold">Workspace</span></Link><nav className="space-y-1" aria-label="Workspace navigation">{links.map((link) => <NavLink end={link.to === "/admin" || link.to === "/admin/invoices"} to={link.to} key={link.to} className={({ isActive }) => `flex items-center gap-3 rounded-md px-3 py-3 text-sm ${isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}><link.icon className="h-4 w-4" />{link.label}</NavLink>)}</nav><Button variant="ghost" className="mt-6" onClick={async () => { const { error } = await supabase.auth.signOut(); if (error) toast.error(error.message); }}><LogOut className="mr-2 h-4 w-4" />Sign out</Button></aside><div className="workspace-content"><header className="mb-8"><p className="mb-3 text-xs uppercase tracking-[0.18em] text-gold">IMI Group / Business Workspace</p><h1 className="font-display text-3xl">{title}</h1>{subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}</header>{children}</div></div>;
}
