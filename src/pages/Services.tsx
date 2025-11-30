import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search, Rocket, Settings, ArrowRight, CheckCircle2,
  Zap, Workflow, Database, Shield, Brain, Code, BarChart3,
  Users, FileText, Target, Sparkles, Layers, Cpu, Link2,
  TrendingUp, Clock, DollarSign, Award
} from "lucide-react";

interface Service {
  icon: any;
  title: string;
  description: string;
  features: string[];
  deliverables: string[];
  timeline: string;
  color: string;
  highlight?: string;
}

const services: Service[] = [
  {
    icon: Workflow,
    title: "Full Digital Transformation",
    description: "Complete end-to-end transformation of your operations using the proven OPS Framework. From process optimization to custom platform development to team adoption—everything you need to eliminate chaos and scale efficiently.",
    features: [
      "Complete process audit and optimization",
      "Custom unified platform development",
      "Full team training and documentation",
      "Ongoing support and maintenance",
      "Complete ownership of solution",
      "AI-powered workflows and automation",
    ],
    deliverables: [
      "Process optimization report",
      "Custom unified platform",
      "Complete documentation",
      "Trained team",
      "Ongoing support plan",
      "Source code ownership",
    ],
    timeline: "10-12 weeks",
    color: "secondary",
    highlight: "Most Popular",
  },
  {
    icon: Code,
    title: "Custom Tech Solutions",
    description: "Build custom software solutions tailored to your specific business needs. Web applications, mobile-responsive platforms, API integrations, and scalable systems that fit your exact workflow.",
    features: [
      "Custom web applications",
      "Mobile-responsive design",
      "API integrations",
      "Real-time data synchronization",
      "Scalable architecture",
      "Cloud deployment",
    ],
    deliverables: [
      "Fully functional custom software",
      "Source code and documentation",
      "Deployment and hosting setup",
      "User training materials",
      "Technical support",
      "Maintenance plan",
    ],
    timeline: "6-12 weeks",
    color: "accent",
  },
  {
    icon: Zap,
    title: "Automation & Integration",
    description: "Automate repetitive tasks and integrate disconnected systems. Connect your tools, eliminate manual work, create seamless workflows, and unify your data into a single source of truth.",
    features: [
      "Workflow automation",
      "System integrations",
      "API development",
      "Data synchronization",
      "AI-powered automation",
      "Data migration and unification",
    ],
    deliverables: [
      "Automated workflows",
      "System integrations",
      "Integration documentation",
      "Unified data platform",
      "Training and support",
      "Maintenance plan",
    ],
    timeline: "4-8 weeks",
    color: "secondary",
  },
  {
    icon: Search,
    title: "Process Optimization & Strategy",
    description: "Deep dive into your operations to identify bottlenecks, inefficiencies, and opportunities. Get a clear roadmap for optimization and digital transformation strategy.",
    features: [
      "Complete process mapping",
      "Bottleneck identification",
      "Workflow redesign",
      "Efficiency analysis",
      "Implementation roadmap",
      "ROI projections",
    ],
    deliverables: [
      "Process audit report",
      "Optimization recommendations",
      "Redesigned workflow designs",
      "Implementation plan",
      "ROI projections",
      "Digital transformation strategy",
    ],
    timeline: "2-4 weeks",
    color: "destructive",
  },
];

const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
  const Icon = service.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="relative bg-card rounded-2xl border-2 border-border hover:border-secondary transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden group"
    >
      {/* Highlight Badge */}
      {service.highlight && (
        <div className="absolute top-6 right-6 z-10">
          <div className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-bold shadow-lg">
            {service.highlight}
          </div>
        </div>
      )}

      {/* Header with Gradient */}
      <div 
        className="relative p-8 pb-6"
        style={{
          background: `linear-gradient(135deg, ${
            service.color === "destructive" 
              ? "hsl(var(--destructive)/0.15)" 
              : service.color === "accent"
              ? "hsl(var(--accent)/0.15)"
              : "hsl(var(--secondary)/0.15)"
          } 0%, transparent 100%)`
        }}
      >
        <div className="flex items-start gap-4 mb-6">
          <div 
            className="p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform"
            style={{
              backgroundColor: service.color === "destructive" 
                ? "hsl(var(--destructive))" 
                : service.color === "accent"
                ? "hsl(var(--accent))"
                : "hsl(var(--secondary))"
            }}
          >
            <Icon className="w-8 h-8 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
              {service.title}
            </h3>
            <p className="text-muted-foreground leading-relaxed text-sm">
              {service.description}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 pt-6 space-y-6">
        {/* Features */}
        <div>
          <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-secondary" />
            What's Included
          </h4>
          <ul className="space-y-3">
            {service.features.map((feature, i) => (
              <motion.li 
                key={i} 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 + i * 0.05 }}
                className="flex items-start gap-3 text-sm text-muted-foreground"
              >
                <div 
                  className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                  style={{
                    backgroundColor: service.color === "destructive" 
                      ? "hsl(var(--destructive))" 
                      : service.color === "accent"
                      ? "hsl(var(--accent))"
                      : "hsl(var(--secondary))"
                  }}
                />
                <span className="leading-relaxed">{feature}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Deliverables */}
        <div>
          <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-accent" />
            Deliverables
          </h4>
          <ul className="space-y-3">
            {service.deliverables.map((deliverable, i) => (
              <motion.li 
                key={i} 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 + i * 0.05 + 0.3 }}
                className="flex items-start gap-3 text-sm text-muted-foreground"
              >
                <div 
                  className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                  style={{
                    backgroundColor: service.color === "accent" 
                      ? "hsl(var(--accent))" 
                      : "hsl(var(--secondary))"
                  }}
                />
                <span className="leading-relaxed">{deliverable}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Timeline & CTA */}
        <div className="pt-6 border-t border-border space-y-4">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-secondary" />
            <span className="font-semibold text-foreground">Timeline: {service.timeline}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <DollarSign className="w-4 h-4 text-accent" />
            <span>Contact for investment details</span>
          </div>
          <Button 
            asChild 
            size="lg" 
            className="w-full group/btn"
            style={{
              backgroundColor: service.color === "destructive" 
                ? "hsl(var(--destructive))" 
                : service.color === "accent"
                ? "hsl(var(--accent))"
                : "hsl(var(--secondary))"
            }}
          >
            <Link to="/contact" className="flex items-center justify-center gap-2">
              Get Started
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

const Services = () => {
  const benefits = [
    {
      icon: Target,
      title: "Built for Your Workflow",
      description: "No forcing your business into generic templates",
    },
    {
      icon: Shield,
      title: "You Own Everything",
      description: "Full source code, documentation, and control",
    },
    {
      icon: TrendingUp,
      title: "Proven ROI",
      description: "Average 4-8 month ROI timeline",
    },
    {
      icon: Users,
      title: "100% Adoption",
      description: "Training ensures your team actually uses it",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-b from-muted/50 to-background overflow-hidden">
          <div className="absolute inset-0 opacity-30">
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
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
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, type: "spring" }}
                className="inline-block mb-6"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-secondary/20 rounded-full blur-xl" />
                  <Sparkles className="w-20 h-20 text-secondary relative z-10" />
                </div>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
                Services
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
                From process optimization to custom platform development—everything you need 
                to transform your operations and eliminate chaos.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-6">
                  <Link to="/contact">Book Free Consultation</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6">
                  <Link to="/ops-framework">See How It Works</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={benefit.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-center"
                    >
                      <div className="p-4 rounded-xl bg-secondary/10 mb-4 inline-block">
                        <Icon className="w-8 h-8 text-secondary" />
                      </div>
                      <h3 className="font-bold text-primary mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-6xl mx-auto text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                Services That Transform Your Business
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From complete digital transformation to targeted solutions—choose the service that fits your needs
              </p>
            </motion.div>

            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {services.map((service, index) => (
                  <ServiceCard key={service.title} service={service} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* OPS Framework Integration */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-br from-secondary/10 via-accent/5 to-secondary/10 p-12 rounded-2xl border-2 border-secondary/30"
              >
                <div className="text-center mb-8">
                  <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                    All Services Use the OPS Framework
                  </h2>
                  <p className="text-xl text-muted-foreground">
                    Every project follows the proven 3-phase methodology: Optimize → Power → Systemize
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                  {[
                    {
                      phase: "OPTIMIZE",
                      icon: Search,
                      description: "We optimize your processes first",
                      color: "destructive",
                    },
                    {
                      phase: "POWER",
                      icon: Rocket,
                      description: "Then build technology around them",
                      color: "accent",
                    },
                    {
                      phase: "SYSTEMIZE",
                      icon: Settings,
                      description: "Ensure adoption and handover",
                      color: "secondary",
                    },
                  ].map((phase, index) => {
                    const Icon = phase.icon;
                    return (
                      <motion.div
                        key={phase.phase}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="text-center"
                      >
                        <div 
                          className="p-4 rounded-xl mb-4 inline-block"
                          style={{
                            backgroundColor: phase.color === "destructive" 
                              ? "hsl(var(--destructive))" 
                              : phase.color === "accent"
                              ? "hsl(var(--accent))"
                              : "hsl(var(--secondary))"
                          }}
                        >
                          <Icon className="w-8 h-8 text-primary-foreground" />
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-2">{phase.phase}</h3>
                        <p className="text-muted-foreground">{phase.description}</p>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="text-center">
                  <Button asChild size="lg" className="text-lg px-8 py-6">
                    <Link to="/ops-framework">Learn About OPS Framework</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to Transform Your Operations?
              </h2>
              <p className="text-xl opacity-90 mb-8">
                Book a free Operations Audit to see which services are right for your business.
                No cost, no obligation—just honest analysis.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6 hover:bg-secondary hover:text-secondary-foreground">
                  <Link to="/contact">Book Free Operations Audit</Link>
                </Button>
                <Button 
                  asChild 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-8 py-6 border-2 border-primary-foreground/50 text-primary-foreground hover:bg-white hover:text-[hsl(var(--primary))] hover:border-white group"
                  style={{
                    backgroundColor: 'transparent'
                  }}
                >
                  <Link 
                    to="/case-studies" 
                    className="flex items-center gap-2"
                    style={{
                      color: 'inherit'
                    }}
                  >
                    See Real Results
                  </Link>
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

export default Services;

