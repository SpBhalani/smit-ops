import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, TrendingUp, ExternalLink, Award, Target, Zap, Store, Briefcase, Network, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import dashboardImage from "@/assets/case-study-dashboard.png";
import microtekOverviewImage from "@/assets/microtek/overview.png";
import foodBrandOverviewImage from "@/assets/foodbrand/overview.png";
import marketingAgencyOverviewImage from "@/assets/marketing-agency/overview.png";
import realEstateOverviewImage from "@/assets/real-estate/overview.png";
import environmentalConsultancyOverviewImage from "@/assets/environmental-consultancy/overview.png";

interface CaseStudy {
  id: string;
  title: string;
  company: string;
  industry: string;
  size: string;
  description: string;
  metrics: {
    icon: any;
    value: string;
    label: string;
    color: string;
  }[];
  image: string;
  link: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: "precision-manufacturing",
    title: "From Spreadsheet Chaos to Unified Operations Platform",
    company: "CNC Job Shop",
    industry: "Manufacturing",
    size: "10+ Employees",
    description: "A CNC job shop transformed their operations by replacing multiple spreadsheets, disconnected SaaS tools, and physical papers with a single unified dashboard. Complete order tracking, phase management, and integrated finance in one platform.",
    metrics: [
      { icon: Clock, value: "15h+", label: "time saved/week", color: "text-secondary" },
      { icon: Target, value: "6", label: "processes optimized", color: "text-secondary" },
      { icon: Zap, value: "1", label: "unified platform", color: "text-accent" },
    ],
    image: microtekOverviewImage,
    link: "/case-studies/precision-manufacturing",
  },
  {
    id: "food-brand",
    title: "Multi-Outlet Food Brand ERP Platform",
    company: "Food Brand",
    industry: "Food & Beverage",
    size: "Multiple Outlets",
    description: "A food brand with multiple outlets transformed their operations with a unified ERP platform. Owners oversee all outlets, managers control their locations independently, and employees manage time tracking, tasks, finance, events, customers, suppliers, and more—all in one tailored system.",
    metrics: [
      { icon: Store, value: "Multiple", label: "outlets managed", color: "text-secondary" },
      { icon: Target, value: "11", label: "modules integrated", color: "text-secondary" },
      { icon: Zap, value: "1", label: "unified platform", color: "text-accent" },
    ],
    image: foodBrandOverviewImage,
    link: "/case-studies/food-brand",
  },
  {
    id: "marketing-agency",
    title: "Custom CRM + Lead Management + Content Planning Platform",
    company: "Marketing Agency",
    industry: "Marketing & Sales",
    size: "20+ Team Members",
    description: "A marketing and sales business transformed their daily operations with a unified platform. Custom CRM, automated lead generation, AI-powered enrichment, CSV parsing, and comprehensive content planning—all tailored to their unique workflows for a 20+ member team.",
    metrics: [
      { icon: Briefcase, value: "20+", label: "team members", color: "text-secondary" },
      { icon: Target, value: "9", label: "modules integrated", color: "text-secondary" },
      { icon: Zap, value: "1", label: "unified platform", color: "text-accent" },
    ],
    image: marketingAgencyOverviewImage,
    link: "/case-studies/marketing-agency",
  },
  {
    id: "environmental-consultancy",
    title: "CMS + Client Management + CRM + Accounting Platform",
    company: "Environmental Consultancy",
    industry: "Professional Services",
    size: "Multi-Module Platform",
    description: "An environmental solution consultancy transformed their operations with a unified platform. CMS with website and blogs, comprehensive client management with process and certificate tracking, integrated CRM, and accounting—all in one dashboard where every team member stays on the same page.",
    metrics: [
      { icon: Network, value: "100%", label: "no data silos", color: "text-secondary" },
      { icon: Target, value: "7", label: "modules integrated", color: "text-secondary" },
      { icon: Zap, value: "1", label: "unified platform", color: "text-accent" },
    ],
    image: environmentalConsultancyOverviewImage,
    link: "/case-studies/environmental-consultancy",
  },
  {
    id: "real-estate-agency",
    title: "Real Estate Operations Platform",
    company: "Real Estate Agency",
    industry: "Real Estate",
    size: "Agency Operations",
    description: "A real estate agency transformed their operations with a unified platform. Realtor and property management, custom CRM with multi-stage tracking, email marketing, WhatsApp integration, smart appointment scheduling, and fully fledged finance module with smart reporting—all in one dashboard.",
    metrics: [
      { icon: Home, value: "100%", label: "operations unified", color: "text-secondary" },
      { icon: Target, value: "9", label: "modules integrated", color: "text-secondary" },
      { icon: Zap, value: "1", label: "unified platform", color: "text-accent" },
    ],
    image: realEstateOverviewImage,
    link: "/case-studies/real-estate-agency",
  },
];

export const CaseStudiesCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Auto-rotate carousel
  useEffect(() => {
    if (caseStudies.length <= 1) return;
    
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % caseStudies.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
    }),
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      if (newDirection === 1) {
        return (prev + 1) % caseStudies.length;
      } else {
        return prev === 0 ? caseStudies.length - 1 : prev - 1;
      }
    });
  };

  if (caseStudies.length === 0) return null;

  return (
    <section className="relative py-20 bg-background overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-accent/15 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="inline-block mb-4"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-secondary/20 rounded-full blur-xl" />
              <Award className="w-16 h-16 text-secondary relative z-10" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Real Businesses.{" "}
            <span className="text-secondary">Real Results.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how I've helped companies eliminate operational chaos and build systems that actually work.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 400, damping: 40 },
                  opacity: { duration: 0.2 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);

                  if (swipe < -swipeConfidenceThreshold) {
                    paginate(1);
                  } else if (swipe > swipeConfidenceThreshold) {
                    paginate(-1);
                  }
                }}
                className="cursor-grab active:cursor-grabbing w-full"
              >
                <Link
                  to={caseStudies[currentIndex].link}
                  className="group block bg-card rounded-2xl border-2 border-border overflow-hidden hover:border-secondary transition-all duration-300 shadow-xl hover:shadow-2xl"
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
                      <motion.img
                        src={caseStudies[currentIndex].image}
                        alt={caseStudies[currentIndex].title}
                        className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                        style={{ transformStyle: "preserve-3d", objectFit: "contain" }}
                      />
                      
                      {/* Badge overlay */}
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                        <span className="px-3 py-1.5 bg-secondary/95 text-secondary-foreground rounded-full text-xs font-semibold backdrop-blur-md shadow-xl border border-secondary/20">
                          {caseStudies[currentIndex].industry}
                        </span>
                        <span className="px-3 py-1.5 bg-accent/95 text-accent-foreground rounded-full text-xs font-semibold backdrop-blur-md shadow-xl border border-accent/20">
                          {caseStudies[currentIndex].size}
                        </span>
                      </div>
                      
                      {/* Subtle gradient overlay for depth */}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      
                      {/* Shine effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                    </motion.div>

                    {/* Content */}
                    <div className="md:h-full p-8 md:p-12 flex flex-col justify-between bg-card">
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4 group-hover:text-secondary transition-colors">
                          {caseStudies[currentIndex].title}
                        </h3>

                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {caseStudies[currentIndex].description}
                        </p>

                        {/* Key Metrics */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                          {caseStudies[currentIndex].metrics.map((metric, index) => {
                            const Icon = metric.icon;
                            return (
                              <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="text-center p-3 bg-muted/50 rounded-lg border border-border group-hover:border-secondary/50 transition-colors"
                              >
                                <div className={`flex items-center justify-center gap-1 ${metric.color} mb-1`}>
                                  <Icon className="w-4 h-4" />
                                  <span className="text-xl font-bold">{metric.value}</span>
                                </div>
                                <div className="text-xs text-muted-foreground">{metric.label}</div>
                              </motion.div>
                            );
                          })}
                        </div>
                      </div>

                      {/* CTA */}
                      <div className="flex items-center gap-2 text-secondary font-semibold group-hover:gap-3 transition-all">
                        Read Full Case Study
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            {caseStudies.length > 1 && (
              <>
                <button
                  onClick={() => paginate(-1)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-background/80 backdrop-blur-sm rounded-full border border-border hover:border-secondary transition-all shadow-lg hover:scale-110"
                  aria-label="Previous case study"
                >
                  <ArrowRight className="w-5 h-5 rotate-180" />
                </button>
                <button
                  onClick={() => paginate(1)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-background/80 backdrop-blur-sm rounded-full border border-border hover:border-secondary transition-all shadow-lg hover:scale-110"
                  aria-label="Next case study"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Dots indicator */}
            {caseStudies.length > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {caseStudies.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentIndex ? 1 : -1);
                      setCurrentIndex(index);
                    }}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex
                        ? "w-8 bg-secondary"
                        : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                    }`}
                    aria-label={`Go to case study ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* View All CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mt-12"
          >
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 group">
              <Link to="/case-studies" className="flex items-center gap-2">
                View All Case Studies
                <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

