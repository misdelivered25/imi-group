import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import AIChatbot from "./AIChatbot";
import ScrollProgress from "@/components/visual/ScrollProgress";

export const SITE_URL = "https://imigroupzim.com";
const seoMap: Record<string, { title: string; description: string }> = {
  "/": { title: "IMI Group Zimbabwe | Miguel Hore, Founder and CEO", description: "IMI Group is a Zimbabwean technology, media and business solutions company founded and led by Mr Miguel Hore. Through IMI Technologies, IMI Media and IMI Design, the group delivers technology, creative and business solutions." },
  "/about": { title: "About IMI Group & Miguel Hore | Zimbabwe", description: "Discover IMI Group’s vision, values, three divisions and the leadership of Founder and CEO Mr Miguel Hore." },
  "/divisions": { title: "Our Divisions | IMI Technologies, Media & Design", description: "Explore IMI Group’s three divisions: technology development, media production and marketing, and graphic design and visual identity." },
  "/divisions/technologies": { title: "IMI Technologies | Software & Web Development Zimbabwe", description: "Software, websites, mobile apps, AI, cybersecurity and digital transformation from IMI Technologies in Zimbabwe." },
  "/divisions/media": { title: "IMI Media | Photography & Digital Marketing Zimbabwe", description: "Photography, videography, social media management, content creation and digital campaigns from IMI Media." },
  "/divisions/design": { title: "IMI Design | Graphic & Logo Design Zimbabwe", description: "Graphic design, logo design, brand identity, rebranding and print-ready artwork from IMI Design in Zimbabwe." },
  "/portfolio": { title: "Portfolio | IMI Group Zimbabwe", description: "Explore verified IMI Group graphic design, digital campaign, website, technology and media work, with concepts clearly labelled." },
  "/partnerships": { title: "Partnerships & Collaborations | IMI Group Zimbabwe", description: "Explore IMI Group’s approved project showcases, creative engagements and administrator-verified relationships, or send a partnership enquiry." },
  "/insights": { title: "IMI Insights | Technology, Business, Media & Design", description: "Business knowledge, technology developments, creative thinking and company updates from IMI Group Zimbabwe." },
  "/contact": { title: "Contact IMI Group | Business Enquiries Zimbabwe", description: "Contact IMI Group about technology, media, graphic design, partnerships or general business enquiries." },
  "/pricing": { title: "Services & Pricing | IMI Group Zimbabwe", description: "Explore IMI Group service packages and use the AI project advisor to find a tailored combination of services." },
  "/book": { title: "Book a Consultation | IMI Group", description: "Tell IMI Group about your project goals and book a consultation with the appropriate division." },
};
const privatePrefixes = ["/admin", "/auth", "/upload", "/media-library", "/client-preview", "/booking-confirmation"];

export default function SiteLayout() {
  const { pathname } = useLocation();
  const seo = seoMap[pathname] ?? (pathname.startsWith("/portfolio/") ? { title: "Project Showcase | IMI Group", description: "A selected IMI Group project showcase." } : pathname.startsWith("/insights/") ? { title: "IMI Insights Article | IMI Group", description: "An article from IMI Group." } : { title: "IMI Group Zimbabwe", description: "Technology, Media & Business Solutions Group." });
  const canonical = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
  const noIndex = privatePrefixes.some((prefix) => pathname.startsWith(prefix));
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content={pathname.startsWith("/insights/") ? "article" : "website"} />
        {noIndex && <meta name="robots" content="noindex,nofollow" />}
      </Helmet>
      <ScrollProgress />
      <Navbar />
      <main className="min-h-[70vh]"><div key={pathname} className="page-transition"><Outlet /></div></main>
      <Footer />
      <WhatsAppButton />
      <AIChatbot />
    </div>
  );
}
