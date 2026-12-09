import { useEffect, useState } from "react";
import { Calendar, ChevronDown, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import imiLogo from "@/assets/imi-logo.png.asset.json";

const divisionLinks = [
  { to: "/divisions/technologies", label: "IMI Technologies", detail: "Digital products and technology solutions" },
  { to: "/divisions/media", label: "IMI Media", detail: "Media production and digital communication" },
  { to: "/divisions/design", label: "IMI Design", detail: "Graphic design and visual identity" },
];
const mainLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/partnerships", label: "Partnerships" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  const navClass = ({ isActive }: { isActive: boolean }) => cn("nav-link rounded-md px-3 py-2 text-sm transition-smooth", isActive ? "text-gold" : "text-muted-foreground hover:text-foreground");

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 supports-[backdrop-filter]:backdrop-blur-xl">
      <div className="container mx-auto flex h-[72px] items-center justify-between px-4 md:h-20">
        <Link to="/" className="nav-logo flex items-center gap-3" aria-label="IMI Group home">
          <img src={imiLogo.url} alt="IMI Group logo" className="h-10 w-10 object-contain md:h-11 md:w-11" />
          <div className="leading-tight">
            <div className="font-display text-base font-semibold tracking-tight md:text-lg">IMI <span className="text-gold">Group</span></div>
            <div className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground md:text-[10px]">Technology · Media · Business Solutions</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary navigation">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>About Us</NavLink>
          <div className="group relative">
            <NavLink to="/divisions" className={({ isActive }) => cn(navClass({ isActive }), "inline-flex items-center gap-1")}>
              Our Divisions <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
            </NavLink>
            <div className="invisible absolute left-0 top-full w-80 translate-y-2 pt-3 opacity-0 transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="rounded-xl border border-border bg-popover p-2 shadow-elegant">
                {divisionLinks.map((link) => (
                  <NavLink key={link.to} to={link.to} className="block rounded-lg px-4 py-3 hover:bg-muted">
                    <span className="block text-sm font-medium">{link.label}</span>
                    <span className="mt-1 block text-xs text-muted-foreground">{link.detail}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
          {mainLinks.slice(2).map((link) => <NavLink key={link.to} to={link.to} className={navClass}>{link.label}</NavLink>)}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/book" className="hidden items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-smooth hover:bg-primary-glow md:inline-flex">
            <Calendar className="h-4 w-4" /> Book Consultation
          </Link>
          <button type="button" className="rounded-md p-2 text-foreground xl:hidden" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-menu border-t border-border bg-background xl:hidden">
          <nav className="container mx-auto flex flex-col px-4 py-4" aria-label="Mobile navigation">
            <NavLink to="/" end className={navClass}>Home</NavLink>
            <NavLink to="/about" className={navClass}>About Us</NavLink>
            <details className="rounded-md">
              <summary className="cursor-pointer rounded-md px-3 py-2 text-sm text-muted-foreground">Our Divisions</summary>
              <div className="ml-3 border-l border-border pl-2">
                <NavLink to="/divisions" className={navClass}>Divisions overview</NavLink>
                {divisionLinks.map((link) => <NavLink key={link.to} to={link.to} className={navClass}>{link.label}</NavLink>)}
              </div>
            </details>
            {mainLinks.slice(2).map((link) => <NavLink key={link.to} to={link.to} className={navClass}>{link.label}</NavLink>)}
            <Link to="/book" className="mt-3 rounded-md bg-primary px-4 py-3 text-center text-sm font-medium text-primary-foreground">Book Consultation</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
