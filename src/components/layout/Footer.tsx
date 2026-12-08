import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import imiLogo from "@/assets/imi-logo.png.asset.json";

const footerLinks = [
  { to: "/about", label: "About IMI Group" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/partnerships", label: "Our Partnerships" },
  { to: "/insights", label: "IMI Insights" },
  { to: "/pricing", label: "Services & Pricing" },
  { to: "/book", label: "Book a Consultation" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-background">
      <div className="container mx-auto grid gap-12 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <img src={imiLogo.url} alt="IMI Group logo" className="h-12 w-12 object-contain" />
            <span className="font-display text-xl font-semibold">IMI <span className="text-gold">Group</span></span>
          </Link>
          <p className="mt-5 text-sm text-muted-foreground">Technology, Media & Business Solutions Group.</p>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">A founder-led Zimbabwean group bringing digital products, creative media and graphic design together.</p>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Our Divisions</h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li><Link to="/divisions/technologies" className="hover:text-foreground">IMI Technologies</Link></li>
            <li><Link to="/divisions/media" className="hover:text-foreground">IMI Media</Link></li>
            <li><Link to="/divisions/design" className="hover:text-foreground">IMI Design</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Company</h2>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {footerLinks.map((link) => <li key={link.to}><Link to={link.to} className="hover:text-foreground">{link.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Start a conversation</h2>
          <p className="mt-5 text-sm text-muted-foreground">Use our secure enquiry form for projects, partnerships and general business.</p>
          <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm text-foreground hover:text-gold">Contact IMI Group <ArrowUpRight className="h-4 w-4" /></Link>
          <a href="https://wa.me/message/VJEAZTDJ3XBBG1" target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><MessageCircle className="h-4 w-4 text-gold" /> WhatsApp +263 78 569 3657</a>
          <p className="mt-5 text-sm text-muted-foreground">imigroupzim.com · Zimbabwe</p>
        </div>
      </div>
      <div className="border-t border-border px-4 py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} IMI Group. Inquire. Motivate. Inspire.</div>
    </footer>
  );
}
