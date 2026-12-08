import { Quote } from "lucide-react";
import { CTALink } from "@/components/ui-bits/CTAButton";

export default function Testimonials() {
  return <section className="section"><div className="container-tight text-center"><Quote className="mx-auto h-8 w-8 text-gold" /><div className="editorial-kicker mt-6 justify-center">Client perspectives</div><h1 className="mt-5 font-editorial text-4xl md:text-6xl">Verified client testimonials will appear here.</h1><p className="mx-auto mt-6 max-w-2xl text-muted-foreground">Previous demonstration quotations and sample organisation names have been removed. IMI Group will publish testimonials only after their wording and attribution are approved.</p><CTALink to="/portfolio" variant="outline" className="mt-8">Explore verified work instead</CTALink></div></section>;
}
