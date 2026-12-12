import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import ProjectCard from "@/components/content/ProjectCard";
import ScrollReveal from "@/components/visual/ScrollReveal";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "react-router-dom";
import { PIXIESET_PORTFOLIO } from "@/data/divisions";

export default function Portfolio() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") || "All";
  const search = params.get("search") || "";
  const setParam = (key: string, value: string) => setParams((previous) => { const next = new URLSearchParams(previous); if (!value || value === "All") next.delete(key); else next.set(key, value); return next; });
  const setCategory = (value: string) => setParam("category", value);
  const setSearch = (value: string) => setParam("search", value);
  const { data: projects = [], isPending, error } = useQuery({
    queryKey: ["public-portfolio"],
    queryFn: async () => { const { data, error } = await supabase.from("projects").select("*").eq("published", true).eq("publication_permission", true).order("sort_order").order("created_at", { ascending: false }); if (error) throw error; return data; },
  });
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((project) => project.project_type).filter(Boolean) as string[]))], [projects]);
  const filtered = useMemo(() => projects.filter((project) => (category === "All" || project.project_type === category) && `${project.name} ${project.summary || ""} ${project.division || ""}`.toLowerCase().includes(search.toLowerCase())), [projects, category, search]);

  return (
    <>
      <section className="section border-b border-border"><div className="container mx-auto px-4"><div className="editorial-kicker">IMI Group Portfolio</div><div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"><h1 className="font-editorial text-5xl md:text-7xl">Selected work, products and <em className="text-gold">clearly labelled concepts.</em></h1><p className="text-lg text-muted-foreground">Explore graphic design, brand identity, campaigns, websites and digital products. Every item carries a category and project status so concepts are never presented as completed client work.</p></div></div></section>
      <section className="section"><div className="container mx-auto px-4">
        <ScrollReveal variant="fade"><div className="flex flex-col gap-5 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between"><div className="flex flex-wrap gap-2" aria-label="Portfolio categories">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-md border px-3 py-2 text-xs transition-smooth ${category === item ? "border-gold bg-gold text-secondary-foreground" : "border-border text-muted-foreground hover:-translate-y-0.5 hover:text-foreground"}`}>{item}</button>)}</div><label className="relative block lg:w-72"><span className="sr-only">Search portfolio</span><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search work" className="pl-9" /></label></div></ScrollReveal>
        {isPending && <p className="py-16 text-center text-muted-foreground" role="status">Loading portfolio…</p>}
        {error && <p className="py-16 text-center text-muted-foreground">The portfolio could not be loaded. Please try again shortly.</p>}
        {!isPending && !error && <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{filtered.map((project, index) => <ScrollReveal key={project.id} delayMs={(index % 3) * 70} variant="scale"><ProjectCard project={project} /></ScrollReveal>)}</div>}
        {!isPending && !error && filtered.length === 0 && <div className="py-16 text-center"><h2 className="font-display text-2xl">No matching projects</h2><p className="mt-3 text-muted-foreground">Try another category or search term.</p></div>}
      </div></section>
      <section className="border-y border-border bg-card/35 py-16"><div className="container mx-auto px-4"><ScrollReveal variant="left"><div className="flex flex-wrap items-center justify-between gap-6"><div><div className="editorial-kicker">Complete design archive</div><h2 className="mt-4 font-display text-2xl">IMI Design × CUT CEOs / Graphic Rebrands</h2><p className="mt-2 max-w-xl text-sm text-muted-foreground">Open the original Pixieset gallery for the complete published collection.</p></div><a href={PIXIESET_PORTFOLIO} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-gold px-5 py-3 text-sm text-gold transition-smooth hover:-translate-y-0.5 hover:bg-gold/10">Open full Pixieset gallery <ExternalLink className="h-4 w-4" /></a></div></ScrollReveal></div></section>
    </>
  );
}
