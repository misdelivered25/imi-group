import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { CTALink } from "@/components/ui-bits/CTAButton";
import ContentImage from "@/components/content/ContentImage";
import { divisionBySlug, PIXIESET_COLLECTIONS } from "@/data/divisions";
import { useSiteContent } from "@/hooks/useSiteContent";
import { getProjectImage, getProjectImageAlt, PROJECT_KIND_LABELS } from "@/lib/content";

const division = divisionBySlug("design")!;

export default function DivisionDesign() {
  const { content } = useSiteContent("division-design", { mission: division.mission });
  const { data: projects = [] } = useQuery({ queryKey: ["division-projects", "design"], queryFn: async () => { const { data, error } = await supabase.from("projects").select("*").eq("published", true).eq("division", "IMI Design").order("sort_order"); if (error) throw error; return data; } });
  return (
    <>
      <section className="section border-b border-border"><div className="container mx-auto px-4"><div className="editorial-kicker">IMI Design · Creative graphic design studio</div><div className="mt-7 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end"><h1 className="font-editorial text-5xl leading-[1.02] md:text-8xl">Visual identities and artwork with <em className="text-gold">intention.</em></h1><div><p className="text-lg text-muted-foreground">{division.positioning}</p><CTALink to="/contact?service=IMI%20Design" variant="primary" className="mt-7" iconRight={<ArrowRight className="h-4 w-4" />}>Start a design project</CTALink></div></div></div></section>
      <section className="section"><div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.7fr_1.3fr]"><div><div className="editorial-kicker">Studio mission</div><h2 className="mt-5 font-editorial text-4xl">{content.mission}</h2><p className="mt-6 text-sm text-muted-foreground">IMI Design creates design assets and print-ready artwork. Physical printing, sublimation and merchandise production are not currently offered.</p></div><div className="columns-1 gap-x-8 sm:columns-2">{division.services.map((service, index) => <div key={service} className="break-inside-avoid border-t border-border py-4"><span className="mr-3 text-xs text-gold">{String(index + 1).padStart(2, "0")}</span><span className="font-display text-sm">{service}</span></div>)}</div></div></section>
      <section className="section bg-card/30"><div className="container mx-auto px-4"><div className="flex flex-wrap items-end justify-between gap-5"><div><div className="editorial-kicker">Selected design work</div><h2 className="mt-5 font-editorial text-4xl md:text-6xl">Artwork at full attention.</h2></div><Link to="/portfolio" className="inline-flex items-center gap-2 text-sm text-gold">View all portfolio categories <ArrowUpRight className="h-4 w-4" /></Link></div><div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">{projects.map((project, index) => <Link to={`/portfolio/${project.slug}`} key={project.id} className="group mb-8 block break-inside-avoid"><div className="image-frame rounded-sm border border-border"><ContentImage src={getProjectImage(project)} alt={getProjectImageAlt(project)} loading={index < 3 ? "eager" : "lazy"} className="w-full object-cover" /></div><div className="mt-3 flex items-start justify-between gap-4"><div><div className="text-[10px] uppercase tracking-[0.18em] text-gold">{project.project_type} · {PROJECT_KIND_LABELS[project.project_kind]}</div><h3 className="mt-1 font-display text-lg">{project.name}</h3></div><ArrowUpRight className="h-4 w-4 text-gold" /></div></Link>)}</div></div></section>
      <section className="section"><div className="container mx-auto px-4"><div className="editorial-kicker">Complete galleries</div><h2 className="mt-5 font-display text-3xl">Continue the portfolio on Pixieset.</h2><div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">{PIXIESET_COLLECTIONS.map((collection) => <a key={collection.href} href={collection.href} target="_blank" rel="noopener noreferrer" className="group bg-background p-6 transition-smooth hover:bg-card"><span className="font-display text-lg">{collection.label}</span><span className="mt-4 flex items-center gap-2 text-sm text-gold">Open complete gallery <ExternalLink className="h-4 w-4" /></span></a>)}</div></div></section>
      <section className="section border-t border-border"><div className="container mx-auto px-4 text-center"><h2 className="font-editorial text-4xl">Give your next communication a stronger visual language.</h2><CTALink to="/contact?service=IMI%20Design" variant="primary" className="mt-7" iconRight={<ArrowRight className="h-4 w-4" />}>Enquire with IMI Design</CTALink></div></section>
    </>
  );
}
