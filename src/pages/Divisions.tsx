import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/visual/ScrollReveal";
import ContentImage from "@/components/content/ContentImage";
import { CTALink } from "@/components/ui-bits/CTAButton";
import { divisionProfiles } from "@/data/divisions";

export default function Divisions() {
  return (
    <>
      <section className="section border-b border-border"><div className="container mx-auto px-4"><div className="editorial-kicker">Our Divisions</div><h1 className="mt-6 max-w-4xl font-display text-4xl md:text-6xl">Three disciplines. <span className="text-gold">One coordinated group.</span></h1><p className="mt-6 max-w-2xl text-lg text-muted-foreground">Each IMI division has a clear responsibility, a dedicated body of work and a shared commitment to professional delivery.</p></div></section>
      <section className="section"><div className="container mx-auto space-y-20 px-4">
        {divisionProfiles.map((division, index) => <ScrollReveal key={division.slug}><article className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-14 ${index % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
          <div className="image-frame aspect-[16/11] rounded-xl border border-border"><ContentImage src={division.image} alt={division.imageAlt} className="h-full w-full object-cover" /></div>
          <div><div className="text-sm text-gold">0{index + 1} / IMI {division.shortName}</div><h2 className="mt-4 font-editorial text-4xl md:text-6xl">{division.name}</h2><p className="mt-5 text-lg text-muted-foreground">{division.positioning}</p><p className="mt-4 text-sm text-muted-foreground">{division.mission}</p><Link to={`/divisions/${division.slug}`} className="mt-7 inline-flex items-center gap-2 text-sm text-gold">Explore {division.name} <ArrowRight className="h-4 w-4" /></Link></div>
        </article></ScrollReveal>)}
      </div></section>
      <section className="border-y border-border bg-card/35 py-16"><div className="container mx-auto px-4"><h2 className="font-display text-2xl">How the responsibilities differ</h2><div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">{[["IMI Technologies", "Builds digital products and technology solutions."], ["IMI Media", "Produces media content and manages communication and marketing."], ["IMI Design", "Creates graphic artwork, visual identities and design assets."]].map(([name, text]) => <div key={name} className="bg-background p-6"><h3 className="font-display text-lg">{name}</h3><p className="mt-3 text-sm text-muted-foreground">{text}</p></div>)}</div></div></section>
      <section className="section text-center"><div className="container mx-auto px-4"><h2 className="font-display text-3xl">Not sure which division fits?</h2><p className="mx-auto mt-4 max-w-xl text-muted-foreground">Describe your goal and we will route your enquiry to the appropriate team.</p><CTALink to="/contact" variant="primary" className="mt-7" iconRight={<ArrowRight className="h-4 w-4" />}>Start an enquiry</CTALink></div></section>
    </>
  );
}
