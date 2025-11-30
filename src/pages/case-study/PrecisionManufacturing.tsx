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
  ClipboardList, Building2, UserCheck, CreditCard, PieChart
} from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import dashboardImage from "@/assets/case-study-dashboard.png";
import workflowImage from "@/assets/workflow-transformation.png";

// Microtek case study images
import overviewImage from "@/assets/microtek/overview.png";
import orderTrackingImage from "@/assets/microtek/Order.png";
import phaseTrackingImage from "@/assets/microtek/Phase.png";
import financeImage from "@/assets/microtek/finance.png";
import roleAccessImage from "@/assets/microtek/role.png";
import hrImage from "@/assets/microtek/hr.png";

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

const PrecisionManufacturing = () => {
  // Business Analysis - Roles identified
  const businessRoles = [
    { role: "Owner/Manager", responsibilities: ["Order approval", "Financial oversight", "Strategic planning"] },
    { role: "Sales Team", responsibilities: ["Customer communication", "Quote generation", "Order intake"] },
    { role: "Production Manager", responsibilities: ["Job scheduling", "Resource allocation", "Quality control"] },
    { role: "Machine Operators", responsibilities: ["Job execution", "Progress updates", "Material tracking"] },
    { role: "Accounting", responsibilities: ["Invoice generation", "Payment tracking", "Financial reporting"] },
    { role: "HR/Admin", responsibilities: ["Employee management", "Attendance tracking", "Payroll coordination"] },
  ];

  // Processes identified and optimized
  const keyProcesses = [
    {
      process: "Order Intake & Quoting",
      before: "Manual email communication, spreadsheet-based quote calculations",
      after: "Automated order entry with instant quote generation",
      impact: "Reduced quote time from hours to minutes"
    },
    {
      process: "Order Status Tracking",
      before: "Multiple spreadsheets, phone calls, and physical paper tracking",
      after: "Real-time dashboard showing order status at every phase",
      impact: "Eliminated status confusion and communication delays"
    },
    {
      process: "Phase Management",
      before: "Manual phase updates, no visibility into who's working on what",
      after: "Automated phase tracking with assigned team members and progress indicators",
      impact: "Complete visibility into production pipeline"
    },
    {
      process: "Financial Management",
      before: "Separate accounting software, manual data entry, disconnected from operations",
      after: "Integrated finance module with automatic invoice generation and payment tracking",
      impact: "Unified financial view with operational data"
    },
    {
      process: "Employee Management",
      before: "Physical attendance sheets, manual payroll calculations",
      after: "Digital employee management with role-based access and automated tracking",
      impact: "Streamlined HR operations with role-based permissions"
    },
    {
      process: "Reporting & Analytics",
      before: "Manual report generation from multiple sources",
      after: "Automated dashboards with real-time insights and custom reports",
      impact: "Data-driven decision making with instant access to key metrics"
    },
  ];

  // OPS Framework phases
  const opsPhases = [
    {
      phase: "OPTIMIZE",
      weeks: "Weeks 1-2",
      icon: Search,
      color: "destructive",
      activities: [
        "Analyzed business structure: Identified 6 key roles and their responsibilities",
        "Mapped all processes: Documented 12+ core business processes",
        "Identified inefficiencies: Found redundant processes and manual bottlenecks",
        "Simplified workflows: Eliminated redundant steps and automated repetitive tasks",
        "Created optimized process list: Finalized 6 streamlined processes",
      ],
      deliverables: "Optimized workflow designs & clear process roadmap",
    },
    {
      phase: "POWER",
      weeks: "Weeks 3-10",
      icon: Rocket,
      color: "accent",
      activities: [
        "Built unified order tracking system with real-time status updates",
        "Created phase management module with team assignment capabilities",
        "Developed integrated finance module with automated invoicing",
        "Implemented role-based access control for secure data access",
        "Built employee management system with HR capabilities",
        "Created comprehensive dashboard with analytics and reporting",
      ],
      deliverables: "Fully functional custom platform tailored to optimized processes",
    },
    {
      phase: "SYSTEMIZE",
      weeks: "Weeks 11-12",
      icon: Settings,
      color: "secondary",
      activities: [
        "Trained entire team (10+ employees) on new platform",
        "Migrated all historical data from spreadsheets and SaaS tools",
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
      description: "A centralized command center providing real-time visibility into all operations. See order status, production progress, financial metrics, and team activity at a glance.",
      image: overviewImage,
      features: [
        "Real-time order status across all phases",
        "Key performance indicators and metrics",
        "Upcoming deadlines and priority alerts",
        "Quick access to all major functions",
      ],
      position: "left" as const,
    },
    {
      title: "Order Tracking Module",
      description: "Complete order lifecycle management from intake to delivery. Track every order's status, assigned team members, and progress through each phase.",
      image: orderTrackingImage,
      features: [
        "Centralized order management system",
        "Real-time status updates and notifications",
        "Customer communication history",
        "Order history and search functionality",
      ],
      position: "right" as const,
    },
    {
      title: "Phase Tracking Module",
      description: "Detailed phase management showing who's working on what, current progress, and next steps. Eliminate confusion about order status and team assignments.",
      image: phaseTrackingImage,
      features: [
        "Visual phase progression tracking",
        "Team member assignment and workload visibility",
        "Automated phase transition notifications",
        "Progress indicators and completion tracking",
      ],
      position: "left" as const,
    },
    {
      title: "Finance Module",
      description: "Integrated financial management with automated invoicing, payment tracking, and comprehensive reporting. All financial data connected to operational activities.",
      image: financeImage,
      features: [
        "Automated invoice generation",
        "Payment tracking and reconciliation",
        "Financial reporting and analytics",
        "Integration with operational data",
      ],
      position: "right" as const,
    },
    {
      title: "Role-Based Access Control",
      description: "Secure, permission-based access ensuring each team member sees only what they need. Owner, manager, operator, and admin roles with appropriate access levels.",
      image: roleAccessImage,
      features: [
        "Customizable role permissions",
        "Secure data access by role",
        "Audit trail for all actions",
        "Flexible permission management",
      ],
      position: "left" as const,
    },
    {
      title: "HR & Employee Management",
      description: "Complete employee management system with attendance tracking, role management, and team organization. All HR functions integrated into the platform.",
      image: hrImage,
      features: [
        "Employee profile management",
        "Attendance and time tracking",
        "Role and permission assignment",
        "Team organization and structure",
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
      { name: "Role-Based Access", description: "Secure permission system" },
      { name: "Real-time Updates", description: "Live updates across all devices" },
    ],
    architecture: "Modular, scalable architecture that grows with the business",
  };

  const resources = [
    {
      title: "Process Documentation",
      description: "Complete workflow documentation for every optimized process",
      icon: FileText,
    },
    {
      title: "User Training Materials",
      description: "Video tutorials and step-by-step guides for all team members",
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
                  Manufacturing
                </span>
                <span className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-semibold">
                  10+ Employees
                </span>
                <span className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-semibold">
                  Job Work Business
                </span>
                <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold">
                  12 Weeks
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
                From Spreadsheet Chaos to Unified Operations Platform
              </h1>

              <p className="text-xl text-muted-foreground mb-8">
                A CNC job shop transformed their operations by replacing multiple spreadsheets, 
                disconnected SaaS tools, and physical papers with a single unified dashboard. 
                See how the OPS Framework eliminated inefficiencies and optimized their entire workflow.
              </p>

              {/* Key Metrics Quick View */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Clock, value: "15h+", label: "Time Saved/Week", color: "secondary" },
                  { icon: TrendingUp, value: "100%", label: "Process Visibility", color: "secondary" },
                  { icon: Target, value: "6", label: "Processes Optimized", color: "accent" },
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
                Every module designed around their optimized processes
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
                From operational chaos to streamlined efficiency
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
                        "Multiple Excel spreadsheets with version control issues",
                        "2-3 disconnected SaaS tools requiring manual data entry",
                        "Physical papers and sticky notes for tracking",
                        "No real-time visibility into order status",
                        "Hours spent on manual admin tasks weekly",
                        "Data scattered across different systems",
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
                        "One unified platform replacing all tools",
                        "Real-time order tracking and status updates",
                        "All data in one place with instant access",
                        "Complete visibility into every order and phase",
                        "Automated workflows eliminating manual tasks",
                        "Role-based access for secure, organized operations",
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
                <Workflow className="w-8 h-8 text-secondary" />
                <h2 className="text-4xl md:text-5xl font-bold text-primary">
                  The Methodology: From Analysis to Solution
                </h2>
              </div>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A systematic approach to understanding and optimizing business operations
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
                    <p className="text-muted-foreground">Understanding roles and responsibilities</p>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground mb-6">
                  We started by analyzing the business from scratch, identifying all roles and their responsibilities. 
                  This foundational understanding helped us map out every process in the organization.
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
                  Based on the roles identified, we mapped all processes they were performing. 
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
        <section className="py-20 bg-muted/30">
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
                  Modern, scalable technology built for growth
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
        <section className="py-20 bg-background">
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
                "Honestly, I didn't realize how much time we were wasting until Smit showed us. We were juggling spreadsheets, multiple apps, and paper records, it was chaos. But now I can see exactly where every order stands at any moment. It's like we finally have control of our business. Smit understood our needs and provided a solution that has transformed our operations."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-primary-foreground font-bold text-xl">
                    PK
                      </div>
                      <div>
                    <div className="font-semibold text-lg">Pankaj Khokhani</div>
                    <div className="text-sm opacity-80">Founder - Microtek CNC</div>
                    </div>
                  </div>
                </div>
              </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-muted/30">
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

export default PrecisionManufacturing;
