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
  Store, MapPin, Bell, MessageSquare, Gift, ShoppingCart
} from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import dashboardImage from "@/assets/case-study-dashboard.png";

// Food Brand case study images
import overviewImage from "@/assets/foodbrand/overview.png";
import outletImage from "@/assets/foodbrand/outlet.png";
import timeImage from "@/assets/foodbrand/time.png";
import taskImage from "@/assets/foodbrand/task.png";
import financeImage from "@/assets/foodbrand/finance.png";
import customerImage from "@/assets/foodbrand/customer.png";
import supplierImage from "@/assets/foodbrand/supplier.png";
import employeeImage from "@/assets/foodbrand/employee.png";
import voucherImage from "@/assets/foodbrand/voucher.png";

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

const FoodBrand = () => {
  // Business Analysis - Roles identified
  const businessRoles = [
    { role: "Owners/Stakeholders", responsibilities: ["Multi-outlet oversight", "Financial monitoring", "Strategic decisions", "Cross-outlet analytics"] },
    { role: "Outlet Managers", responsibilities: ["Store operations", "Team management", "Daily reporting", "Outlet-specific tasks"] },
    { role: "Employees", responsibilities: ["Time tracking", "Task completion", "Expense entry", "Customer service"] },
    { role: "Finance Team", responsibilities: ["Financial oversight", "Expense approval", "Revenue tracking", "Multi-outlet reporting"] },
    { role: "HR/Admin", responsibilities: ["Employee management", "Scheduling", "Task assignment", "Performance tracking"] },
    { role: "Operations", responsibilities: ["Supplier management", "Inventory coordination", "Event planning", "Service provision"] },
  ];

  // Processes identified and optimized
  const keyProcesses = [
    {
      process: "Multi-Outlet Management",
      before: "Separate systems for each outlet, no unified view, manual coordination between locations",
      after: "Outlet-based system with unified dashboard for owners, separate management for each location",
      impact: "Complete visibility across all outlets while maintaining location independence"
    },
    {
      process: "Employee Time Tracking",
      before: "Manual time sheets, paper-based attendance, no real-time tracking",
      after: "Digital time tracking module with automated attendance and real-time monitoring",
      impact: "Accurate time tracking with automated payroll calculations"
    },
    {
      process: "Task Management & Assignment",
      before: "Verbal task assignments, no tracking, tasks get lost or forgotten",
      after: "Permission-based task assignment system where tasks are visible only to assigned employees",
      impact: "Clear task ownership and accountability with proper visibility controls"
    },
    {
      process: "Financial Management",
      before: "Separate expense tracking, manual income recording, disconnected financial data",
      after: "Integrated finance module where employees can add income and expenses with proper approval workflows",
      impact: "Real-time financial tracking with employee-level contribution"
    },
    {
      process: "Customer & Supplier Management",
      before: "Scattered customer data, supplier information in different places, no centralized tracking",
      after: "Unified customer and supplier modules with complete relationship tracking",
      impact: "Complete relationship management with historical data"
    },
    {
      process: "Events & Service Provision",
      before: "Manual event planning, no service tracking, disconnected from operations",
      after: "Dedicated events module with service provision tracking and customer integration",
      impact: "Streamlined event management with service delivery tracking"
    },
    {
      process: "Feedback & Voucher Systems",
      before: "No structured feedback collection, manual voucher management, no analytics",
      after: "Integrated feedback system and automated voucher management with analytics",
      impact: "Customer engagement tracking and promotional campaign management"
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
        "Analyzed business structure: Identified 6 key roles across multiple outlets",
        "Mapped all processes: Documented 15+ core business processes across all outlets",
        "Identified inefficiencies: Found redundant processes and manual coordination bottlenecks",
        "Simplified workflows: Eliminated redundant steps and automated repetitive tasks",
        "Created optimized process list: Finalized 7 streamlined processes for multi-outlet operations",
      ],
      deliverables: "Optimized workflow designs & clear process roadmap for multi-outlet management",
    },
    {
      phase: "POWER",
      weeks: "Weeks 4-14",
      icon: Rocket,
      color: "accent",
      activities: [
        "Built outlet-based system architecture with location separation",
        "Created multi-level access: Owners view all outlets, managers manage their own",
        "Developed employee management with time tracking and task assignment",
        "Built integrated finance module with employee expense entry capabilities",
        "Created events, customer, and supplier management modules",
        "Implemented feedback system and voucher management",
        "Built comprehensive dashboard with multi-outlet analytics",
      ],
      deliverables: "Fully functional ERP platform tailored to multi-outlet food brand operations",
    },
    {
      phase: "SYSTEMIZE",
      weeks: "Weeks 15-16",
      icon: Settings,
      color: "secondary",
      activities: [
        "Trained all stakeholders, managers, and employees across all outlets",
        "Migrated all historical data from multiple systems",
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
      description: "A centralized command center for owners and stakeholders to view all outlets at a glance. Real-time metrics, performance indicators, and cross-outlet analytics in one unified view.",
      image: overviewImage,
      features: [
        "Multi-outlet performance dashboard",
        "Real-time metrics across all locations",
        "Cross-outlet comparison and analytics",
        "Quick access to all major functions",
      ],
      position: "left" as const,
    },
    {
      title: "Outlet Management System",
      description: "Each outlet operates independently with its own system. Managers have complete control over their location while owners can view and compare all outlets from a single dashboard.",
      image: outletImage,
      features: [
        "Location-based system separation",
        "Manager-level outlet control",
        "Owner/stakeholder multi-outlet view",
        "Outlet-specific analytics and reporting",
      ],
      position: "right" as const,
    },
    {
      title: "Time Tracking Module",
      description: "Comprehensive time tracking system with automated attendance, real-time monitoring, and integration with payroll. Employees can clock in/out, and managers can track attendance across their outlet.",
      image: timeImage,
      features: [
        "Digital clock in/out system",
        "Real-time attendance monitoring",
        "Automated time calculations",
        "Integration with payroll and reporting",
      ],
      position: "left" as const,
    },
    {
      title: "Task Management System",
      description: "Permission-based task assignment where users can assign tasks to specific employees. Tasks are visible only to assigned employees, ensuring clear ownership and accountability.",
      image: taskImage,
      features: [
        "Permission-based task assignment",
        "Task visibility control (assigned employees only)",
        "Task status tracking and updates",
        "Priority and deadline management",
      ],
      position: "right" as const,
    },
    {
      title: "Finance Module",
      description: "Integrated financial management where employees can add income and expenses. Complete financial tracking with approval workflows, revenue monitoring, and comprehensive reporting.",
      image: financeImage,
      features: [
        "Employee-level income and expense entry",
        "Approval workflow for financial transactions",
        "Real-time revenue and expense tracking",
        "Multi-outlet financial reporting",
      ],
      position: "left" as const,
    },
    {
      title: "Customer Management",
      description: "Comprehensive customer relationship management with complete history, preferences, and interaction tracking. Integrated with feedback and voucher systems.",
      image: customerImage,
      features: [
        "Complete customer profiles and history",
        "Customer preference tracking",
        "Interaction and service history",
        "Integration with feedback and vouchers",
      ],
      position: "left" as const,
    },
    {
      title: "Supplier Management",
      description: "Complete supplier relationship management with order tracking, payment management, and performance monitoring. Streamlined procurement and vendor coordination.",
      image: supplierImage,
      features: [
        "Supplier profiles and contact management",
        "Order and delivery tracking",
        "Payment and invoice management",
        "Supplier performance analytics",
      ],
      position: "right" as const,
    },
    {
      title: "Employee Management",
      description: "Complete employee lifecycle management with profiles, roles, permissions, and performance tracking. Integrated with time tracking and task management.",
      image: employeeImage,
      features: [
        "Employee profiles and role management",
        "Permission and access control",
        "Performance tracking and analytics",
        "Integration with time and task modules",
      ],
      position: "left" as const,
    },
    {
      title: "Voucher System",
      description: "Complete voucher management system for promotional campaigns, customer rewards, and discount tracking. Integration with customer management and analytics.",
      image: voucherImage,
      features: [
        "Voucher creation and management",
        "Campaign tracking and analytics",
        "Redemption tracking and reporting",
        "Customer integration and history",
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
      { name: "Role-Based Access", description: "Multi-level permission system" },
      { name: "Real-time Updates", description: "Live updates across all devices and outlets" },
    ],
    architecture: "Modular, scalable architecture supporting multiple outlets with independent data separation",
  };

  const resources = [
    {
      title: "Process Documentation",
      description: "Complete workflow documentation for every optimized process across all outlets",
      icon: FileText,
    },
    {
      title: "User Training Materials",
      description: "Role-specific training materials for owners, managers, and employees",
      icon: Users,
    },
    {
      title: "Technical Documentation",
      description: "Full system documentation and multi-outlet architecture details",
      icon: Database,
    },
    {
      title: "Implementation Plan",
      description: "Detailed implementation roadmap and timeline for multi-outlet rollout",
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
                  Food & Beverage
                </span>
                <span className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-semibold">
                  Multiple Outlets
                </span>
                <span className="px-4 py-2 bg-muted text-muted-foreground rounded-full text-sm font-semibold">
                  Internal Platform
                </span>
                <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold">
                  16 Weeks
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
                Multi-Outlet Food Brand ERP Platform
              </h1>

              <p className="text-xl text-muted-foreground mb-8">
                A food brand with multiple outlets transformed their operations by replacing scattered systems 
                with a unified ERP platform. Owners can oversee all outlets, managers control their locations independently, 
                and employees manage their daily tasks—all in one tailored system.
              </p>

              {/* Key Metrics Quick View */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Store, value: "Multiple", label: "Outlets Managed", color: "secondary" },
                  { icon: TrendingUp, value: "100%", label: "Process Visibility", color: "secondary" },
                  { icon: Target, value: "11", label: "Modules Integrated", color: "accent" },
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
                Every module designed around their optimized multi-outlet workflows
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
                From scattered systems to unified multi-outlet operations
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
                        "Separate systems for each outlet with no coordination",
                        "Manual time tracking with paper sheets",
                        "No centralized task management or assignment",
                        "Scattered financial data across multiple tools",
                        "No unified view for owners/stakeholders",
                        "Manual customer and supplier tracking",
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
                        "Unified platform with outlet-based separation",
                        "Digital time tracking with real-time monitoring",
                        "Permission-based task assignment system",
                        "Integrated finance module with employee entry",
                        "Multi-outlet dashboard for owners/stakeholders",
                        "Complete customer, supplier, and employee management",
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
                A systematic approach to understanding and optimizing multi-outlet operations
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
                    <p className="text-muted-foreground">Understanding roles and responsibilities across outlets</p>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground mb-6">
                  We started by analyzing the business structure across all outlets, identifying all roles and their responsibilities. 
                  This foundational understanding helped us map out every process in the multi-outlet organization.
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
                    <p className="text-muted-foreground">Identifying and optimizing key processes across outlets</p>
                  </div>
                </div>
                <p className="text-lg text-muted-foreground mb-6">
                  Based on the roles identified, we mapped all processes across all outlets. 
                  Then we simplified by eliminating redundant processes and automating repetitive, manual tasks 
                  that could be handled by the system. This resulted in a clear, optimized list of processes for multi-outlet management.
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
                How we transformed their multi-outlet operations using the proven 3-phase methodology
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
                  Modern, scalable technology built for multi-outlet growth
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
                  Everything needed for long-term success across all outlets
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

export default FoodBrand;

