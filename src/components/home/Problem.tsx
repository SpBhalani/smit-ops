import { FileSpreadsheet, Boxes, Building2, AlertTriangle, TrendingDown, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const Problem = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById("problem-section");
    if (section) observer.observe(section);

    return () => {
      if (section) observer.unobserve(section);
    };
  }, []);

  const problems = [
    {
      icon: FileSpreadsheet,
      title: "Spreadsheet Chaos",
      description: "You're managing critical business data in Excel. Version control is a nightmare. Someone always has the 'latest' file. Formulas break. Data gets corrupted. And you're one accidental delete away from losing everything.",
      pain: "Hours wasted tracking down the right version",
      stat: "3-5 hours/week",
    },
    {
      icon: Boxes,
      title: "Tool Overload",
      description: "You're juggling 8+ different tools: one for CRM, another for accounting, a separate project management tool, email marketing platform, inventory system... The list never ends. Data lives in silos. Nothing talks to each other.",
      pain: "Switching between apps kills productivity",
      stat: "40% time lost",
    },
    {
      icon: Building2,
      title: "The Wrong Fit",
      description: "Enterprise ERPs cost $50K+ and take 12+ months to implement. Off-the-shelf solutions almost work but force you to change your processes. You end up paying for features you don't need and missing ones you do.",
      pain: "Paying for someone else's workflow",
      stat: "$500-2000/month",
    },
  ];

  return (
    <section id="problem-section" className="relative py-20 bg-muted/50 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-0 w-96 h-96 bg-destructive/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -80, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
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
            <AlertTriangle className="w-12 h-12 text-destructive mx-auto" />
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Sound Familiar?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            If you're nodding your head right now, you're not alone. Every growing business hits this wall.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            return (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative bg-card p-8 rounded-xl border-2 border-border hover:border-destructive/50 transition-all duration-300 shadow-lg hover:shadow-xl group"
              >
                {/* Animated background effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-destructive/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Icon with animation */}
                <motion.div
                  initial={{ rotate: -10, scale: 0.8 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 + 0.2 }}
                  className="relative z-10 mb-6"
                >
                  <div className="relative inline-block">
                    <div className="absolute inset-0 bg-destructive/20 rounded-lg blur-xl group-hover:blur-2xl transition-all duration-300" />
                    <Icon className="w-14 h-14 text-destructive relative z-10" strokeWidth={1.5} />
                  </div>
                </motion.div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-destructive transition-colors">
                    {problem.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {problem.description}
                  </p>
                  
                  {/* Pain point highlight */}
                  <div className="flex items-center gap-2 mb-3 p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                    <TrendingDown className="w-4 h-4 text-destructive flex-shrink-0" />
                    <span className="text-sm font-semibold text-destructive">{problem.pain}</span>
                  </div>
                  
                  {/* Stat badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
                    <Clock className="w-4 h-4 text-accent" />
                    <span className="text-sm font-bold text-accent">{problem.stat}</span>
                  </div>
                </div>

                {/* Decorative corner element */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-destructive/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </div>

        {/* Conversion-focused CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="bg-card p-8 rounded-2xl border-2 border-secondary/30 shadow-xl relative overflow-hidden">
            {/* Animated background gradient */}
            <motion.div
              animate={{
                backgroundPosition: ["0% 0%", "100% 100%"],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "linear"
              }}
              className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-accent/10 to-secondary/10 bg-[length:200%_200%] opacity-50"
            />
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-primary mb-4">
                There's a Better Way
              </h3>
              <p className="text-xl text-muted-foreground mb-6 max-w-2xl mx-auto">
                A system built for <span className="text-secondary font-bold">YOUR</span> business, not someone else's. 
                One platform that replaces all your tools and spreadsheets.
              </p>
              <motion.a
                href="/contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-8 py-4 bg-secondary text-secondary-foreground rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                See How It Works →
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
