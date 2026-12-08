import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import ContentImage from "@/components/content/ContentImage";
import ScrollReveal from "@/components/visual/ScrollReveal";
import { Input } from "@/components/ui/input";
import { formatPublishedDate, INSIGHT_CATEGORIES } from "@/lib/content";

export default function Insights() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { data: articles = [], isPending } = useQuery({ queryKey: ["public-insights"], queryFn: async () => { const { data, error } = await supabase.from("insights_articles").select("*").eq("status", "published").order("published_at", { ascending: false }); if (error) throw error; return data; } });
  const filtered = useMemo(() => articles.filter((article) => (category === "All" || article.category === category) && `${article.title} ${article.excerpt} ${article.author_name}`.toLowerCase().includes(search.toLowerCase())), [articles, category, search]);
  return (
    <>
      <section className="section border-b border-border"><div className="container mx-auto px-4"><div className="editorial-kicker">IMI Insights</div><div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"><h1 className="font-editorial text-5xl md:text-7xl">Business knowledge, creative thinking and <em className="text-gold">company perspective.</em></h1><p className="text-lg text-muted-foreground">Technology, business, media, design, innovation and company news from IMI Group Zimbabwe.</p></div></div></section>
      <section className="section"><div className="container mx-auto px-4"><ScrollReveal variant="fade"><div className="flex flex-col gap-5 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between"><div className="flex flex-wrap gap-2">{["All", ...INSIGHT_CATEGORIES].map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-md border px-3 py-2 text-xs transition-smooth ${category === item ? "border-gold bg-gold text-secondary-foreground" : "border-border text-muted-foreground hover:-translate-y-0.5 hover:text-foreground"}`}>{item}</button>)}</div><label className="relative block lg:w-72"><span className="sr-only">Search Insights</span><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search articles" className="pl-9" /></label></div></ScrollReveal>
        {isPending ? <p className="py-16 text-center text-muted-foreground">Loading articles…</p> : filtered.length ? <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">{filtered.map((article, index) => <ScrollReveal key={article.id} delayMs={(index % 3) * 70} variant="scale"><Link to={`/insights/${article.slug}`} className="project-card group block h-full">{article.featured_image_url ? <div className="image-frame aspect-[16/10] rounded-lg border border-border"><ContentImage src={article.featured_image_url} alt={article.featured_image_alt || article.title} className="h-full w-full object-cover" /></div> : <div className="aspect-[16/10] rounded-lg border border-border bg-card p-6 transition-colors group-hover:border-gold/50"><span className="font-editorial text-4xl text-gold">IMI</span><span className="mt-8 block text-xs uppercase tracking-[0.2em] text-muted-foreground">IMI Insights · {article.category}</span></div>}<div className="mt-4 text-xs text-gold">{article.category} · {formatPublishedDate(article.published_at)}</div><h2 className="mt-3 font-display text-2xl transition-colors group-hover:text-gold">{article.title}</h2><p className="mt-3 text-sm text-muted-foreground">{article.excerpt}</p><div className="mt-4 flex items-center justify-between text-xs text-muted-foreground"><span>By {article.author_name}</span><ArrowRight className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" /></div></Link></ScrollReveal>)}</div> : <div className="mt-10 border-y border-border py-12"><h2 className="font-display text-2xl">{articles.length ? "No matching articles" : "The editorial desk is being prepared"}</h2><p className="mt-3 max-w-2xl text-muted-foreground">{articles.length ? "Try another category or search term." : "Published articles will appear here with real authors, dates and useful subject matter. No sample stories are presented as company news."}</p></div>}
      </div></section>
    </>
  );
}
