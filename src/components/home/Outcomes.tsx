import { TrendingUp, Zap, DollarSign, BarChart3, CheckCircle2, ArrowUpRight, Clock, Shield, Database, Cpu, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const AnimatedCounter = ({ value }: { value: string }) => {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.match(/\d+/)?.[0] || "0");
  const isRange = value.includes("-");

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = numericValue / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [numericValue]);

  if (value.includes("%")) {
    return <span>{isRange ? value : `${count}%`}</span>;
  }
  if (value.includes("hours")) {
    return <span>{value}</span>;
  }
  if (value.includes("months")) {
    return <span>{value}</span>;
  }
  return <span>{value}</span>;
};

// Simple Unified Business Value Graphic
const BusinessValueIllustration = () => {
  return (
    <div className="relative w-full h-48 md:h-56 flex items-center justify-center">
      <svg viewBox="0 0 400 180" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="growthGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.4" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.6" />
            <stop offset="50%" stopColor="hsl(var(--secondary))" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Growth Chart Background */}
        <rect
          x="50"
          y="40"
          width="300"
          height="100"
          fill="hsl(var(--secondary))"
          fillOpacity="0.05"
          stroke="hsl(var(--secondary))"
          strokeWidth="1"
          strokeDasharray="4,4"
          rx="8"
        />

        {/* Growth Line */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          d="M 70 120 L 120 100 L 170 80 L 220 60 L 270 50 L 320 40"
          stroke="url(#lineGrad)"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Growth Area Fill */}
        <motion.path
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: 0.7 }}
          d="M 70 120 L 120 100 L 170 80 L 220 60 L 270 50 L 320 40 L 320 140 L 70 140 Z"
          fill="url(#growthGrad)"
        />

        {/* Key Points on Growth Line */}
        {[
          { x: 70, y: 120, label: "Start", delay: 1 },
          { x: 170, y: 80, label: "Growth", delay: 1.3 },
          { x: 270, y: 50, label: "ROI", delay: 1.6 },
          { x: 320, y: 40, label: "Success", delay: 1.9 },
        ].map((point, i) => (
          <motion.g key={i}>
            <motion.circle
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: 1 }}
              transition={{ duration: 0.5, delay: point.delay }}
              cx={point.x}
              cy={point.y}
              r="6"
              fill="hsl(var(--secondary))"
              stroke="hsl(var(--card))"
              strokeWidth="2"
            />
            <motion.text
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: point.delay + 0.2 }}
              x={point.x}
              y={point.y - 15}
              textAnchor="middle"
              fill="hsl(var(--secondary))"
              fontSize="10"
              fontWeight="600"
            >
              {point.label}
            </motion.text>
          </motion.g>
        ))}

        {/* Value Indicators */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.2 }}
        >
          {/* Cost Savings Indicator */}
          <g transform="translate(100, 150)">
            <circle cx="0" cy="0" r="8" fill="hsl(var(--accent))" fillOpacity="0.3" />
            <text x="0" y="4" textAnchor="middle" fill="hsl(var(--accent))" fontSize="10" fontWeight="bold">$</text>
            <text x="0" y="20" textAnchor="middle" fill="hsl(var(--accent))" fontSize="9" fontWeight="600">60-70%</text>
          </g>

          {/* Time Savings Indicator */}
          <g transform="translate(200, 150)">
            <circle cx="0" cy="0" r="8" fill="hsl(var(--secondary))" fillOpacity="0.3" />
            <circle cx="0" cy="0" r="6" fill="none" stroke="hsl(var(--secondary))" strokeWidth="1.5" />
            <line x1="0" y1="-3" x2="0" y2="2" stroke="hsl(var(--secondary))" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="0" y1="0" x2="3" y2="0" stroke="hsl(var(--secondary))" strokeWidth="1.5" strokeLinecap="round" />
            <text x="0" y="20" textAnchor="middle" fill="hsl(var(--secondary))" fontSize="9" fontWeight="600">10-20hrs</text>
          </g>

          {/* ROI Indicator */}
          <g transform="translate(300, 150)">
            <circle cx="0" cy="0" r="8" fill="hsl(var(--secondary))" fillOpacity="0.3" />
            <path d="M -4 2 L 0 -2 L 4 2" stroke="hsl(var(--secondary))" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="-3" y1="2" x2="3" y2="2" stroke="hsl(var(--secondary))" strokeWidth="1.5" strokeLinecap="round" />
            <text x="0" y="20" textAnchor="middle" fill="hsl(var(--secondary))" fontSize="9" fontWeight="600">6-12mo</text>
          </g>
        </motion.g>
      </svg>
    </div>
  );
};


export const Outcomes = () => {
  const businessValue = [
    { 
      icon: DollarSign, 
      stat: "60-70%", 
      label: "Cost savings vs. SaaS subscriptions",
      description: "No monthly fees. Own your platform forever.",
      color: "accent"
    },
    { 
      icon: Clock, 
      stat: "10-20 hours", 
      label: "Saved per week on manual work",
      description: "Automation handles repetitive tasks.",
      color: "secondary"
    },
    { 
      icon: TrendingUp, 
      stat: "6-12 months", 
      label: "ROI timeline",
      description: "See returns faster than enterprise solutions.",
      color: "secondary"
    },
    { 
      icon: BarChart3, 
      stat: "Real-time", 
      label: "Decision making with live data",
      description: "No more waiting for reports or exports.",
      color: "accent"
    },
  ];

  const technicalValue = [
    {
      icon: Zap,
      title: "Automated Workflows",
      description: "Intelligent automation that eliminates manual processes",
    },
    {
      icon: Database,
      title: "Unified Data Hub",
      description: "One source of truth. No data silos or duplicate entry.",
    },
    {
      icon: BarChart3,
      title: "Real-time Dashboards",
      description: "Live insights and analytics at your fingertips",
    },
    {
      icon: Cpu,
      title: "AI-Powered Insights",
      description: "Predictive analytics and intelligent recommendations",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level encryption and role-based access control",
    },
    {
      icon: Layers,
      title: "Scalable Architecture",
      description: "Grows with your business, handles any volume",
    },
  ];

  return (
    <section className="relative py-20 bg-muted/50 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 70, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -60, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-accent/15 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            What You Get:{" "}
            <span className="text-secondary">Measurable Results</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Both business impact and technical capabilities that transform how you operate
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Business Value */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-card p-6 md:p-8 rounded-2xl border-2 border-border shadow-xl">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-accent/10">
                  <TrendingUp className="w-8 h-8 text-accent" />
                </div>
          <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-primary">Business Value</h3>
                  <p className="text-sm text-muted-foreground">Measurable impact on your bottom line</p>
                </div>
              </div>

              {/* Illustration */}
              <div className="mb-8 -mx-4">
                <BusinessValueIllustration />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {businessValue.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -4 }}
                      className="bg-gradient-to-br from-card to-muted/50 p-4 md:p-5 rounded-xl border border-border hover:border-secondary transition-all duration-300 group"
                    >
                      <div className="flex items-start gap-3">
                        <div 
                          className="p-2 rounded-lg transition-colors flex-shrink-0"
                          style={{
                            backgroundColor: item.color === "accent" 
                              ? "hsl(var(--accent)/0.1)" 
                              : "hsl(var(--secondary)/0.1)"
                          }}
                        >
                          <Icon 
                            className="w-5 h-5 md:w-6 md:h-6" 
                            strokeWidth={1.5}
                            style={{
                              color: item.color === "accent" 
                                ? "hsl(var(--accent))" 
                                : "hsl(var(--secondary))"
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xl md:text-2xl font-bold text-primary mb-1">
                      <AnimatedCounter value={item.stat} />
                    </div>
                          <div className="text-xs font-semibold text-muted-foreground mb-2">
                      {item.label}
                          </div>
                          <div className="text-xs text-muted-foreground leading-relaxed">
                            {item.description}
                          </div>
                        </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
          </motion.div>

          {/* Technical Value */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="bg-card p-6 md:p-8 rounded-2xl border-2 border-border shadow-xl">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-secondary/10">
                  <Cpu className="w-8 h-8 text-secondary" />
                </div>
          <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-primary">Technical Value</h3>
                  <p className="text-sm text-muted-foreground">Powerful capabilities built into your platform</p>
                </div>
              </div>


              {/* Features Grid */}
              <div className="grid grid-cols-1 gap-3 md:gap-4">
                {technicalValue.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      whileHover={{ x: 4, scale: 1.02 }}
                      className="flex items-start gap-3 md:gap-4 p-4 rounded-xl bg-gradient-to-r from-secondary/5 to-transparent border border-secondary/20 hover:border-secondary/40 transition-all duration-300 group"
                    >
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, delay: index * 0.2 }}
                        className="p-2 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors flex-shrink-0"
                      >
                        <Icon className="w-5 h-5 md:w-6 md:h-6 text-secondary" strokeWidth={1.5} />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-foreground mb-1 group-hover:text-secondary transition-colors text-sm md:text-base">
                          {item.title}
                        </h4>
                        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-secondary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1" />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
