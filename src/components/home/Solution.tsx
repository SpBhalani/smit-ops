import { Puzzle, Network, Zap, Lock, Brain, BookOpen, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const Solution = () => {
  const features = [
    {
      icon: Puzzle,
      title: "Tailored to Your Workflow",
      description: "Built around your specific processes, not generic templates. Every feature serves your unique business needs.",
      benefit: "No more adapting to software, software adapts to you",
    },
    {
      icon: Network,
      title: "Unified Data Hub",
      description: "One source of truth. CRM, accounting, inventory, projects—all connected. No more data silos or duplicate entry.",
      benefit: "See everything in one place, instantly",
    },
    {
      icon: Zap,
      title: "Lightning Fast & Modern",
      description: "Built with cutting-edge technology. No legacy bloat. Everything loads instantly, even with thousands of records.",
      benefit: "10x faster than traditional systems",
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Bank-level encryption, role-based access, automated backups. Your data is safer than in spreadsheets.",
      benefit: "Sleep well knowing your data is protected",
    },
    {
      icon: Brain,
      title: "AI-Powered Automation",
      description: "Intelligent workflows that learn your patterns. Automate repetitive tasks, generate insights, predict needs.",
      benefit: "Save 15-20 hours per week on manual work",
    },
    {
      icon: BookOpen,
      title: "Complete Training & Support",
      description: "Full documentation, video tutorials, and hands-on training. Your team will be productive from day one.",
      benefit: "Your team adopts it, not fights it",
    },
  ];

  const platformBenefits = [
    "Replace 8+ tools with one platform",
    "Eliminate all spreadsheets",
    "Automate 50% of manual processes",
    "Real-time dashboards & insights",
    "Mobile access from anywhere",
    "Own your data forever",
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-40">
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
          className="absolute top-10 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-10 left-10 w-96 h-96 bg-accent/15 rounded-full blur-3xl"
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
                              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)`,
            backgroundSize: "50px 50px"
          }}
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
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-block mb-4"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-secondary/20 rounded-full blur-xl" />
              <Network className="w-16 h-16 text-secondary relative z-10" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            One Custom Platform.{" "}
            <span className="text-secondary">All Your Operations.</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to run your business—CRM, accounting, workflows, automation, reporting—all in one unified system.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative bg-card p-6 rounded-xl border-2 border-border hover:border-secondary transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden"
              >
                {/* Animated gradient background */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-accent/5 to-secondary/10"
                />

                {/* Icon with pulse animation */}
                <motion.div
                  initial={{ scale: 0.8, rotate: -10 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  className="relative z-10 mb-4"
                >
                  <div className="relative inline-block">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                      className="absolute inset-0 bg-secondary/30 rounded-lg blur-md"
                    />
                    <div className="p-4 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors relative z-10">
                      <Icon className="w-8 h-8 text-secondary" strokeWidth={1.5} />
                    </div>
                  </div>
                </motion.div>

                <div className="relative z-10">
                  <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Benefit highlight */}
                  <div className="flex items-start gap-2 p-3 bg-secondary/5 rounded-lg border border-secondary/20">
                    <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-secondary">{feature.benefit}</span>
                  </div>
                </div>

                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>

        {/* Platform Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-gradient-to-br from-secondary/10 via-card to-accent/10 p-8 md:p-12 rounded-2xl border-2 border-secondary/30 shadow-2xl relative overflow-hidden">
            {/* Animated background pattern */}
            <motion.div
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear"
              }}
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `radial-gradient(circle at 20% 50%, hsl(var(--secondary)) 0%, transparent 50%),
                                  radial-gradient(circle at 80% 80%, hsl(var(--accent)) 0%, transparent 50%)`,
                backgroundSize: "200% 200%"
              }}
            />

            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-primary mb-6 text-center">
                What You Get With Your Custom Platform
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {platformBenefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="flex items-center gap-3 p-4 bg-background/50 rounded-lg border border-border/50 backdrop-blur-sm"
                  >
                    <div className="p-2 rounded-full bg-secondary/20">
                      <CheckCircle2 className="w-5 h-5 text-secondary" />
                    </div>
                    <span className="font-semibold text-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <div className="text-center">
                <Button asChild size="lg" className="text-lg px-8 py-6 group">
                  <Link to="/contact" className="flex items-center gap-2">
                    Get Your Custom Platform Built
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <p className="text-sm text-muted-foreground mt-4">
                  Start with a free Operations Audit to see exactly what's possible
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
