import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import SiteLayout from "@/components/layout/SiteLayout";
import RequireStaff from "@/components/layout/RequireStaff";
import Index from "./pages/Index";
import About from "./pages/About";
import Divisions from "./pages/Divisions";
import DivisionTechnologies from "./pages/DivisionTechnologies";
import DivisionMedia from "./pages/DivisionMedia";
import DivisionDesign from "./pages/DivisionDesign";
import Portfolio from "./pages/Portfolio";
import ProjectDetail from "./pages/ProjectDetail";
import Partnerships from "./pages/Partnerships";
import Insights from "./pages/Insights";
import InsightArticle from "./pages/InsightArticle";
import Contact from "./pages/Contact";
import Pricing from "./pages/Pricing";
import Testimonials from "./pages/Testimonials";
import Book from "./pages/Book";
import BookingConfirmation from "./pages/BookingConfirmation";
import Admin from "./pages/Admin";
import Payments from "./pages/Payments";
import Albums from "./pages/Albums";
import Categories from "./pages/Categories";
import MediaLibrary from "./pages/MediaLibrary";
import Upload from "./pages/Upload";
import AdminGallery from "./pages/AdminGallery";
import ClientPreview from "./pages/ClientPreview";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import Invoices from "./pages/workspace/Invoices";
import InvoiceEditor from "./pages/workspace/InvoiceEditor";
import Contacts from "./pages/workspace/Contacts";
import Users from "./pages/workspace/Users";
import PortfolioManager from "./pages/workspace/PortfolioManager";
import PartnershipsManager from "./pages/workspace/PartnershipsManager";
import InsightsManager from "./pages/workspace/InsightsManager";
import Enquiries from "./pages/workspace/Enquiries";
import SiteSettings from "./pages/workspace/SiteSettings";
import { AuthProvider } from "@/hooks/AuthProvider";

const queryClient = new QueryClient();
function LegacyProjectRedirect() { const { slug } = useParams(); return <Navigate to={`/portfolio/${slug || ""}`} replace />; }

export default function App() {
  return (
    <QueryClientProvider client={queryClient}><TooltipProvider><Toaster /><Sonner /><BrowserRouter><AuthProvider><Routes><Route element={<SiteLayout />}>
      <Route path="/" element={<Index />} /><Route path="/index" element={<Navigate to="/" replace />} />
      <Route path="/about" element={<About />} />
      <Route path="/divisions" element={<Divisions />} />
      <Route path="/divisions/technologies" element={<DivisionTechnologies />} />
      <Route path="/divisions/media" element={<DivisionMedia />} />
      <Route path="/divisions/design" element={<DivisionDesign />} />
      <Route path="/portfolio" element={<Portfolio />} /><Route path="/portfolio/:slug" element={<ProjectDetail />} />
      <Route path="/partnerships" element={<Partnerships />} />
      <Route path="/insights" element={<Insights />} /><Route path="/insights/:slug" element={<InsightArticle />} />
      <Route path="/contact" element={<Contact />} /><Route path="/pricing" element={<Pricing />} />
      <Route path="/testimonials" element={<Testimonials />} /><Route path="/book" element={<Book />} />
      <Route path="/book-consultation" element={<Navigate to="/book" replace />} /><Route path="/booking-confirmation" element={<BookingConfirmation />} />
      <Route path="/services" element={<Navigate to="/divisions" replace />} /><Route path="/design" element={<Navigate to="/divisions/design" replace />} />
      <Route path="/projects" element={<Navigate to="/portfolio" replace />} /><Route path="/projects/:slug" element={<LegacyProjectRedirect />} />
      <Route path="/gallery" element={<Navigate to="/portfolio" replace />} /><Route path="/gallery/:slug" element={<Navigate to="/portfolio" replace />} />
      <Route path="/projects-gallery" element={<Navigate to="/portfolio" replace />} /><Route path="/blog" element={<Navigate to="/insights" replace />} />
      <Route path="/admin" element={<Admin />} /><Route path="/admin/portfolio" element={<PortfolioManager />} />
      <Route path="/admin/partnerships" element={<PartnershipsManager />} /><Route path="/admin/insights" element={<InsightsManager />} />
      <Route path="/admin/enquiries" element={<Enquiries />} /><Route path="/admin/content" element={<SiteSettings />} />
      <Route path="/payments" element={<Payments />} /><Route path="/albums" element={<RequireStaff><Albums /></RequireStaff>} /><Route path="/categories" element={<RequireStaff><Categories /></RequireStaff>} />
      <Route path="/media-library" element={<RequireStaff><MediaLibrary /></RequireStaff>} /><Route path="/upload" element={<RequireStaff><Upload /></RequireStaff>} /><Route path="/admin/gallery" element={<RequireStaff><AdminGallery /></RequireStaff>} />
      <Route path="/admin/invoices" element={<Invoices />} /><Route path="/admin/invoices/new" element={<InvoiceEditor />} /><Route path="/admin/invoices/:id" element={<InvoiceEditor />} />
      <Route path="/admin/customers" element={<Contacts kind="invoice_customers" />} /><Route path="/admin/businesses" element={<Contacts kind="invoice_businesses" />} />
      <Route path="/admin/users" element={<Users />} /><Route path="/client-preview/:token" element={<ClientPreview />} /><Route path="/auth" element={<Auth />} />
      <Route path="*" element={<NotFound />} />
    </Route></Routes></AuthProvider></BrowserRouter></TooltipProvider></QueryClientProvider>
  );
}
