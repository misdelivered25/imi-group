import { Helmet } from "react-helmet-async";
import { ArrowRight, Building2, Compass, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { CTALink } from "@/components/ui-bits/CTAButton";
import ScrollReveal from "@/components/visual/ScrollReveal";
import { divisionProfiles } from "@/data/divisions";
import miguelPhoto from "@/assets/miguel-hore.png.asset.json";

export default function About() {
  return (
    <>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "mainEntity": {
            "@type": "Person",
            name: "Mr Miguel Hore",
            jobTitle: "Founder and Chief Executive Officer",
            worksFor: { "@type": "Organization", name: "IMI Group", url: "https://imigroupzim.com" },
            image: `https://imigroupzim.com${miguelPhoto.url}`,
            url: "https://imigroupzim.com/about",
            description: "Founder and CEO leading IMI Group’s strategic direction across technology, media and business solutions.",
          },
        })}</script>
      </Helmet>
      <section className="section border-b border-border">
        <div className="container mx-auto px-4">
          <div className="editorial-kicker">About IMI Group</div>
          <div className="mt-7 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h1 className="max-w-4xl font-display text-4xl leading-tight md:text-6xl">A founder-led Zimbabwean group built for <span className="text-gold">ideas with impact.</span></h1>
            <p className="max-w-xl text-lg text-muted-foreground">IMI Group brings technology, creative media and graphic design together to help organisations build, communicate and grow.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <ScrollReveal><div className="editorial-kicker">Company overview</div><h2 className="mt-5 font-editorial text-4xl md:text-5xl">Three specialist divisions, one corporate standard.</h2></ScrollReveal>
          <ScrollReveal delayMs={80}>
            <p className="text-lg text-muted-foreground">IMI Group was founded by Mr Miguel Hore around a clear conviction: organisations deserve access to thoughtful technology, strong creative communication and professional design without losing the value of a coordinated business relationship.</p>
            <p className="mt-5 text-muted-foreground">Our business structure separates those responsibilities so clients can understand exactly who does what. IMI Technologies builds digital products and technology solutions. IMI Media produces content and manages digital communication and marketing. IMI Design creates graphic artwork, visual identities and design assets.</p>
            <p className="mt-5 text-muted-foreground">The group’s direction is to deepen its digital capabilities, creative portfolio and collaborative relationships while maintaining a practical focus on useful, credible work.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section bg-card/35">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              { icon: Target, title: "Our Mission", text: "To equip businesses and organisations with useful digital tools, purposeful media and distinctive design that support real growth and clearer communication." },
              { icon: Compass, title: "Our Vision", text: "To be a trusted Zimbabwean technology, media and business solutions group recognised for professional execution and relevant innovation." },
              { icon: Building2, title: "Our Values", text: "Excellence. Integrity. Curiosity. Ownership. Clear communication. Respect for every client’s purpose, audience and resources." },
            ].map((item, index) => <ScrollReveal key={item.title} delayMs={index * 60}><article className="content-card h-full border-t-2 border-gold bg-background p-7"><item.icon className="h-6 w-6 text-gold" /><h2 className="mt-5 font-display text-2xl">{item.title}</h2><p className="mt-4 text-sm text-muted-foreground">{item.text}</p></article></ScrollReveal>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container mx-auto px-4"><ScrollReveal><div className="editorial-kicker">Business structure</div><h2 className="mt-5 font-display text-3xl md:text-5xl">Clear responsibilities. Shared ambition.</h2></ScrollReveal>
          <div className="mt-10 space-y-px overflow-hidden rounded-lg border border-border bg-border">
            {divisionProfiles.map((division, index) => <Link key={division.slug} to={`/divisions/${division.slug}`} className="group grid gap-4 bg-background p-6 transition-smooth hover:bg-card md:grid-cols-[70px_0.7fr_1.3fr_30px] md:items-center"><span className="text-sm text-gold">0{index + 1}</span><h3 className="font-display text-xl">{division.name}</h3><p className="text-sm text-muted-foreground">{division.positioning}</p><ArrowRight className="hidden h-5 w-5 text-gold md:block" /></Link>)}
          </div>
        </div>
      </section>

      <section className="section bg-card/35" id="leadership">
        <div className="container mx-auto grid items-start gap-12 px-4 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <ScrollReveal><div className="image-frame aspect-[4/5] overflow-hidden rounded-xl border border-border"><img src={miguelPhoto.url} alt="Mr Miguel Hore, Founder and Chief Executive Officer of IMI Group" className="h-full w-full object-cover" /></div></ScrollReveal>
          <ScrollReveal delayMs={80}>
            <div className="editorial-kicker">Executive leadership</div>
            <h2 className="mt-5 font-editorial text-5xl md:text-7xl">Mr Miguel Hore</h2>
            <p className="mt-3 text-sm uppercase tracking-[0.16em] text-gold">Founder and Chief Executive Officer · IMI Group</p>
            <p className="mt-7 text-lg text-muted-foreground">Miguel is the entrepreneur and innovator leading IMI Group’s strategic direction across technology, media and business solutions.</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {[
                ["Founding the group", "Established IMI Group as a coordinated home for technology, media and design capabilities."],
                ["Strategic leadership", "Guides the direction, priorities and development of the group’s three divisions."],
                ["Technology and innovation", "Maintains a focused interest in digital products, practical innovation and business transformation."],
                ["Business development", "Builds relationships and opportunities that support the group’s long-term direction."],
              ].map(([title, text]) => <div key={title} className="border-t border-border pt-4"><h3 className="font-display text-base">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{text}</p></div>)}
            </div>
            <p className="mt-8 text-xs text-muted-foreground">This profile intentionally includes only approved role and leadership information; no qualifications, awards or career claims have been added.</p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section"><div className="container mx-auto px-4 text-center"><ScrollReveal variant="scale"><div className="editorial-kicker justify-center">Talk to IMI Group</div><h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl md:text-5xl">Build the next chapter with a group designed to work across disciplines.</h2><CTALink to="/contact" variant="primary" size="lg" className="mt-8" iconRight={<ArrowRight className="h-4 w-4" />}>Contact IMI Group</CTALink></ScrollReveal></div></section>
    </>
  );
}
