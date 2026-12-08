import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Camera, Megaphone, Play, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { CTALink } from "@/components/ui-bits/CTAButton";
import ProjectCard from "@/components/content/ProjectCard";
import { divisionBySlug } from "@/data/divisions";
import { useSiteContent } from "@/hooks/useSiteContent";

const division = divisionBySlug("media")!;

export default function DivisionMedia() {
  const { content } = useSiteContent("division-media", { mission: division.mission });
  const { data: projects = [] } = useQuery({ queryKey: ["division-projects", "media"], queryFn: async () => { const { data, error } = await supabase.from("projects").select("*").eq("published", true).eq("division", "IMI Media").order("sort_order"); if (error) throw error; return data; } });
  return (
    <>
      <section className="relative min-h-[70svh] overflow-hidden border-b border-border"><img src={division.image} alt={division.imageAlt} className="absolute inset-0 h-full w-full object-cover opacity-45" /><div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" /><div className="container relative mx-auto flex min-h-[70svh] items-center px-4 py-20"><div className="max-w-3xl"><div className="editorial-kicker">IMI Media</div><h1 className="mt-6 font-editorial text-5xl leading-tight md:text-7xl">Stories people can see, hear and remember.</h1><p className="mt-6 max-w-xl text-lg text-muted-foreground">{division.positioning}</p><CTALink to="/contact?service=IMI%20Media" variant="primary" className="mt-8" iconRight={<ArrowRight className="h-4 w-4" />}>Plan a media project</CTALink></div></div><Play className="absolute bottom-8 right-8 h-12 w-12 text-gold" /></section>
      <section className="section"><div className="container mx-auto px-4"><div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]"><div><div className="editorial-kicker">Production & communication</div><h2 className="mt-5 font-editorial text-4xl">{content.mission}</h2></div><div className="grid gap-8 sm:grid-cols-2">{division.services.map((service, index) => <div key={service} className="border-t border-border pt-4"><span className="text-xs text-gold">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-2 font-display text-lg">{service}</h3></div>)}</div></div></div></section>
      <section className="bg-card/35 py-16"><div className="container mx-auto grid gap-6 px-4 md:grid-cols-3">{[[Camera, "Capture", "Photography and video built around the subject, audience and intended channel."], [Megaphone, "Communicate", "Campaigns and social communication with a clear message and purpose."], [Users, "Connect", "Content designed to help organisations build recognition and audience trust."]].map(([Icon, title, text]) => { const I = Icon as typeof Camera; return <article key={title as string} className="rounded-lg border border-border bg-background p-6"><I className="h-6 w-6 text-gold" /><h2 className="mt-4 font-display text-xl">{title as string}</h2><p className="mt-3 text-sm text-muted-foreground">{text as string}</p></article>; })}</div></section>
      <section className="section"><div className="container mx-auto px-4"><div className="editorial-kicker">Media showcase</div><h2 className="mt-5 font-editorial text-4xl md:text-6xl">Production work, presented with context.</h2>{projects.length ? <div className="mt-10 grid gap-7 md:grid-cols-2">{projects.map((project) => <ProjectCard key={project.id} project={project} featured />)}</div> : <div className="mt-10 border-y border-border py-8"><p className="max-w-2xl text-muted-foreground">Approved photography, video stills and campaign previews will be added here. Stock imagery is not presented as completed IMI Media client work.</p></div>}</div></section>
      <section className="section border-t border-border"><div className="container mx-auto px-4 text-center"><h2 className="font-display text-3xl">Need a shoot, campaign or content programme?</h2><p className="mx-auto mt-4 max-w-xl text-muted-foreground">Share your audience, channels, timeline and production needs with IMI Media.</p><CTALink to="/contact?service=IMI%20Media" variant="primary" className="mt-7" iconRight={<ArrowRight className="h-4 w-4" />}>Enquire with IMI Media</CTALink></div></section>
    </>
  );
}
