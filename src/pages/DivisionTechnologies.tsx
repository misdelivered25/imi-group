import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Check, Code2, Network, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { CTALink } from "@/components/ui-bits/CTAButton";
import ProjectCard from "@/components/content/ProjectCard";
import ScrollReveal from "@/components/visual/ScrollReveal";
import { divisionBySlug } from "@/data/divisions";
import { useSiteContent } from "@/hooks/useSiteContent";

const division = divisionBySlug("technologies")!;

export default function DivisionTechnologies() {
  const { content } = useSiteContent("division-technologies", { mission: division.mission });
  const { data: projects = [] } = useQuery({ queryKey: ["division-projects", "technologies"], queryFn: async () => { const { data, error } = await supabase.from("projects").select("*").eq("published", true).eq("division", "IMI Technologies").order("sort_order"); if (error) throw error; return data; } });
  return (
    <>
      <section className="section relative overflow-hidden border-b border-border"><div className="absolute inset-0 grid-pattern opacity-30" /><div className="container relative mx-auto grid items-center gap-12 px-4 lg:grid-cols-[1.1fr_0.9fr]"><div><div className="editorial-kicker">IMI Technologies</div><h1 className="mt-6 font-display text-4xl md:text-6xl">Digital systems engineered around <span className="text-primary-glow">real business needs.</span></h1><p className="mt-6 max-w-xl text-lg text-muted-foreground">{division.positioning}</p><CTALink to="/contact?service=IMI%20Technologies" variant="primary" className="mt-8" iconRight={<ArrowRight className="h-4 w-4" />}>Discuss a technology project</CTALink></div><div className="image-frame aspect-[4/3] rounded-xl border border-primary/30"><img src={division.image} alt={division.imageAlt} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" /><Code2 className="absolute bottom-6 right-6 h-10 w-10 text-primary-glow" /></div></div></section>
      <section className="section"><div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.65fr_1.35fr]"><ScrollReveal><div className="editorial-kicker">Mission & focus</div><h2 className="mt-5 font-editorial text-4xl">{content.mission}</h2><div className="mt-8 flex gap-3 text-sm text-muted-foreground"><Network className="h-5 w-5 shrink-0 text-gold" />Connected systems, clear scope and practical implementation.</div><div className="mt-4 flex gap-3 text-sm text-muted-foreground"><ShieldCheck className="h-5 w-5 shrink-0 text-gold" />Security and maintainability considered from the start.</div></ScrollReveal><div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">{division.services.map((service, index) => <div key={service} className="bg-background p-5"><span className="text-xs text-gold">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-3 font-display text-base">{service}</h3></div>)}</div></div></section>
      <section className="border-y border-border bg-card/35 py-16"><div className="container mx-auto px-4"><h2 className="font-display text-2xl">Business applications</h2><div className="mt-8 grid gap-5 md:grid-cols-4">{division.applications.map((application) => <div key={application} className="border-t border-border pt-4"><Check className="h-5 w-5 text-gold" /><p className="mt-3 text-sm text-muted-foreground">{application}</p></div>)}</div></div></section>
      <section className="section"><div className="container mx-auto px-4"><div className="editorial-kicker">Technology portfolio</div><h2 className="mt-5 font-display text-3xl md:text-5xl">Products and concepts, clearly distinguished.</h2><div className="mt-10 grid gap-7 md:grid-cols-2">{projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div></div></section>
      <section className="section bg-card/35 text-center"><div className="container mx-auto px-4"><h2 className="font-display text-3xl">Have a digital product or workflow in mind?</h2><p className="mx-auto mt-4 max-w-xl text-muted-foreground">Tell us about the problem, users, budget and timeline. We will help define the appropriate next step.</p><CTALink to="/book" variant="primary" className="mt-7" iconRight={<ArrowRight className="h-4 w-4" />}>Book a consultation</CTALink></div></section>
    </>
  );
}
