import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock, TrendingUp, Zap, Target, Store, Briefcase, Network, Home } from "lucide-react";
import dashboardImage from "@/assets/case-study-dashboard.png";
import microtekOverviewImage from "@/assets/microtek/overview.png";
import foodBrandOverviewImage from "@/assets/foodbrand/overview.png";
import marketingAgencyOverviewImage from "@/assets/marketing-agency/overview.png";
import realEstateOverviewImage from "@/assets/real-estate/overview.png";
import environmentalConsultancyOverviewImage from "@/assets/environmental-consultancy/overview.png";

const CaseStudies = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              Real Businesses. Real Results.
            </h1>
            <p className="text-xl text-muted-foreground">
              See how I've helped companies eliminate operational chaos and build systems that actually work.
            </p>
          </div>
          
          {/* Case Study Cards */}
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Case Study 1: CNC Shop */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link 
                to="/case-studies/precision-manufacturing"
                className="group block bg-card rounded-xl border border-border overflow-hidden hover-lift"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
                  {/* Image */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.01,
                      rotateY: 1,
                    }}
                    transition={{ duration: 0.4 }}
                    className="relative md:h-full overflow-hidden group bg-gradient-to-br from-primary/5 via-muted/10 to-primary/5"
                    style={{ perspective: "1000px", aspectRatio: "auto", minHeight: "100%" }}
                  >
                    <img 
                      src={microtekOverviewImage} 
                      alt="CNC Shop Unified Operations Platform"
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                      style={{ transformStyle: "preserve-3d", objectFit: "contain" }}
                    />
                    {/* Subtle gradient overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                  </motion.div>

                  {/* Content */}
                  <div className="md:h-full p-8 flex flex-col justify-between bg-card">
                    <div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-medium">
                          Manufacturing
                        </span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">
                          10+ Employees
                        </span>
                        <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                          Job Work Business
                        </span>
                      </div>

                      <h2 className="text-2xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                        From Spreadsheet Chaos to Unified Operations Platform
                      </h2>

                      <p className="text-muted-foreground mb-6">
                        A CNC job shop transformed their operations by replacing multiple spreadsheets, 
                        disconnected SaaS tools, and physical papers with a single unified dashboard. 
                        Complete order tracking, phase management, and integrated finance in one platform.
                      </p>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Clock className="w-4 h-4" />
                            <span className="text-2xl font-bold">15h+</span>
                          </div>
                          <div className="text-xs text-muted-foreground">time saved/week</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Target className="w-4 h-4" />
                            <span className="text-2xl font-bold">6</span>
                          </div>
                          <div className="text-xs text-muted-foreground">processes optimized</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-accent mb-1">
                            <Zap className="w-4 h-4" />
                            <span className="text-2xl font-bold">1</span>
                          </div>
                          <div className="text-xs text-muted-foreground">unified platform</div>
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition-all">
                      Read Full Case Study
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Case Study 2: Food Brand */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link 
                to="/case-studies/food-brand"
                className="group block bg-card rounded-xl border border-border overflow-hidden hover-lift"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
                  {/* Image */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.01,
                      rotateY: 1,
                    }}
                    transition={{ duration: 0.4 }}
                    className="relative md:h-full overflow-hidden group bg-gradient-to-br from-primary/5 via-muted/10 to-primary/5"
                    style={{ perspective: "1000px", aspectRatio: "auto", minHeight: "100%" }}
                  >
                    <img 
                      src={foodBrandOverviewImage} 
                      alt="Multi-Outlet Food Brand ERP Platform"
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                      style={{ transformStyle: "preserve-3d", objectFit: "contain" }}
                    />
                    {/* Subtle gradient overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                  </motion.div>

                  {/* Content */}
                  <div className="md:h-full p-8 flex flex-col justify-between bg-card">
                    <div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-medium">
                          Food & Beverage
                        </span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">
                          Multiple Outlets
                        </span>
                        <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                          Internal Platform
                        </span>
                      </div>

                      <h2 className="text-2xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                        Multi-Outlet Food Brand ERP Platform
                      </h2>

                      <p className="text-muted-foreground mb-6">
                        A food brand with multiple outlets transformed their operations with a unified ERP platform. 
                        Owners oversee all outlets, managers control their locations independently, and employees 
                        manage time tracking, tasks, finance, events, customers, suppliers, and more—all in one tailored system.
                      </p>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Store className="w-4 h-4" />
                            <span className="text-2xl font-bold">Multiple</span>
                          </div>
                          <div className="text-xs text-muted-foreground">outlets managed</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Target className="w-4 h-4" />
                            <span className="text-2xl font-bold">11</span>
                          </div>
                          <div className="text-xs text-muted-foreground">modules integrated</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-accent mb-1">
                            <Zap className="w-4 h-4" />
                            <span className="text-2xl font-bold">1</span>
                          </div>
                          <div className="text-xs text-muted-foreground">unified platform</div>
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition-all">
                      Read Full Case Study
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Case Study 3: Marketing Agency */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Link 
                to="/case-studies/marketing-agency"
                className="group block bg-card rounded-xl border border-border overflow-hidden hover-lift"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
                  {/* Image */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.01,
                      rotateY: 1,
                    }}
                    transition={{ duration: 0.4 }}
                    className="relative md:h-full overflow-hidden group bg-gradient-to-br from-primary/5 via-muted/10 to-primary/5"
                    style={{ perspective: "1000px", aspectRatio: "auto", minHeight: "100%" }}
                  >
                    <img 
                      src={marketingAgencyOverviewImage} 
                      alt="Custom CRM + Lead Management + Content Planning Platform"
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                      style={{ transformStyle: "preserve-3d", objectFit: "contain" }}
                    />
                    {/* Subtle gradient overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                  </motion.div>

                  {/* Content */}
                  <div className="md:h-full p-8 flex flex-col justify-between bg-card">
                    <div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-medium">
                          Marketing & Sales
                        </span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">
                          20+ Team Members
                        </span>
                        <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                          Daily Operations
                        </span>
                      </div>

                      <h2 className="text-2xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                        Custom CRM + Lead Management + Content Planning Platform
                      </h2>

                      <p className="text-muted-foreground mb-6">
                        A marketing and sales business transformed their daily operations with a unified platform. 
                        Custom CRM, automated lead generation, AI-powered enrichment, CSV parsing, and comprehensive 
                        content planning—all tailored to their unique workflows for a 20+ member team.
                      </p>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Briefcase className="w-4 h-4" />
                            <span className="text-2xl font-bold">20+</span>
                          </div>
                          <div className="text-xs text-muted-foreground">team members</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Target className="w-4 h-4" />
                            <span className="text-2xl font-bold">9</span>
                          </div>
                          <div className="text-xs text-muted-foreground">modules integrated</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-accent mb-1">
                            <Zap className="w-4 h-4" />
                            <span className="text-2xl font-bold">1</span>
                          </div>
                          <div className="text-xs text-muted-foreground">unified platform</div>
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition-all">
                      Read Full Case Study
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Case Study 4: Environmental Consultancy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Link 
                to="/case-studies/environmental-consultancy"
                className="group block bg-card rounded-xl border border-border overflow-hidden hover-lift"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
                  {/* Image */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.01,
                      rotateY: 1,
                    }}
                    transition={{ duration: 0.4 }}
                    className="relative md:h-full overflow-hidden group bg-gradient-to-br from-primary/5 via-muted/10 to-primary/5"
                    style={{ perspective: "1000px", aspectRatio: "auto", minHeight: "100%" }}
                  >
                    <img 
                      src={environmentalConsultancyOverviewImage} 
                      alt="CMS + Client Management + CRM + Accounting Platform"
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                      style={{ transformStyle: "preserve-3d", objectFit: "contain" }}
                    />
                    {/* Subtle gradient overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                  </motion.div>

                  {/* Content */}
                  <div className="md:h-full p-8 flex flex-col justify-between bg-card">
                    <div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-medium">
                          Environmental Consultancy
                        </span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">
                          Professional Services
                        </span>
                        <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                          Multi-Module Platform
                        </span>
                      </div>

                      <h2 className="text-2xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                        CMS + Client Management + CRM + Accounting Platform
                      </h2>

                      <p className="text-muted-foreground mb-6">
                        An environmental solution consultancy transformed their operations with a unified platform. 
                        CMS with website and blogs, comprehensive client management with process and certificate tracking, 
                        integrated CRM, and accounting—all in one dashboard where every team member stays on the same page.
                      </p>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Network className="w-4 h-4" />
                            <span className="text-2xl font-bold">100%</span>
                          </div>
                          <div className="text-xs text-muted-foreground">no data silos</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Target className="w-4 h-4" />
                            <span className="text-2xl font-bold">7</span>
                          </div>
                          <div className="text-xs text-muted-foreground">modules integrated</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-accent mb-1">
                            <Zap className="w-4 h-4" />
                            <span className="text-2xl font-bold">1</span>
                          </div>
                          <div className="text-xs text-muted-foreground">unified platform</div>
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition-all">
                      Read Full Case Study
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Case Study 5: Real Estate Agency */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
            >
              <Link 
                to="/case-studies/real-estate-agency"
                className="group block bg-card rounded-xl border border-border overflow-hidden hover-lift"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch">
                  {/* Image */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.01,
                      rotateY: 1,
                    }}
                    transition={{ duration: 0.4 }}
                    className="relative md:h-full overflow-hidden group bg-gradient-to-br from-primary/5 via-muted/10 to-primary/5"
                    style={{ perspective: "1000px", aspectRatio: "auto", minHeight: "100%" }}
                  >
                    <img 
                      src={realEstateOverviewImage} 
                      alt="Real Estate Operations Platform"
                      className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                      style={{ transformStyle: "preserve-3d", objectFit: "contain" }}
                    />
                    {/* Subtle gradient overlay for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                  </motion.div>

                  {/* Content */}
                  <div className="md:h-full p-8 flex flex-col justify-between bg-card">
                    <div>
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-medium">
                          Real Estate
                        </span>
                        <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-medium">
                          Agency Operations
                        </span>
                        <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium">
                          Multi-Module Platform
                        </span>
                      </div>

                      <h2 className="text-2xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                        Real Estate Operations Platform
                      </h2>

                      <p className="text-muted-foreground mb-6">
                        A real estate agency transformed their operations with a unified platform. Realtor and property 
                        management, custom CRM with multi-stage tracking, email marketing, WhatsApp integration, smart 
                        appointment scheduling, and fully fledged finance module with smart reporting—all in one dashboard.
                      </p>

                      {/* Key Metrics */}
                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Home className="w-4 h-4" />
                            <span className="text-2xl font-bold">100%</span>
                          </div>
                          <div className="text-xs text-muted-foreground">operations unified</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-secondary mb-1">
                            <Target className="w-4 h-4" />
                            <span className="text-2xl font-bold">9</span>
                          </div>
                          <div className="text-xs text-muted-foreground">modules integrated</div>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 text-accent mb-1">
                            <Zap className="w-4 h-4" />
                            <span className="text-2xl font-bold">1</span>
                          </div>
                          <div className="text-xs text-muted-foreground">unified platform</div>
                        </div>
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="flex items-center gap-2 text-secondary font-medium group-hover:gap-3 transition-all">
                      Read Full Case Study
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudies;
