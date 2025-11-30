import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/home/Hero";
import { Problem } from "@/components/home/Problem";
import { Solution } from "@/components/home/Solution";
import { Testimonials } from "@/components/home/Testimonials";
import { CaseStudiesCarousel } from "@/components/home/CaseStudiesCarousel";
import { OPSFramework } from "@/components/home/OPSFramework";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { Outcomes } from "@/components/home/Outcomes";
import { FinalCTA } from "@/components/home/FinalCTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Testimonials />
        <CaseStudiesCarousel />
        <OPSFramework />
        <NewsletterSection />
        <Outcomes />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
