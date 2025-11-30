import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  CheckCircle2, TrendingUp, Clock, Users,
  Search, Rocket, Settings, ArrowRight, FileText, BarChart3,
  Zap, Database, Calendar, Target, Award, Sparkles,
  Workflow, Shield, Layers, Cpu, AlertTriangle,
  ChevronLeft, ChevronRight, Eye,
  ClipboardList, Building2, UserCheck, CreditCard, PieChart,
  Briefcase, Filter, FileSpreadsheet, Brain, Calendar as CalendarIcon, 
  Video, Image as ImageIcon, PenTool, Share2
} from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import dashboardImage from "@/assets/case-study-dashboard.png";

// Marketing Agency case study images
import overviewImage from "@/assets/marketing-agency/overview.png";
import crmImage from "@/assets/marketing-agency/crm.png";
import leadManagementImage from "@/assets/marketing-agency/lead-management.png";
import autoLeadImage from "@/assets/marketing-agency/auto-lead.png";
import csvParserImage from "@/assets/marketing-agency/csv-parser.png";
import enrichmentImage from "@/assets/marketing-agency/enrichment.png";
import contentImage from "@/assets/marketing-agency/content.png";
import multiPlatformContentImage from "@/assets/marketing-agency/multi-platform-content.png";

// Enhanced Image Carousel Component - Image with Separate Info Box
const ImageCarousel = ({ images }: { images: Array<{ src: string; title: string; description: string; features?: string[] }> }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(nextImage, 6000);
    return () => clearInterval(interval);
  }, []);

  const currentImage = images[currentIndex];

  return (
    <div className="relative w-full max-w-7xl mx-auto">
      {/* Image Container - Natural Height */}
      <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl border-2 border-border/50 mb-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="relative"
          >
            <img
              src={currentImage.src}
              alt={currentImage.title}
              className="w-full h-auto object-contain"
            />
          </motion.div>
        </AnimatePresence>

        {/* Module Counter - Top Right */}
        <div className="absolute top-4 right-4">
          <div className="bg-background/95 backdrop-blur-md rounded-full px-4 py-2 border border-border/50 shadow-lg">
            <span className="text-sm font-semibold text-primary">
              {currentIndex + 1} / {images.length}
            </span>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-background/95 backdrop-blur-xl rounded-full border-2 border-border hover:border-secondary transition-all shadow-xl hover:scale-110 group"
          aria-label="Previous module"
        >
          <ChevronLeft className="w-5 h-5 group-hover:text-secondary transition-colors" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-background/95 backdrop-blur-xl rounded-full border-2 border-border hover:border-secondary transition-all shadow-xl hover:scale-110 group"
          aria-label="Next module"
        >
          <ChevronRight className="w-5 h-5 group-hover:text-secondary transition-colors" />
        </button>
      </div>

      {/* Info Box - Separate Below Image */}
      <motion.div
        key={`info-${currentIndex}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-card rounded-2xl p-6 md:p-8 border-2 border-border shadow-xl"
      >
        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">{currentImage.title}</h3>
        
        {/* Description */}
        <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed">
          {currentImage.description}
        </p>

        {/* Features */}
        {currentImage.features && currentImage.features.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-3">Key Features</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {currentImage.features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + i * 0.05 }}
                  className="flex items-start gap-3 p-3 bg-secondary/5 rounded-xl border border-secondary/20"
                >
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                  <span className="text-sm md:text-base text-foreground font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Dots Indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-10 bg-secondary"
                : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/60"
            }`}
            aria-label={`Go to module ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const MarketingAgency = () => {
  // Business Analysis - Roles identified
  const businessRoles = [
    { role: "Sales Team", responsibilities: ["Lead generation", "CRM management", "Client communication", "Sales pipeline tracking"] },
    { role: "Marketing Team", responsibilities: ["Content planning", "Campaign management", "Lead enrichment", "Multi-platform publishing"] },
    { role: "Content Creators", responsibilities: ["Content creation", "Shooting", "Editing", "Content status updates"] },
    { role: "Managers", responsibilities: ["Team coordination", "Content approval", "Lead oversight", "Performance monitoring"] },
    { role: "Operations", responsibilities: ["Workflow management", "Process optimization", "System administration"] },
    { role: "Leadership", responsibilities: ["Strategic oversight", "Performance analytics", "Business growth planning"] },
  ];

  // Processes identified and optimized
  const keyProcesses = [
    {
      process: "Lead Generation & Management",
      before: "Manual lead collection, scattered lead data, no automated enrichment, CSV imports done manually",
      after: "Automated lead generation, CSV parser for bulk imports, AI-powered lead enrichment, centralized lead management",
      impact: "Streamlined lead pipeline with automated processing and enrichment"
    },
    {
      process: "CRM Operations",
      before: "Generic CRM that doesn't fit workflows, manual data entry, no custom filters, disconnected from lead generation",
      after: "Custom CRM tailored to workflows, automated lead-to-CRM flow, advanced filtering, integrated with all lead sources",
      impact: "CRM that matches their exact sales process and workflow"
    },
    {
      process: "Content Planning & Collaboration",
      before: "Scattered content ideas, no team visibility, manual calendar management, platform coordination issues",
      after: "Unified content planner with team collaboration, shared content ideas, status tracking, multi-platform calendar",
      impact: "Complete team alignment on content strategy and execution"
    },
    {
      process: "Content Production Workflow",
      before: "No visibility into content status, manual coordination between shooting, editing, and publishing",
      after: "End-to-end content workflow tracking from idea to publishing, status updates, and team coordination",
      impact: "Clear visibility into content pipeline and production status"
    },
    {
      process: "Multi-Platform Content Management",
      before: "Separate calendars for each platform, no unified view, manual scheduling",
      after: "Unified calendar showing all platforms, integrated scheduling, and content distribution",
      impact: "Efficient multi-platform content management with single source of truth"
    },
  ];

  // OPS Framework phases
  const opsPhases = [
    {
      phase: "OPTIMIZE",
      weeks: "Weeks 1-3",
      icon: Search,
      color: "destructive",
      activities: [
        "Analyzed business structure: Identified 6 key roles across sales, marketing, and content teams",
        "Mapped all processes: Documented 12+ core business processes including lead gen, CRM, and content workflows",
        "Identified inefficiencies: Found manual lead processing, disconnected content planning, and workflow gaps",
        "Simplified workflows: Eliminated redundant steps and automated repetitive tasks",
        "Created optimized process list: Finalized 6 streamlined processes for daily operations",
      ],
      deliverables: "Optimized workflow designs & clear process roadmap for lead management and content operations",
    },
    {
      phase: "POWER",
      weeks: "Weeks 4-14",
      icon: Rocket,
      color: "accent",
      activities: [
        "Built custom CRM with advanced filtering and workflow integration",
        "Created automated lead generation system with CSV parser",
        "Developed AI-powered lead enrichment system",
        "Built integrated lead-to-CRM flow with automated processing",
        "Created content planner with team collaboration features",
        "Developed multi-platform content calendar with status tracking",
        "Implemented content workflow management (planning → shooting → editing → publishing)",
        "Built team collaboration workspace for content ideas and status",
      ],
      deliverables: "Fully functional custom platform with CRM, lead management, and content planning modules",
    },
    {
      phase: "SYSTEMIZE",
      weeks: "Weeks 15-16",
      icon: Settings,
      color: "secondary",
      activities: [
        "Trained all team members (20+ employees) across sales, marketing, and content teams",
        "Migrated all lead data and content planning information",
        "Created comprehensive documentation and training materials",
        "Went live with ongoing support and system refinement",
      ],
      deliverables: "Trained team + live system + complete ownership",
    },
  ];

  // Dashboard modules to showcase
  const dashboardModules = [
    {
      title: "Dashboard Overview",
      description: "A centralized command center providing real-time visibility into leads, CRM activities, content pipeline, and team performance. See everything your business needs at a glance.",
      image: overviewImage,
      features: [
        "Real-time lead pipeline metrics",
        "Content calendar overview",
        "Team activity and performance",
        "Quick access to all major functions",
      ],
      position: "left" as const,
    },
    {
      title: "Custom CRM Module",
      description: "A fully customized CRM built around their unique sales workflow. Advanced filtering, custom fields, pipeline management, and seamless integration with lead generation.",
      image: crmImage,
      features: [
        "Custom workflow and pipeline stages",
        "Advanced filtering and search capabilities",
        "Client communication history",
        "Sales activity tracking and reporting",
      ],
      position: "right" as const,
    },
    {
      title: "Auto Lead Generator",
      description: "Automated lead generation system that continuously finds and collects leads based on configured criteria. Eliminates manual lead hunting and ensures consistent lead flow.",
      image: autoLeadImage,
      features: [
        "Automated lead discovery",
        "Configurable lead criteria",
        "Continuous lead generation",
        "Integration with lead management",
      ],
      position: "left" as const,
    },
    {
      title: "CSV Lead Parser",
      description: "Bulk lead import system that parses CSV files and automatically processes leads. Handles various CSV formats and validates data before import.",
      image: csvParserImage,
      features: [
        "CSV file parsing and validation",
        "Bulk lead import",
        "Data validation and cleaning",
        "Automatic lead processing",
      ],
      position: "right" as const,
    },
    {
      title: "AI Lead Enrichment",
      description: "AI-powered system that automatically enriches leads with additional information. Enhances lead data quality and provides better context for sales teams.",
      image: enrichmentImage,
      features: [
        "AI-powered data enrichment",
        "Automatic lead scoring",
        "Enhanced lead profiles",
        "Better context for sales teams",
      ],
      position: "left" as const,
    },
    {
      title: "Lead Management System",
      description: "Complete lead lifecycle management from generation to CRM. Automated workflows, lead assignment, status tracking, and seamless integration with all lead sources.",
      image: leadManagementImage,
      features: [
        "Centralized lead management",
        "Automated lead routing",
        "Lead status tracking",
        "Integration with CRM and enrichment",
      ],
      position: "right" as const,
    },
    {
      title: "Content Planner",
      description: "Unified content planning workspace where all team members can collaborate on content ideas, plan content strategy, and track content status across all stages.",
      image: contentImage,
      features: [
        "Team collaboration on content ideas",
        "Content status tracking",
        "Content approval workflows",
        "Integration with content calendar",
      ],
      position: "left" as const,
    },
    {
      title: "Multi-Platform Content Calendar",
      description: "Daily calendar view showing content scheduled across all platforms. Visual timeline, platform-specific views, and content distribution management.",
      image: multiPlatformContentImage,
      features: [
        "Daily calendar with all platforms",
        "Platform-specific content views",
        "Content scheduling and distribution",
        "Visual timeline and planning",
      ],
      position: "right" as const,
    },

  ];

  const techSolution = {
    stack: [
      { name: "ReactJS + TypeScript", description: "Modern, fast frontend framework" },
      { name: "Node.js", description: "Robust backend runtime environment" },
      { name: "MongoDB", description: "Scalable NoSQL database" },
      { name: "Inngest", description: "Workflow automation and background jobs" },
      { name: "AI Integration", description: "Lead enrichment and intelligent processing" },
      { name: "Real-time Updates", description: "Live updates across all devices and team members" },
    ],
    architecture: "Modular, scalable architecture supporting CRM, lead management, and content operations",
  };

  const resources = [
    {
      title: "Process Documentation",
      description: "Complete workflow documentation for lead management and content operations",
      icon: FileText,
    },
    {
      title: "User Training Materials",
      description: "Role-specific training for sales, marketing, and content teams",
      icon: Users,
    },
    {
      title: "Technical Documentation",
      description: "Full system documentation and architecture details",
      icon: Database,
    },
    {
      title: "Implementation Plan",
      description: "Detailed implementation roadmap and timeline",
      icon: Calendar,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-muted/50 to-background py-20 overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 90, 0],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
            />
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-7xl mx-auto"
            >
              <div className="flex flex-wrap gap-3 mb-6">
                <span className="px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold">
                  Marketing & Sales
                </span>
                <span className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-semibold">
                  20+ Team Members
                </span>
                <span className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-semibold">
                  Daily Operations
                </span>
                <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold">
                  16 Weeks
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
                Custom CRM + Lead Management + Content Planning Platform
              </h1>

              <p className="text-xl text-muted-foreground mb-8">
                A marketing and sales business transformed their daily operations by replacing disconnected tools 
                with a unified platform. Custom CRM, automated lead generation, AI-powered enrichment, and 
                comprehensive content planning—all tailored to their unique workflows.
              </p>

              {/* Key Metrics Quick View */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Briefcase, value: "20+", label: "Team Members", color: "secondary" },
                  { icon: TrendingUp, value: "100%", label: "Process Visibility", color: "secondary" },
                  { icon: Target, value: "9", label: "Modules Integrated", color: "accent" },
                  { icon: Zap, value: "1", label: "Unified Platform", color: "accent" },
                ].map((metric, i) => {
                  const Icon = metric.icon;
                  return (
                    <motion.div
                      key={metric.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="bg-card p-4 rounded-xl border border-border"
                    >
                      <Icon 
                        className="w-6 h-6 mb-2"
                        style={{
                          color: metric.color === "accent" 
                            ? "hsl(var(--accent))" 
                            : "hsl(var(--secondary))"
                        }}
                      />
                      <div className="text-2xl font-bold text-primary">{metric.value}</div>
                      <div className="text-xs text-muted-foreground">{metric.label}</div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Combined Platform Showcase Carousel - Image First Design */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-7xl mx-auto text-center mb-12"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Eye className="w-8 h-8 text-secondary" />
                <h2 className="text-4xl md:text-5xl font-bold text-primary">
                  The Custom Platform We Built
                </h2>
              </div>
              <p className="text-lg md:text-xl text-muted-foreground">
                Every module designed around their optimized sales, marketing, and content workflows
              </p>
            </motion.div>

            <div className="max-w-7xl mx-auto">
              <ImageCarousel images={dashboardModules.map(module => ({
                src: module.image,
                title: module.title,
                description: module.description,
                features: module.features
              }))} />
            </div>
          </div>
        </section>

        {/* Before/After Comparison */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-6xl mx-auto text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                The Transformation
              </h2>
              <p className="text-xl text-muted-foreground">
                From disconnected tools to unified sales and content operations
              </p>
            </motion.div>
            
            <div className="relative w-full max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Before */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <div className="bg-destructive/10 p-8 rounded-2xl border-2 border-destructive/30">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 rounded-lg bg-destructive">
                        <AlertTriangle className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <h3 className="text-2xl font-bold text-destructive">Before</h3>
                    </div>
                    <div className="space-y-4">
                      {[
                        "Generic CRM that doesn't fit workflows",
                        "Manual lead generation and CSV imports",
                        "No lead enrichment or automated processing",
                        "Scattered content planning across tools",
                        "No team visibility on content status",
                        "Separate calendars for each platform",
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: i * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-2 h-2 rounded-full bg-destructive mt-2 flex-shrink-0" />
                          <span className="text-foreground">{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Arrow */}
                <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="p-4 bg-background rounded-full border-4 border-secondary shadow-xl"
                  >
                    <ArrowRight className="w-8 h-8 text-secondary" />
                  </motion.div>
                </div>

                {/* After */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative"
                >
                  <div className="bg-secondary/10 p-8 rounded-2xl border-2 border-secondary/30">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-3 rounded-lg bg-secondary">
                        <CheckCircle2 className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <h3 className="text-2xl font-bold text-secondary">After</h3>
                    </div>
                    <div className="space-y-4">
                      {[
                        "Custom CRM tailored to their exact workflow",
                        "Automated lead generation and CSV parsing",
                        "AI-powered lead enrichment and processing",
                        "Unified content planner with team collaboration",
                        "Complete visibility into content status and pipeline",
                        "Multi-platform calendar with unified view",
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: i * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                          <span className="text-foreground font-medium">{item}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Methodology Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-6xl mx-auto text-center mb-16"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Workflow className="w-8 h-8 text-secondary" />
                <h2 className="text-4xl md:text-5xl font-bold text-primary">
                  The Methodology: From Analysis to Solution
                </h2>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A systematic approach to understanding and optimizing sales, marketing, and content operations
              </p>
            </motion.div>

            {/* Step 1: Business Analysis */}
            <div className="max-w-7xl mx-auto space-y-16">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-card p-8 rounded-2xl border-2 border-border shadow-xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-destructive/10">
                    <Users className="w-8 h-8 text-destructive" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-primary">Step 1: Business Analysis</h3>
                    <p className="text-muted-foreground">Understanding roles and responsibilities across teams</p>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground mb-6">
                  We started by analyzing the business structure across sales, marketing, and content teams, 
                  identifying all roles and their daily responsibilities. This foundational understanding helped 
                  us map out every process in the organization.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {businessRoles.map((role, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="p-4 bg-muted/50 rounded-xl border border-border"
                    >
                      <h4 className="font-bold text-primary mb-2">{role.role}</h4>
                      <ul className="space-y-1">
                        {role.responsibilities.map((resp, j) => (
                          <li key={j} className="text-sm text-muted-foreground flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 flex-shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Step 2: Process Mapping */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-card p-8 rounded-2xl border-2 border-border shadow-xl"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-accent/10">
                    <ClipboardList className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-primary">Step 2: Process Mapping & Simplification</h3>
                    <p className="text-muted-foreground">Identifying and optimizing key processes</p>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground mb-6">
                  Based on the roles identified, we mapped all processes across sales, marketing, and content operations. 
                  Then we simplified by eliminating redundant processes and automating repetitive, manual tasks 
                  that could be handled by the system. This resulted in a clear, optimized list of processes.
                </p>
                <div className="space-y-6">
                  {keyProcesses.map((process, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                      className="p-6 bg-muted/30 rounded-xl border border-border"
                    >
                      <h4 className="font-bold text-primary mb-3 text-lg">{process.process}</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm font-semibold text-destructive mb-2">Before:</div>
                          <p className="text-sm text-muted-foreground">{process.before}</p>
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-secondary mb-2">After:</div>
                          <p className="text-sm text-muted-foreground">{process.after}</p>
                        </div>
                      </div>
                      <div className="mt-3 p-3 bg-secondary/10 rounded-lg border border-secondary/20">
                        <span className="text-sm font-medium text-secondary">Impact: {process.impact}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* OPS Framework Journey */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-6xl mx-auto text-center mb-16"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-secondary" />
                <h2 className="text-4xl md:text-5xl font-bold text-primary">
                  The OPS Framework in Action
                </h2>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                How we transformed their operations using the proven 3-phase methodology
              </p>
            </motion.div>

            <div className="max-w-7xl mx-auto space-y-12">
              {opsPhases.map((phase, index) => {
                const Icon = phase.icon;
                return (
                  <motion.div
                    key={phase.phase}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="relative"
                  >
                    {/* Connector Line */}
                    {index < opsPhases.length - 1 && (
                      <div className="hidden lg:block absolute top-20 left-1/2 w-0.5 h-full bg-gradient-to-b from-secondary/30 to-transparent -z-10" />
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                      {/* Phase Header */}
                      <div className="lg:sticky lg:top-24">
                        <div 
                          className="p-8 rounded-2xl border-2 shadow-xl"
                          style={{
                            backgroundColor: phase.color === "destructive" 
                              ? "hsl(var(--destructive)/0.1)" 
                              : phase.color === "accent"
                              ? "hsl(var(--accent)/0.1)"
                              : "hsl(var(--secondary)/0.1)",
                            borderColor: phase.color === "destructive" 
                              ? "hsl(var(--destructive)/0.3)" 
                              : phase.color === "accent"
                              ? "hsl(var(--accent)/0.3)"
                              : "hsl(var(--secondary)/0.3)"
                          }}
                        >
                          <div 
                            className="p-4 rounded-xl mb-6 inline-block"
                            style={{
                              backgroundColor: phase.color === "destructive" 
                                ? "hsl(var(--destructive))" 
                                : phase.color === "accent"
                                ? "hsl(var(--accent))"
                                : "hsl(var(--secondary))"
                            }}
                          >
                            <Icon className="w-10 h-10 text-primary-foreground" />
                          </div>
                          <div className="mb-4">
                            <span 
                              className="px-4 py-2 rounded-full text-sm font-bold text-primary-foreground"
                              style={{
                                backgroundColor: phase.color === "destructive" 
                                  ? "hsl(var(--destructive))" 
                                  : phase.color === "accent"
                                  ? "hsl(var(--accent))"
                                  : "hsl(var(--secondary))"
                              }}
                            >
                              {phase.weeks}
                            </span>
                          </div>
                          <h3 className="text-3xl font-bold text-primary mb-4">{phase.phase}</h3>
                          <p className="text-muted-foreground mb-4">{phase.deliverables}</p>
                        </div>
                      </div>

                      {/* Activities */}
                      <div className="lg:col-span-2 space-y-4">
                        {phase.activities.map((activity, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            className="flex items-start gap-4 p-6 bg-card rounded-xl border border-border hover:border-secondary transition-all"
                          >
                            <CheckCircle2 className="w-6 h-6 text-secondary flex-shrink-0 mt-0.5" />
                            <span className="text-foreground font-medium">{activity}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technical Solution */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                  Technical Solution
                </h2>
                <p className="text-xl text-muted-foreground">
                  Modern, scalable technology built for sales and content operations
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {techSolution.stack.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-card p-6 rounded-xl border-2 border-border hover:border-secondary transition-all"
                  >
                    <h4 className="font-bold text-primary mb-2">{tech.name}</h4>
                    <p className="text-sm text-muted-foreground">{tech.description}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="bg-secondary/10 p-6 rounded-xl border border-secondary/20 text-center"
              >
                <p className="text-lg font-semibold text-foreground">{techSolution.architecture}</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Resources Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-6xl mx-auto"
            >
              <div className="text-center mb-12">
                <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                  Complete Resources Delivered
                </h2>
                <p className="text-xl text-muted-foreground">
                  Everything needed for long-term success
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {resources.map((resource, index) => {
                  const Icon = resource.icon;
                  return (
                    <motion.div
                      key={resource.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      className="bg-card p-6 rounded-xl border-2 border-border hover:border-secondary transition-all text-center"
                    >
                      <div className="p-4 rounded-lg bg-secondary/10 mb-4 inline-block">
                        <Icon className="w-8 h-8 text-secondary" />
                      </div>
                      <h4 className="font-bold text-primary mb-2">{resource.title}</h4>
                      <p className="text-sm text-muted-foreground">{resource.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>


        {/* CTA Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Want Similar Results?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Book a free Operations Audit to see how the OPS Framework can transform your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-6">
                  <Link to="/contact">Book Free Operations Audit</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6">
                  <Link to="/ops-framework">Learn About OPS Framework</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MarketingAgency;

