import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { FloatingCTA } from "@/components/FloatingCTA";
import { ScrollToTop } from "@/components/ScrollToTop";
import { MetaPixel } from "@/components/MetaPixel";
import { Clarity } from "@/components/Clarity";
import Index from "./pages/Index";
import Services from "./pages/Services";
import CaseStudies from "./pages/CaseStudies";
import PrecisionManufacturing from "./pages/case-study/PrecisionManufacturing";
import FoodBrand from "./pages/case-study/FoodBrand";
import MarketingAgency from "./pages/case-study/MarketingAgency";
import EnvironmentalConsultancy from "./pages/case-study/EnvironmentalConsultancy";
import RealEstateAgency from "./pages/case-study/RealEstateAgency";
import OPSFrameworkPage from "./pages/OPSFrameworkPage";
import Newsletter from "./pages/Newsletter";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <MetaPixel />
        <Clarity />
        <ScrollToTop />
        <FloatingCTA />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/case-studies/precision-manufacturing" element={<PrecisionManufacturing />} />
          <Route path="/case-studies/food-brand" element={<FoodBrand />} />
          <Route path="/case-studies/marketing-agency" element={<MarketingAgency />} />
          <Route path="/case-studies/environmental-consultancy" element={<EnvironmentalConsultancy />} />
          <Route path="/case-studies/real-estate-agency" element={<RealEstateAgency />} />
          <Route path="/ops-framework" element={<OPSFrameworkPage />} />
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
