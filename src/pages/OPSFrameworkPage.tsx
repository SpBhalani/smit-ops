import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Search, Rocket, Settings, ArrowRight, CheckCircle2, 
  TrendingDown, Clock, DollarSign, Zap, Shield, 
  FileText, Users, Target, AlertTriangle, Sparkles,
  BarChart3, Workflow, Brain, Database, Lock
} from "lucide-react";

// Animated Framework Flow Illustration
const FrameworkFlowIllustration = () => {
  return (
    <div className="relative w-full max-w-5xl mx-auto h-64 md:h-80">
      <svg viewBox="0 0 900 350" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="optimizeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--destructive))" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="powerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="systemizeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.1" />
          </linearGradient>
          <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="hsl(var(--secondary))" />
          </marker>
        </defs>

        {/* Phase 1: OPTIMIZE */}
        <g id="optimize">
          <motion.rect
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            x="50"
            y="100"
            width="200"
            height="150"
            fill="url(#optimizeGrad)"
            stroke="hsl(var(--destructive))"
            strokeWidth="3"
            rx="12"
          />
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            x="150"
            y="140"
            textAnchor="middle"
            fill="hsl(var(--destructive))"
            fontSize="18"
            fontWeight="bold"
          >
            OPTIMIZE
          </motion.text>
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            x="150"
            y="165"
            textAnchor="middle"
            fill="hsl(var(--destructive))"
            fontSize="12"
          >
            Map & Redesign
          </motion.text>
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            x="150"
            y="185"
            textAnchor="middle"
            fill="hsl(var(--destructive))"
            fontSize="12"
          >
            Processes First
          </motion.text>
        </g>

        {/* Arrow 1 */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          d="M 270 175 L 350 175"
          stroke="hsl(var(--secondary))"
          strokeWidth="4"
          fill="none"
          markerEnd="url(#arrowhead)"
        />

        {/* Phase 2: POWER */}
        <g id="power">
          <motion.rect
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            x="370"
            y="100"
            width="200"
            height="150"
            fill="url(#powerGrad)"
            stroke="hsl(var(--accent))"
            strokeWidth="3"
            rx="12"
          />
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.8 }}
            x="470"
            y="140"
            textAnchor="middle"
            fill="hsl(var(--accent))"
            fontSize="18"
            fontWeight="bold"
          >
            POWER
          </motion.text>
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 2 }}
            x="470"
            y="165"
            textAnchor="middle"
            fill="hsl(var(--accent))"
            fontSize="12"
          >
            Build Modular
          </motion.text>
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 2.2 }}
            x="470"
            y="185"
            textAnchor="middle"
            fill="hsl(var(--accent))"
            fontSize="12"
          >
            AI Automation
          </motion.text>
        </g>

        {/* Arrow 2 */}
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          d="M 590 175 L 670 175"
          stroke="hsl(var(--secondary))"
          strokeWidth="4"
          fill="none"
          markerEnd="url(#arrowhead)"
        />

        {/* Phase 3: SYSTEMIZE */}
        <g id="systemize">
          <motion.rect
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 2.8 }}
            x="690"
            y="100"
            width="200"
            height="150"
            fill="url(#systemizeGrad)"
            stroke="hsl(var(--secondary))"
            strokeWidth="3"
            rx="12"
          />
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 3.1 }}
            x="790"
            y="140"
            textAnchor="middle"
            fill="hsl(var(--secondary))"
            fontSize="18"
            fontWeight="bold"
          >
            SYSTEMIZE
          </motion.text>
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 3.3 }}
            x="790"
            y="165"
            textAnchor="middle"
            fill="hsl(var(--secondary))"
            fontSize="12"
          >
            Train & Handover
          </motion.text>
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 3.5 }}
            x="790"
            y="185"
            textAnchor="middle"
            fill="hsl(var(--secondary))"
            fontSize="12"
          >
            Complete Ownership
          </motion.text>
        </g>

        {/* Success indicator */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 4 }}
          d="M 750 220 L 770 240 L 820 200"
          stroke="hsl(var(--secondary))"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

const OPSFrameworkPage = () => {
  const phases = [
    {
      icon: Search,
      title: "OPTIMIZE",
      subtitle: "Weeks 1-2",
      color: "destructive",
      description: "Most digital transformation projects fail because they digitize broken processes. I fix the process first, then build technology around it.",
      activities: [
        "Map every process in your business",
        "Identify bottlenecks and inefficiencies",
        "Redesign workflows before touching code",
        "Eliminate redundant steps",
        "Design optimized workflows",
      ],
      deliverables: [
        "Complete process audit report",
        "Bottleneck analysis",
        "Optimized workflow designs",
        "Implementation roadmap",
      ],
      keyPoint: "No code is written until processes are optimized",
    },
    {
      icon: Rocket,
      title: "POWER",
      subtitle: "Weeks 3-8",
      color: "accent",
      description: "Build modular systems with AI automation embedded into your actual operations. Every feature serves your optimized workflow.",
      activities: [
        "Build modular, scalable architecture",
        "Embed AI automation where it matters",
        "Integrate with existing tools (if needed)",
        "Create unified data hub",
        "Build custom features for YOUR workflows",
      ],
      deliverables: [
        "Fully functional custom platform",
        "AI-powered automation workflows",
        "Unified data integration",
        "Real-time dashboards",
      ],
      keyPoint: "Technology built around your optimized processes",
    },
    {
      icon: Settings,
      title: "SYSTEMIZE",
      subtitle: "Weeks 9-12",
      color: "secondary",
      description: "Document everything, train your team, and hand you complete ownership. Your team will adopt it because it matches how they actually work.",
      activities: [
        "Complete system documentation",
        "Hands-on team training sessions",
        "Data migration and go-live support",
        "Knowledge transfer and handover",
        "Ongoing support setup",
      ],
      deliverables: [
        "Trained team ready to use the system",
        "Complete documentation library",
        "Live, fully operational platform",
        "Full ownership and control",
      ],
      keyPoint: "100% adoption because it fits your workflow",
    },
  ];

  const results = [
    {
      icon: DollarSign,
      value: "40%",
      label: "Average savings on tool costs",
      description: "Eliminate expensive SaaS subscriptions",
      color: "accent",
    },
    {
      icon: Clock,
      value: "30+ hours",
      label: "Saved monthly per business",
      description: "Automation handles repetitive tasks",
      color: "secondary",
    },
    {
      icon: Shield,
      value: "100%",
      label: "Ownership & control",
      description: "No subscriptions, you own it forever",
      color: "secondary",
    },
    {
      icon: Target,
      value: "Perfect Fit",
      label: "To YOUR workflows",
      description: "Built around how you actually work",
      color: "accent",
    },
    {
      icon: Brain,
      value: "AI-Powered",
      label: "Automation where it matters",
      description: "Intelligent workflows that learn",
      color: "secondary",
    },
  ];

  const whyItWorks = [
    {
      icon: AlertTriangle,
      title: "The Problem with Traditional Approaches",
      description: "Most businesses digitize broken processes. They buy software and force their team to adapt to it, leading to resistance, workarounds, and failure.",
      color: "destructive",
    },
    {
      icon: Sparkles,
      title: "The OPS Framework Difference",
      description: "We optimize your processes FIRST, then build technology around those optimized workflows. Your team adopts it because it matches how they actually work.",
      color: "secondary",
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
                  <Zap className="w-20 h-20 text-secondary relative z-10" />
                </div>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
                The OPS Framework
              </h1>
              <p className="text-2xl md:text-3xl font-semibold text-secondary mb-4">
                Optimize → Power → Systemize
              </p>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                A proven 3-phase methodology for replacing expensive SaaS with owned solutions. 
                Fix the process first, then build technology around it.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-6">
                  <Link to="/contact">Book Free Operations Audit</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6">
                  <a href="#framework">See How It Works</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Why It Works Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                {whyItWorks.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                      className="bg-card p-8 rounded-2xl border-2 border-border shadow-xl"
                    >
                      <div 
                        className="p-4 rounded-xl mb-6 inline-block"
                        style={{
                          backgroundColor: item.color === "destructive" 
                            ? "hsl(var(--destructive)/0.1)" 
                            : item.color === "accent"
                            ? "hsl(var(--accent)/0.1)"
                            : "hsl(var(--secondary)/0.1)"
                        }}
                      >
                        <Icon 
                          className="w-10 h-10"
                          style={{
                            color: item.color === "destructive" 
                              ? "hsl(var(--destructive))" 
                              : item.color === "accent"
                              ? "hsl(var(--accent))"
                              : "hsl(var(--secondary))"
                          }}
                        />
                      </div>
                      <h3 className="text-2xl font-bold text-primary mb-4">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Framework Flow Illustration */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-5xl mx-auto text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                The 3-Phase Journey
              </h2>
              <p className="text-xl text-muted-foreground">
                From chaos to clarity in 12 weeks
              </p>
            </motion.div>
            <FrameworkFlowIllustration />
          </div>
        </section>

        {/* Detailed Phases */}
        <section id="framework" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {phases.map((phase, index) => {
                const Icon = phase.icon;
                return (
                  <motion.div
                    key={phase.title}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    className="mb-20 last:mb-0"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                      {/* Phase Header */}
                      <div className="lg:sticky lg:top-24">
                        <div 
                          className="p-8 rounded-2xl border-2"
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
                            <Icon className="w-12 h-12 text-primary-foreground" />
                          </div>
                          <div className="mb-4">
                            <span 
                              className="px-4 py-2 text-primary-foreground rounded-full text-sm font-bold"
                              style={{
                                backgroundColor: phase.color === "destructive" 
                                  ? "hsl(var(--destructive))" 
                                  : phase.color === "accent"
                                  ? "hsl(var(--accent))"
                                  : "hsl(var(--secondary))"
                              }}
                            >
                              {phase.subtitle}
                            </span>
                          </div>
                          <h2 className="text-4xl font-bold text-primary mb-4">{phase.title}</h2>
                          <p className="text-muted-foreground leading-relaxed mb-6">{phase.description}</p>
                          <div className="p-4 bg-background rounded-lg border border-border">
                            <p className="text-sm font-semibold text-foreground">{phase.keyPoint}</p>
                          </div>
                        </div>
                      </div>

                      {/* Phase Details */}
                      <div className="lg:col-span-2 space-y-8">
                        {/* Activities */}
                        <div className="bg-card p-8 rounded-2xl border-2 border-border shadow-lg">
                          <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                            <Workflow className="w-6 h-6 text-secondary" />
                            What We Do
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {phase.activities.map((activity, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                className="flex items-start gap-3 p-4 bg-muted/50 rounded-lg"
                              >
                                <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                                <span className="text-foreground">{activity}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Deliverables */}
                        <div className="bg-card p-8 rounded-2xl border-2 border-border shadow-lg">
                          <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-3">
                            <FileText className="w-6 h-6 text-accent" />
                            What You Get
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {phase.deliverables.map((deliverable, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                className="flex items-center gap-3 p-4 bg-accent/5 rounded-lg border border-accent/20"
                              >
                                <div className="w-2 h-2 rounded-full bg-accent" />
                                <span className="text-foreground font-medium">{deliverable}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Comparison Table Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-6xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
                OPS Framework vs. Traditional Approaches
              </h2>

              {/* Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr>
                      <th className="p-4 text-left border-b-2 border-primary-foreground/20 font-semibold">
                        Criteria
                      </th>
                      <th className="p-4 text-center border-b-2 border-primary-foreground/20 font-semibold bg-muted/10">
                        Traditional Dev
                      </th>
                      <th className="p-4 text-center border-b-2 border-primary-foreground/20 font-semibold bg-muted/10">
                        Off-the-Shelf
                      </th>
                      <th className="p-4 text-center border-b-2 border-primary-foreground/20 font-semibold bg-muted/10">
                        Enterprise ERP
                      </th>
                      <th className="p-4 text-center border-b-2 border-primary-foreground/20 font-semibold bg-secondary/30">
                        OPS Framework
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-primary-foreground/10">
                      <td className="p-4 font-semibold">Timeline</td>
                      <td className="p-4 text-center">6-12 months</td>
                      <td className="p-4 text-center">Weeks (then months of customization)</td>
                      <td className="p-4 text-center">12-24 months</td>
                      <td className="p-4 text-center bg-secondary/20 font-semibold">10-12 weeks</td>
                    </tr>
                    <tr className="border-b border-primary-foreground/10">
                      <td className="p-4 font-semibold">Fit</td>
                      <td className="p-4 text-center">What you ask for</td>
                      <td className="p-4 text-center">One-size-fits-all</td>
                      <td className="p-4 text-center">Over-engineered</td>
                      <td className="p-4 text-center bg-secondary/20 font-semibold">Built for your workflows</td>
                    </tr>
                    <tr className="border-b border-primary-foreground/10">
                      <td className="p-4 font-semibold">Ownership</td>
                      <td className="p-4 text-center">You own the code</td>
                      <td className="p-4 text-center">Licensed (no ownership)</td>
                      <td className="p-4 text-center">Vendor lock-in</td>
                      <td className="p-4 text-center bg-secondary/20 font-semibold">You own everything</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold">Support</td>
                      <td className="p-4 text-center">Hope they stay available</td>
                      <td className="p-4 text-center">Ticket queue</td>
                      <td className="p-4 text-center">Expensive contracts</td>
                      <td className="p-4 text-center bg-secondary/20 font-semibold">Training + documentation</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Principles Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-6xl mx-auto"
            >
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                  What Makes This Different
                </h2>
                <p className="text-xl text-muted-foreground">
                  Five principles that guide every project
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {/* First row - 3 items */}
                <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 mb-0">
                  {[
                    {
                      title: "Process Before Technology",
                      description: "We optimize your operations first, then build tech around those optimized processes—not the other way around.",
                      icon: Workflow,
                    },
                    {
                      title: "Build Only What You Need",
                      description: "No bloat. No features you'll never use. Just the essentials that move your business forward.",
                      icon: Target,
                    },
                    {
                      title: "You Own Your Solution",
                      description: "Full source code. Complete documentation. No vendor lock-in. You own it forever.",
                      icon: Shield,
                    },
                  ].map((principle, index) => {
                    const Icon = principle.icon;
                    return (
                      <motion.div
                        key={principle.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="bg-card p-6 rounded-xl border-2 border-border hover:border-secondary transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        <div className="p-3 rounded-lg bg-secondary/10 mb-4 inline-block">
                          <Icon className="w-8 h-8 text-secondary" />
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-3">{principle.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{principle.description}</p>
                      </motion.div>
                    );
                  })}
                </div>
                {/* Second row - 2 items centered */}
                <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                  {[
                    {
                      title: "Adoption or It's Worthless",
                      description: "The best system is worthless if your team won't use it. Training and adoption are built into every project.",
                      icon: Users,
                    },
                    {
                      title: "Fast, Not Perfect",
                      description: "Launch in weeks, not years. Then iterate based on real usage, not assumptions.",
                      icon: Zap,
                    },
                  ].map((principle, index) => {
                    const Icon = principle.icon;
                    return (
                      <motion.div
                        key={principle.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 3 * 0.1 + index * 0.1 }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="bg-card p-6 rounded-xl border-2 border-border hover:border-secondary transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        <div className="p-3 rounded-lg bg-secondary/10 mb-4 inline-block">
                          <Icon className="w-8 h-8 text-secondary" />
                        </div>
                        <h3 className="text-xl font-bold text-primary mb-3">{principle.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{principle.description}</p>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Results Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                The OPS Framework Delivers
              </h2>
              <p className="text-xl opacity-90">
                Proven results from businesses that transformed their operations
              </p>
            </motion.div>

            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {results.map((result, index) => {
                  const Icon = result.icon;
                  return (
                    <motion.div
                      key={result.label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="bg-primary-foreground/10 backdrop-blur-sm p-6 rounded-xl border border-primary-foreground/20 text-center"
                    >
                      <Icon className={`w-10 h-10 text-secondary mx-auto mb-4`} />
                      <div className="text-3xl font-bold text-secondary mb-2">{result.value}</div>
                      <div className="text-sm font-semibold mb-2">{result.label}</div>
                      <div className="text-xs opacity-80">{result.description}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
                Ready to Transform Your Operations?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Book a free Operations Audit to see how the OPS Framework can work for your business.
                No cost, no obligation—just honest analysis.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-6">
                  <Link to="/contact">Book Free Operations Audit</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6">
                  <Link to="/case-studies">See Real Results</Link>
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

export default OPSFrameworkPage;

