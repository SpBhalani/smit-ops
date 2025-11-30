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
  Home, Mail, MessageCircle, Calendar as CalendarIcon, FileBarChart, Smartphone
} from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import dashboardImage from "@/assets/case-study-dashboard.png";

// Real Estate Agency case study images
import overviewImage from "@/assets/real-estate/overview.png";
import realtorsImage from "@/assets/real-estate/realtors.png";
import propertyImage from "@/assets/real-estate/property.png";
import crmImage from "@/assets/real-estate/crm.png";
import whatsappImage from "@/assets/real-estate/whatsapp.png";
import schedulingImage from "@/assets/real-estate/scheduling.png";
import financeImage from "@/assets/real-estate/finance.png";
import reportingImage from "@/assets/real-estate/reporting.png";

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

const RealEstateAgency = () => {
  // Business Analysis - Roles identified
  const businessRoles = [
    { role: "Realtors", responsibilities: ["Property management", "Client communication", "Appointment scheduling", "Lead follow-up"] },
    { role: "Sales Managers", responsibilities: ["Team oversight", "Pipeline management", "Performance tracking", "CRM coordination"] },
    { role: "Marketing Team", responsibilities: ["Email campaigns", "WhatsApp messaging", "Lead generation", "Client engagement"] },
    { role: "Finance Team", responsibilities: ["Financial tracking", "Transaction management", "Reporting", "Budget oversight"] },
    { role: "Operations", responsibilities: ["System administration", "Workflow optimization", "Data management"] },
    { role: "Leadership", responsibilities: ["Strategic oversight", "Performance analytics", "Business growth planning"] },
  ];

  // Processes identified and optimized
  const keyProcesses = [
    {
      process: "Realtor & Property Management",
      before: "Manual realtor tracking, scattered property information, no centralized management system",
      after: "Unified dashboard for realtor management and comprehensive property database with complete details",
      impact: "Centralized management of all realtors and properties in one place"
    },
    {
      process: "Custom CRM with Multi-Stage Tracking",
      before: "Generic CRM that doesn't fit real estate workflows, limited stage tracking, no pipeline visibility",
      after: "Custom CRM built for real estate with multiple stages, complete pipeline tracking, and workflow integration",
      impact: "CRM that matches real estate sales process with complete pipeline visibility"
    },
    {
      process: "Email Marketing",
      before: "Manual email sending, no campaign management, disconnected from CRM and client data",
      after: "Integrated email marketing system with campaign management, automation, and CRM integration",
      impact: "Streamlined email marketing with automated campaigns and client segmentation"
    },
    {
      process: "WhatsApp Integration",
      before: "Manual WhatsApp communication, no integration with CRM or client management",
      after: "Fully integrated WhatsApp system connected with CRM, enabling seamless client communication and tracking",
      impact: "Unified communication channel with complete message history and tracking"
    },
    {
      process: "Smart Appointment Scheduling",
      before: "Manual scheduling, calendar conflicts, no automated reminders, disconnected from CRM",
      after: "Smart appointment scheduling system with conflict detection, automated reminders, and CRM integration",
      impact: "Efficient appointment management with automated scheduling and reminders"
    },
    {
      process: "Finance Module & Smart Reporting",
      before: "Basic financial tracking, manual reporting, no insights or analytics",
      after: "Fully fledged finance module with smart reporting, analytics, and automated insights",
      impact: "Data-driven financial management with intelligent reporting and insights"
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
        "Analyzed business structure: Identified 6 key roles across sales, marketing, and operations",
        "Mapped all processes: Documented 12+ core business processes including realtor management, CRM, and finance",
        "Identified inefficiencies: Found manual processes, disconnected systems, and limited visibility",
        "Simplified workflows: Eliminated redundant steps and automated repetitive tasks",
        "Created optimized process list: Finalized 6 streamlined processes for real estate operations",
      ],
      deliverables: "Optimized workflow designs & clear process roadmap for real estate operations",
    },
    {
      phase: "POWER",
      weeks: "Weeks 4-14",
      icon: Rocket,
      color: "accent",
      activities: [
        "Built unified dashboard for realtor and property management",
        "Created custom CRM with multiple stages and pipeline tracking",
        "Developed integrated email marketing system with campaign management",
        "Built WhatsApp integration connected with CRM and client management",
        "Developed smart appointment scheduling with conflict detection and reminders",
        "Created fully fledged finance module with smart reporting and analytics",
        "Implemented unified dashboard with all modules accessible",
      ],
      deliverables: "Fully functional custom platform with realtor management, CRM, marketing, and finance modules",
    },
    {
      phase: "SYSTEMIZE",
      weeks: "Weeks 15-16",
      icon: Settings,
      color: "secondary",
      activities: [
        "Trained all team members across sales, marketing, and operations teams",
        "Migrated all realtor, property, client, and financial data",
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
      description: "A centralized command center providing unified access to all real estate operations. Manage realtors, properties, CRM, marketing, appointments, and finance—all in one comprehensive dashboard.",
      image: overviewImage,
      features: [
        "Unified access to all modules",
        "Real-time metrics and insights",
        "Quick navigation to all functions",
        "Complete operational visibility",
      ],
      position: "left" as const,
    },
    {
      title: "Realtor Management",
      description: "Complete realtor management system where you can track all realtor information, performance, assignments, and activities. Manage your entire realtor team from one centralized location.",
      image: realtorsImage,
      features: [
        "Realtor profiles and information",
        "Performance tracking and analytics",
        "Assignment and workload management",
        "Activity and communication history",
      ],
      position: "right" as const,
    },
    {
      title: "Property Management",
      description: "Comprehensive property database with complete property details, status tracking, and management. Keep all property information organized and accessible to your entire team.",
      image: propertyImage,
      features: [
        "Complete property database",
        "Property status and availability tracking",
        "Property details and documentation",
        "Team-wide property access",
      ],
      position: "left" as const,
    },
    {
      title: "Custom CRM with Multi-Stage Tracking",
      description: "A custom CRM built specifically for real estate workflows with multiple pipeline stages. Track leads, clients, and deals through every stage of the sales process with complete visibility.",
      image: crmImage,
      features: [
        "Custom pipeline stages for real estate",
        "Multi-stage deal tracking",
        "Client and lead management",
        "Complete sales process visibility",
      ],
      position: "right" as const,
    },
    {
      title: "WhatsApp Integration",
      description: "Fully integrated WhatsApp communication system connected with your CRM and client management. Send messages, track conversations, and manage client communication—all in one place.",
      image: whatsappImage,
      features: [
        "WhatsApp messaging integration",
        "Message history and tracking",
        "CRM and client data integration",
        "Automated messaging capabilities",
      ],
      position: "right" as const,
    },
    {
      title: "Smart Appointment Scheduling",
      description: "Intelligent appointment scheduling system with conflict detection, automated reminders, and CRM integration. Schedule appointments efficiently and never miss a meeting.",
      image: schedulingImage,
      features: [
        "Smart scheduling with conflict detection",
        "Automated appointment reminders",
        "Calendar integration and management",
        "CRM and client data connection",
      ],
      position: "left" as const,
    },
    {
      title: "Finance Module",
      description: "Fully fledged finance module with complete financial tracking, transaction management, and smart reporting. Get insights into your financial performance with intelligent analytics.",
      image: financeImage,
      features: [
        "Complete financial tracking",
        "Transaction management",
        "Revenue and expense tracking",
        "Financial reporting and analytics",
      ],
      position: "right" as const,
    },
    {
      title: "Smart Reporting",
      description: "Intelligent reporting system with automated insights, analytics, and performance metrics. Get data-driven insights into your real estate operations, sales performance, and business metrics.",
      image: reportingImage,
      features: [
        "Automated report generation",
        "Performance analytics and insights",
        "Customizable report templates",
        "Data visualization and dashboards",
      ],
      position: "left" as const,
    },
  ];

  const techSolution = {
    stack: [
      { name: "ReactJS + TypeScript", description: "Modern, fast frontend framework" },
      { name: "Node.js", description: "Robust backend runtime environment" },
      { name: "MongoDB", description: "Scalable NoSQL database" },
      { name: "Inngest", description: "Workflow automation and background jobs" },
      { name: "WhatsApp API", description: "Integrated messaging communication" },
      { name: "Email Service", description: "Email marketing and campaign management" },
      { name: "Real-time Updates", description: "Live updates across all devices and team members" },
    ],
    architecture: "Modular, integrated architecture supporting realtor management, CRM, marketing, and finance in one platform",
  };

  const resources = [
    {
      title: "Process Documentation",
      description: "Complete workflow documentation for real estate operations",
      icon: FileText,
    },
    {
      title: "User Training Materials",
      description: "Role-specific training for realtors, managers, and operations",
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
                  Real Estate
                </span>
                <span className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-semibold">
                  Agency Operations
                </span>
                <span className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-semibold">
                  Multi-Module Platform
                </span>
                <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold">
                  16 Weeks
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
                Real Estate Operations Platform: Realtors, Properties, CRM, Marketing & Finance
              </h1>

              <p className="text-xl text-muted-foreground mb-8">
                A real estate agency transformed their operations by replacing disconnected systems 
                with a unified platform. Realtor and property management, custom CRM with multi-stage 
                tracking, email marketing, WhatsApp integration, smart appointment scheduling, and 
                fully fledged finance module with smart reporting—all in one comprehensive dashboard.
              </p>

              {/* Key Metrics Quick View */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Home, value: "100%", label: "Operations Unified", color: "secondary" },
                  { icon: TrendingUp, value: "100%", label: "Pipeline Visibility", color: "secondary" },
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
                Every module designed around their optimized real estate workflows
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
                From disconnected systems to unified real estate operations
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
                        "Manual realtor and property tracking",
                        "Generic CRM that doesn't fit real estate workflows",
                        "Disconnected email marketing and WhatsApp",
                        "Manual appointment scheduling with conflicts",
                        "Basic financial tracking with limited reporting",
                        "No unified view of operations",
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
                        "Unified realtor and property management dashboard",
                        "Custom CRM with multi-stage tracking for real estate",
                        "Integrated email marketing and WhatsApp communication",
                        "Smart appointment scheduling with conflict detection",
                        "Fully fledged finance module with smart reporting",
                        "Complete unified view of all operations",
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
                A systematic approach to understanding and optimizing real estate operations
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
                  We started by analyzing the business structure across sales, marketing, and operations teams, 
                  identifying all roles and their daily responsibilities. This foundational understanding helped 
                  us map out every process in the real estate agency.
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
                  Based on the roles identified, we mapped all processes across realtor management, CRM, marketing, 
                  and operations. Then we simplified by eliminating redundant processes and automating repetitive tasks 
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
                  Modern, integrated technology built for real estate operations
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

        {/* Testimonial */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto"
            >
              <div className="bg-primary-foreground/10 backdrop-blur-sm p-12 rounded-2xl border border-primary-foreground/20">
                <Award className="w-12 h-12 text-secondary mb-6" />
                <blockquote className="text-2xl md:text-3xl italic mb-6 leading-relaxed">
                "We were using so many different tools that nothing connected. I'd have to piece together information from five different places just to understand what was happening. Now? Everything flows together seamlessly. I can see the full picture from a lead coming in, to the property showing, to closing the deal, to the financials. The insights we're getting now are things I never even knew I was missing. It's made us a much smarter business."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-primary-foreground font-bold text-xl">
                    BC
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Billy Coulis</div>
                    <div className="text-sm opacity-80">CEO - Pillar Point Properties</div>
                  </div>
                </div>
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

export default RealEstateAgency;

