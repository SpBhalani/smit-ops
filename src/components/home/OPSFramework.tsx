import { Link } from "react-router-dom";
import { Search, Rocket, Settings, ArrowRight, CheckCircle2, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

// Enhanced Before/After Transformation Graphic
const FrameworkIllustration = () => {
  return (
    <div className="relative w-full max-w-6xl mx-auto h-80 md:h-96 overflow-visible">
      <svg
        viewBox="0 0 1000 400"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="chaosGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--destructive))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="resultsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--secondary))" stopOpacity="0.2" />
            <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.05" />
          </linearGradient>
          <marker id="arrowhead" markerWidth="12" markerHeight="12" refX="11" refY="4" orient="auto">
            <polygon points="0 0, 12 4, 0 8" fill="hsl(var(--secondary))" />
          </marker>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* BEFORE: CHAOS Section (Left) - Business Chaos Representation */}
        <g id="chaos-section">
          <text x="150" y="30" textAnchor="middle" fill="hsl(var(--destructive))" fontSize="18" fontWeight="bold">
            BEFORE: CHAOS
          </text>
          
          {/* Excel Spreadsheet - Scattered */}
          <motion.g
            initial={{ scale: 0, opacity: 0, rotate: -12 }}
            animate={{ 
              scale: [1, 1.05, 1], 
              opacity: [0.7, 0.9, 0.7],
              rotate: [-12, -15, -12],
              x: [0, 3, 0],
              y: [0, -2, 0]
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0 }}
          >
            <rect x="60" y="70" width="50" height="60" fill="hsl(var(--destructive))" fillOpacity="0.2" stroke="hsl(var(--destructive))" strokeWidth="2" rx="4" />
            <line x1="60" y1="85" x2="110" y2="85" stroke="hsl(var(--destructive))" strokeWidth="1" opacity="0.6" />
            <line x1="60" y1="100" x2="110" y2="100" stroke="hsl(var(--destructive))" strokeWidth="1" opacity="0.6" />
            <line x1="85" y1="70" x2="85" y2="130" stroke="hsl(var(--destructive))" strokeWidth="1" opacity="0.6" />
            <text x="85" y="95" textAnchor="middle" fill="hsl(var(--destructive))" fontSize="8" fontWeight="600">Excel</text>
          </motion.g>

          {/* Email/Communication Tool */}
          <motion.g
            initial={{ scale: 0, opacity: 0, rotate: 8 }}
            animate={{ 
              scale: [1, 1.05, 1], 
              opacity: [0.7, 0.9, 0.7],
              rotate: [8, 12, 8],
              x: [0, -2, 0],
              y: [0, 3, 0]
            }}
            transition={{ duration: 2.3, repeat: Infinity, delay: 0.3 }}
          >
            <rect x="140" y="90" width="50" height="40" fill="hsl(var(--destructive))" fillOpacity="0.2" stroke="hsl(var(--destructive))" strokeWidth="2" rx="4" />
            <rect x="150" y="100" width="30" height="2" fill="hsl(var(--destructive))" opacity="0.6" />
            <rect x="150" y="110" width="20" height="2" fill="hsl(var(--destructive))" opacity="0.6" />
            <text x="165" y="125" textAnchor="middle" fill="hsl(var(--destructive))" fontSize="8" fontWeight="600">Email</text>
          </motion.g>

          {/* Calculator/Manual Tool */}
          <motion.g
            initial={{ scale: 0, opacity: 0, rotate: -8 }}
            animate={{ 
              scale: [1, 1.05, 1], 
              opacity: [0.7, 0.9, 0.7],
              rotate: [-8, -12, -8],
              x: [0, 2, 0],
              y: [0, 2, 0]
            }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 0.6 }}
          >
            <rect x="100" y="150" width="45" height="50" fill="hsl(var(--destructive))" fillOpacity="0.2" stroke="hsl(var(--destructive))" strokeWidth="2" rx="4" />
            <rect x="110" y="165" width="25" height="8" fill="hsl(var(--destructive))" fillOpacity="0.4" rx="2" />
            <circle cx="115" cy="185" r="4" fill="hsl(var(--destructive))" fillOpacity="0.5" />
            <circle cx="130" cy="185" r="4" fill="hsl(var(--destructive))" fillOpacity="0.5" />
            <text x="122" y="210" textAnchor="middle" fill="hsl(var(--destructive))" fontSize="8" fontWeight="600">Manual</text>
          </motion.g>

          {/* Sticky Notes/Scattered Info */}
          <motion.g
            initial={{ scale: 0, opacity: 0, rotate: 15 }}
            animate={{ 
              scale: [1, 1.05, 1], 
              opacity: [0.7, 0.9, 0.7],
              rotate: [15, 18, 15],
              x: [0, -3, 0],
              y: [0, 2, 0]
            }}
            transition={{ duration: 2.2, repeat: Infinity, delay: 0.9 }}
          >
            <rect x="170" y="160" width="40" height="35" fill="hsl(var(--accent))" fillOpacity="0.3" stroke="hsl(var(--accent))" strokeWidth="1.5" rx="2" />
            <line x1="170" y1="175" x2="210" y2="175" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.5" />
            <line x1="170" y1="185" x2="200" y2="185" stroke="hsl(var(--accent))" strokeWidth="1" opacity="0.5" />
            <text x="190" y="205" textAnchor="middle" fill="hsl(var(--accent))" fontSize="7" fontWeight="600">Notes</text>
          </motion.g>

          {/* Disconnected Lines - Showing No Integration */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.2 }}
          >
            <line x1="85" y1="100" x2="165" y2="110" stroke="hsl(var(--destructive))" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.4" />
            <line x1="122" y1="175" x2="190" y2="177" stroke="hsl(var(--destructive))" strokeWidth="1.5" strokeDasharray="4,4" opacity="0.4" />
            <circle cx="85" cy="100" r="3" fill="hsl(var(--destructive))" opacity="0.6" />
            <circle cx="165" cy="110" r="3" fill="hsl(var(--destructive))" opacity="0.6" />
            <circle cx="122" cy="175" r="3" fill="hsl(var(--destructive))" opacity="0.6" />
            <circle cx="190" cy="177" r="3" fill="hsl(var(--destructive))" opacity="0.6" />
          </motion.g>

          {/* Warning/Stress Indicator */}
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, delay: 1.5, repeat: Infinity }}
          >
            <circle cx="125" cy="280" r="10" fill="hsl(var(--destructive))" opacity="0.7" />
            <text x="125" y="285" textAnchor="middle" fill="hsl(var(--primary-foreground))" fontSize="12" fontWeight="bold">!</text>
          </motion.g>
        </g>

        {/* CENTER: OPS Framework Badge & Arrow */}
        <g id="ops-center">
          {/* Transformation Arrow */}
          <motion.path
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 2 }}
            d="M 350 200 L 650 200"
            stroke="hsl(var(--secondary))"
            strokeWidth="6"
            fill="none"
            markerEnd="url(#arrowhead)"
            filter="url(#glow)"
          />

          {/* OPS Badge above arrow */}
          <motion.g
            initial={{ scale: 0, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.5, type: "spring", stiffness: 200 }}
          >
            <rect
              x="450"
              y="120"
              width="100"
              height="60"
              fill="hsl(var(--secondary))"
              rx="12"
              filter="url(#glow)"
            />
            <text
              x="500"
              y="145"
              textAnchor="middle"
              fill="hsl(var(--primary-foreground))"
              fontSize="20"
              fontWeight="bold"
            >
              OPS
            </text>
            <text
              x="500"
              y="165"
              textAnchor="middle"
              fill="hsl(var(--primary-foreground))"
              fontSize="12"
              fontWeight="500"
            >
              Framework
            </text>
          </motion.g>
        </g>

        {/* AFTER: RESULTS Section (Right) - Clean Unified Platform */}
        <g id="results-section">
          <text x="850" y="30" textAnchor="middle" fill="hsl(var(--secondary))" fontSize="18" fontWeight="bold">
            AFTER: RESULTS
          </text>

          {/* Unified Platform Box - Clean Design */}
          <motion.rect
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 3.5 }}
            x="720"
            y="60"
            width="260"
            height="280"
            fill="url(#resultsGrad)"
            stroke="hsl(var(--secondary))"
            strokeWidth="2.5"
            rx="12"
          />

          {/* Platform Header */}
          <motion.rect
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 220, opacity: 1 }}
            transition={{ duration: 0.6, delay: 4 }}
            x="740"
            y="80"
            height="28"
            fill="hsl(var(--secondary))"
            fillOpacity="0.25"
            rx="4"
          />
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 4.3 }}
            x="850"
            y="98"
            textAnchor="middle"
            fill="hsl(var(--secondary))"
            fontSize="13"
            fontWeight="bold"
          >
            Unified Platform
          </motion.text>

          {/* Connected Modules - Clean Grid with top padding */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 4.5 }}
          >
            {[
              { label: "CRM", x: 760, y: 150 },
              { label: "Finance", x: 850, y: 150 },
              { label: "HR", x: 940, y: 150 },
            ].map((module, i) => (
              <motion.g
                key={i}
                initial={{ scale: 0, opacity: 0, y: -10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 4.7 + i * 0.15, type: "spring", stiffness: 150 }}
              >
                {/* Module card with icon area */}
                <rect
                  x={module.x - 32}
                  y={module.y - 22}
                  width="64"
                  height="44"
                  fill="hsl(var(--secondary))"
                  fillOpacity="0.12"
                  stroke="hsl(var(--secondary))"
                  strokeWidth="1.5"
                  rx="8"
                />
                
                {/* Icon circle */}
                <circle
                  cx={module.x}
                  cy={module.y - 8}
                  r="8"
                  fill="hsl(var(--secondary))"
                  fillOpacity="0.25"
                />
                
                {/* Module label */}
                <text
                  x={module.x}
                  y={module.y + 8}
                  textAnchor="middle"
                  fill="hsl(var(--secondary))"
                  fontSize="11"
                  fontWeight="600"
                >
                  {module.label}
                </text>
              </motion.g>
            ))}

            {/* Connection lines showing integration - below modules */}
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 5.2 }}
              d="M 790 168 L 850 168 M 850 168 L 910 168"
              stroke="hsl(var(--secondary))"
              strokeWidth="2"
              fill="none"
              opacity="0.5"
            />
          </motion.g>

          {/* Unified Dashboard View - Enhanced */}
          <motion.g
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 5 }}
          >
            {/* Dashboard container */}
            <rect
              x="750"
              y="200"
              width="200"
              height="130"
              fill="hsl(var(--secondary))"
              fillOpacity="0.08"
              stroke="hsl(var(--secondary))"
              strokeWidth="1.5"
              rx="10"
            />
            
            {/* Dashboard header */}
            <rect
              x="755"
              y="205"
              width="190"
              height="20"
              fill="hsl(var(--secondary))"
              fillOpacity="0.15"
              rx="4"
            />
            
            {/* Dashboard content lines - more realistic */}
            <line x1="760" y1="235" x2="930" y2="235" stroke="hsl(var(--secondary))" strokeWidth="1.2" opacity="0.25" />
            <line x1="760" y1="250" x2="900" y2="250" stroke="hsl(var(--secondary))" strokeWidth="1.2" opacity="0.25" />
            <line x1="760" y1="265" x2="920" y2="265" stroke="hsl(var(--secondary))" strokeWidth="1.2" opacity="0.25" />
            <line x1="760" y1="280" x2="880" y2="280" stroke="hsl(var(--secondary))" strokeWidth="1.2" opacity="0.25" />
            <line x1="760" y1="295" x2="910" y2="295" stroke="hsl(var(--secondary))" strokeWidth="1.2" opacity="0.25" />
            
            {/* Small data indicators */}
            <circle cx="770" cy="240" r="2" fill="hsl(var(--secondary))" fillOpacity="0.4" />
            <circle cx="770" cy="255" r="2" fill="hsl(var(--secondary))" fillOpacity="0.4" />
            <circle cx="770" cy="270" r="2" fill="hsl(var(--secondary))" fillOpacity="0.4" />
            
            <text
              x="850"
              y="315"
              textAnchor="middle"
              fill="hsl(var(--secondary))"
              fontSize="10"
              fontWeight="500"
              opacity="0.6"
            >
              Unified Dashboard
            </text>
          </motion.g>

          {/* Bottom success indicator - subtle */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 5.5 }}
          >
            <text
              x="850"
              y="350"
              textAnchor="middle"
              fill="hsl(var(--secondary))"
              fontSize="12"
              fontWeight="600"
              opacity="0.8"
            >
              ✓ All Connected
            </text>
          </motion.g>
        </g>
      </svg>
    </div>
  );
};

export const OPSFramework = () => {
  const phases = [
    {
      icon: Search,
      title: "OPTIMISE",
      subtitle: "Weeks 1-2",
      description: "We start by understanding your current chaos. Deep process audit, workflow mapping, and identifying bottlenecks. No assumptions—we see exactly how your business runs.",
      deliverable: "Process optimization report",
      benefits: ["Eliminate redundant steps", "Identify automation opportunities", "Map your ideal workflow"],
      color: "destructive",
    },
    {
      icon: Rocket,
      title: "POWER",
      subtitle: "Weeks 3-8",
      description: "Build your custom platform based on the optimized processes. Every feature serves your workflow. No compromises, no workarounds—just pure efficiency.",
      deliverable: "Fully functional platform",
      benefits: ["Built for your workflow", "All tools in one place", "Real-time data sync"],
      color: "accent",
    },
    {
      icon: Settings,
      title: "SYSTEMISE",
      subtitle: "Weeks 9-12",
      description: "Train your team, document everything, and go live. We ensure adoption, not resistance. Your team will love it because it matches how they actually work.",
      deliverable: "Trained team + live system",
      benefits: ["100% team adoption", "Complete documentation", "Ongoing support"],
      color: "secondary",
    },
  ];

  return (
    <section id="ops-framework" className="relative py-20 bg-primary text-primary-foreground overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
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
          className="absolute top-0 right-0 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"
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
            delay: 1
          }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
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
              <div className="absolute inset-0 bg-secondary/30 rounded-full blur-xl" />
              <Zap className="w-16 h-16 text-secondary relative z-10" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            The OPS Framework:{" "}
            <span className="text-secondary">From Chaos to Clarity</span>
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            My proven 3-step process that eliminates operational chaos and builds you a unified platform that actually works.
          </p>
        </motion.div>

        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-16"
        >
          <FrameworkIllustration />
        </motion.div>

        {/* Phases */}
        <div className="max-w-7xl mx-auto mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {phases.map((phase, index) => {
              const Icon = phase.icon;
              return (
                <motion.div
                  key={phase.title}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 100
                  }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="relative"
                >
                  {/* Connector arrow */}
                  {index < phases.length - 1 && (
                    <div className="hidden md:block absolute top-16 left-full w-full h-0.5 z-0">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
                        className="h-full bg-secondary/30 origin-left"
                      />
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 1 }}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2"
                      >
                        <ArrowRight className="w-6 h-6 text-secondary" />
                      </motion.div>
                    </div>
                  )}

                  <div className="relative bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-primary-foreground/20 hover:border-secondary transition-all duration-300 shadow-xl hover:shadow-2xl h-full group">
                    {/* Animated background gradient */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{
                        background: phase.color === "destructive" 
                          ? "linear-gradient(135deg, hsl(var(--destructive))/0.1 0%, transparent 100%)" 
                          : phase.color === "accent"
                          ? "linear-gradient(135deg, hsl(var(--accent))/0.1 0%, transparent 100%)"
                          : "linear-gradient(135deg, hsl(var(--secondary))/0.1 0%, transparent 100%)"
                      }}
                    />

                    <div className="relative z-10">
                      {/* Icon and header */}
                      <motion.div
                        initial={{ scale: 0, rotate: -10 }}
                        whileInView={{ scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.3, type: "spring" }}
                        className="flex items-center gap-4 mb-6"
                      >
                        <div 
                          className="p-4 rounded-xl shadow-lg"
                          style={{
                            backgroundColor: phase.color === "destructive" 
                              ? "hsl(var(--destructive))" 
                              : phase.color === "accent"
                              ? "hsl(var(--accent))"
                              : "hsl(var(--secondary))"
                          }}
                        >
                          <Icon className="w-10 h-10 text-primary-foreground" strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold">{phase.title}</h3>
                          <p className="text-sm opacity-80 font-medium">{phase.subtitle}</p>
                        </div>
                      </motion.div>

                      {/* Description */}
                      <p className="mb-6 opacity-90 leading-relaxed text-base">
                        {phase.description}
                      </p>

                      {/* Benefits */}
                      <div className="space-y-2 mb-6">
                        {phase.benefits.map((benefit, i) => (
                          <motion.div
                            key={benefit}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.2 + 0.5 + i * 0.1 }}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0" />
                            <span className="text-sm opacity-90">{benefit}</span>
                          </motion.div>
                        ))}
                      </div>

                      {/* Deliverable badge */}
                      <div 
                        className="text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold inline-block"
                        style={{
                          backgroundColor: phase.color === "destructive" 
                            ? "hsl(var(--destructive))" 
                            : phase.color === "accent"
                            ? "hsl(var(--accent))"
                            : "hsl(var(--secondary))"
                        }}
                      >
                        {phase.deliverable}
                      </div>
                    </div>

                    {/* Decorative corner */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/10 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <div className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-2xl border-2 border-secondary/30 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              See How the OPS Framework Works in Detail
            </h3>
            <p className="opacity-90 mb-6">
              Learn how each phase eliminates chaos and builds your unified platform
            </p>
            <Button asChild variant="secondary" size="lg" className="text-lg px-8 py-6 group">
              <Link to="/ops-framework" className="flex items-center gap-2">
                Explore the Framework
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
