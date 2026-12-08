import type { CSSProperties } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight, Camera, Cpu, ExternalLink, MessageCircle, Palette } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { CTALink } from "@/components/ui-bits/CTAButton";
import ScrollReveal from "@/components/visual/ScrollReveal";
import CountUp from "@/components/visual/CountUp";
import ContentImage from "@/components/content/ContentImage";
import { divisionProfiles, PIXIESET_PORTFOLIO } from "@/data/divisions";
import { getProjectImage, getProjectImageAlt, formatPublishedDate, PROJECT_KIND_LABELS } from "@/lib/content";
import { useSiteContent } from "@/hooks/useSiteContent";
import { services } from "@/data/site";
import moonAsset from "@/assets/imi-corporate-moon.webp.asset.json";
import miguelPhoto from "@/assets/miguel-hore.png.asset.json";

const particles = [
  [8, 18, 6, 0], [18, 72, 8, -2], [28, 34, 7, -4], [38, 84, 9, -1], [48, 12, 6, -3], [58, 68, 8, -5],
  [66, 24, 7, -2], [74, 88, 9, -4], [82, 16, 6, -1], [90, 62, 8, -3], [94, 30, 7, -5], [12, 48, 8, -2],
];
const divisionIcons = { technologies: Cpu, media: Camera, design: Palette };

export default function Home() {
  const { content: hero } = useSiteContent("homepage", { headline: "Engineering Ideas. Creating Impact.", description: "IMI Group brings technology, creative media and graphic design together to help organisations build, communicate and grow." });
  const { data: featuredProjects = [] } = useQuery({
    queryKey: ["home-featured-projects"],
    queryFn: async () => {
      const { data, error } = await supabase.from("projects").select("*").eq("published", true).eq("featured", true).order("sort_order").limit(6);
      if (error) throw error;
      return data;
    },
  });
  const { data: partners = [] } = useQuery({
    queryKey: ["home-partners"],
    queryFn: async () => {
      const { data, error } = await supabase.from("partnerships").select("*").eq("status", "published").eq("featured", true).order("sort_order").limit(4);
      if (error) throw error;
      return data;
    },
  });
  const { data: articles = [] } = useQuery({
    queryKey: ["home-insights"],
    queryFn: async () => {
      const { data, error } = await supabase.from("insights_articles").select("*").eq("status", "published").order("published_at", { ascending: false }).limit(3);
      if (error) throw error;
      return data;
    },
  });
  const [headlineLead, ...headlineRest] = hero.headline.split(". ");

  return (
    <>
      <section className="corporate-hero">
        <img src={moonAsset.url} alt="" aria-hidden="true" className="planet-visual" />
        <svg className="orbit-system" viewBox="0 0 1000 600" aria-hidden="true"><ellipse cx="500" cy="300" rx="480" ry="190" /><ellipse cx="500" cy="300" rx="430" ry="250" /></svg>
        <div aria-hidden="true">{particles.map(([x, y, duration, delay], index) => <span key={index} className="hero-particle" style={{ "--particle-x": `${x}%`, "--particle-y": `${y}%`, "--particle-duration": `${duration}s`, "--particle-delay": `${delay}s` } as CSSProperties} />)}</div>
        <div className="container relative mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="editorial-kicker">Zimbabwe · Founder-led · Three divisions</div>
            <h1 className="mt-7 font-display text-[clamp(2.8rem,7vw,6.6rem)] leading-[0.98] tracking-[-0.055em]">
              {headlineLead}. {headlineRest.length > 0 && <span className="text-gold">{headlineRest.join(". ")}</span>}
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-xl">{hero.description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CTALink to="/divisions" variant="primary" size="lg" iconRight={<ArrowRight className="h-4 w-4" />}>Explore Our Solutions</CTALink>
              <CTALink to="/portfolio" variant="outline" size="lg" iconRight={<ArrowUpRight className="h-4 w-4" />}>View Our Portfolio</CTALink>
            </div>
            <div className="mt-12 grid max-w-xl grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
              {[{ end: 3, suffix: "", label: "Divisions" }, { end: 4, suffix: "", label: "Verified partners" }, { end: services.length, suffix: "+", label: "Service areas" }].map((stat) => (
                <div key={stat.label} className="bg-background/90 px-4 py-5 backdrop-blur-sm">
                  <div className="font-display text-2xl text-gold md:text-3xl"><CountUp end={stat.end} suffix={stat.suffix} /></div>
                  <div className="mt-2 text-[9px] uppercase tracking-[0.18em] text-muted-foreground md:text-[10px]">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="technical-rule" />

      <section className="section">
        <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <ScrollReveal><div className="editorial-kicker">The group</div><h2 className="mt-5 font-editorial text-4xl leading-tight md:text-6xl">One group. Three complementary capabilities.</h2></ScrollReveal>
          <ScrollReveal delayMs={80}>
            <p className="text-lg leading-relaxed text-muted-foreground">IMI Group is a Zimbabwean technology, media and business solutions company founded and led by Mr Miguel Hore. Our structure brings three disciplines together without blurring what each one does best.</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {["Technologies builds digital products", "Media produces content and communication", "Design creates visual identities and artwork"].map((text, index) => <div key={text} className="border-t border-border pt-4 text-sm"><span className="text-gold">0{index + 1}</span><p className="mt-3 text-muted-foreground">{text}</p></div>)}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section bg-card/35">
        <div className="container mx-auto px-4">
          <ScrollReveal><div className="editorial-kicker">Our divisions</div><div className="mt-5 flex flex-wrap items-end justify-between gap-5"><h2 className="max-w-2xl font-display text-3xl md:text-5xl">Specialist teams. A consistent IMI standard.</h2><Link to="/divisions" className="inline-flex items-center gap-2 text-sm text-gold">Compare the divisions <ArrowRight className="h-4 w-4" /></Link></div></ScrollReveal>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {divisionProfiles.map((division, index) => {
              const Icon = divisionIcons[division.slug];
              return (
                <ScrollReveal key={division.slug} delayMs={index * 70}>
                  <Link to={`/divisions/${division.slug}`} className="content-card group block h-full overflow-hidden rounded-xl">
                    <div className="image-frame aspect-[4/3]"><ContentImage src={division.image} alt={division.imageAlt} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" /><Icon className="absolute bottom-5 left-5 h-7 w-7 text-gold" /></div>
                    <div className="p-6"><div className="text-xs text-gold">0{index + 1} / {division.shortName}</div><h3 className="mt-3 font-display text-2xl">{division.name}</h3><p className="mt-3 text-sm text-muted-foreground">{division.positioning}</p><span className="mt-6 inline-flex items-center gap-2 text-sm text-foreground">Explore division <ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" /></span></div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-4">
          <ScrollReveal><div className="editorial-kicker">Selected portfolio</div><div className="mt-5 flex flex-wrap items-end justify-between gap-5"><h2 className="max-w-2xl font-editorial text-4xl md:text-6xl">Work with a clear purpose and category.</h2><CTALink to="/portfolio" variant="outline" iconRight={<ArrowRight className="h-4 w-4" />}>Full portfolio</CTALink></div></ScrollReveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ScrollReveal key={project.id} delayMs={Math.min(index * 50, 150)}>
                <Link to={`/portfolio/${project.slug}`} className="group block">
                  <div className="image-frame aspect-[4/3] rounded-lg border border-border"><ContentImage src={getProjectImage(project)} alt={getProjectImageAlt(project)} className="h-full w-full object-cover" /></div>
                  <div className="mt-4 flex items-start justify-between gap-4"><div><div className="text-[10px] uppercase tracking-[0.18em] text-gold">{project.project_type} · {PROJECT_KIND_LABELS[project.project_kind]}</div><h3 className="mt-2 font-display text-xl">{project.name}</h3><p className="mt-2 text-sm text-muted-foreground">{project.summary || project.description}</p></div><ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-gold" /></div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <a href={PIXIESET_PORTFOLIO} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold">View the complete IMI Design × CUT CEOs gallery <ExternalLink className="h-4 w-4" /></a>
        </div>
      </section>

      <section className="border-y border-border bg-card/30 py-16">
        <div className="container mx-auto px-4"><ScrollReveal><div className="editorial-kicker">Verified partnerships</div><div className="mt-8 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]"><h2 className="font-display text-3xl">Collaboration is part of how we build.</h2><div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">{partners.map((partner) => <Link to="/partnerships" key={partner.id} className="bg-background px-6 py-7 transition-smooth hover:bg-card"><span className="font-display text-lg">{partner.name}</span><span className="mt-2 block text-xs text-muted-foreground">Verified partner</span></Link>)}</div></div></ScrollReveal></div>
      </section>

      <section className="section">
        <div className="container mx-auto px-4"><ScrollReveal><div className="editorial-kicker">IMI Insights</div><div className="mt-5 flex flex-wrap items-end justify-between gap-5"><h2 className="font-editorial text-4xl md:text-6xl">Ideas for building, communicating and growing.</h2><Link to="/insights" className="inline-flex items-center gap-2 text-sm text-gold">Explore Insights <ArrowRight className="h-4 w-4" /></Link></div></ScrollReveal>
          {articles.length ? <div className="mt-12 grid gap-6 md:grid-cols-3">{articles.map((article) => <Link to={`/insights/${article.slug}`} key={article.id} className="content-card block rounded-xl p-6"><div className="text-xs text-gold">{article.category} · {formatPublishedDate(article.published_at)}</div><h3 className="mt-4 font-display text-2xl">{article.title}</h3><p className="mt-3 text-sm text-muted-foreground">{article.excerpt}</p></Link>)}</div> : <div className="mt-10 border-y border-border py-8"><p className="max-w-2xl text-muted-foreground">The editorial desk is being prepared. Published business, technology, media and design articles will appear here—without placeholder stories presented as company news.</p></div>}
        </div>
      </section>

      <section className="section bg-card/35">
        <div className="container mx-auto grid items-center gap-10 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <ScrollReveal><div className="image-frame mx-auto aspect-[4/5] max-w-md rounded-xl border border-border"><img src={miguelPhoto.url} alt="Mr Miguel Hore, Founder and Chief Executive Officer of IMI Group" className="h-full w-full object-cover" loading="lazy" /></div></ScrollReveal>
          <ScrollReveal delayMs={80}><div className="editorial-kicker">Founder & Chief Executive Officer</div><h2 className="mt-5 font-editorial text-5xl md:text-7xl">Mr Miguel Hore</h2><p className="mt-6 max-w-2xl text-lg text-muted-foreground">Miguel founded IMI Group and leads its strategic direction across technology, media and business solutions, with a focus on innovation, business development and digital transformation.</p><CTALink to="/about" variant="outline" className="mt-8" iconRight={<ArrowRight className="h-4 w-4" />}>Meet the leadership and company</CTALink></ScrollReveal>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-4"><ScrollReveal><div className="relative overflow-hidden rounded-xl border border-border bg-card p-8 md:p-14"><div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-primary/10 to-transparent" /><div className="relative max-w-3xl"><div className="editorial-kicker">Work with IMI Group</div><h2 className="mt-5 font-display text-3xl md:text-5xl">Bring us the idea, the challenge or the ambition.</h2><p className="mt-5 text-muted-foreground md:text-lg">We welcome project, institutional and partnership enquiries from organisations in Zimbabwe and beyond.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><CTALink to="/contact" variant="primary" size="lg" iconRight={<ArrowRight className="h-4 w-4" />}>Send an enquiry</CTALink><CTALink href="https://wa.me/message/VJEAZTDJ3XBBG1" target="_blank" variant="whatsapp" size="lg" iconLeft={<MessageCircle className="h-4 w-4" />}>Chat on WhatsApp</CTALink></div></div></div></ScrollReveal></div>
      </section>
    </>
  );
}
