import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, Clock, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export const FinalCTA = () => {
  const trustIndicators = [
    "100% Free—No hidden costs, no obligations",
    "No sales pitch—just honest analysis of your operations",
    "Get a custom roadmap even if we don't work together",
    "See exactly what's possible for your business",
  ];

  return (
    <section className="relative py-20 bg-primary text-primary-foreground overflow-hidden">
      {/* Enhanced animated background */}
      <div className="absolute inset-0">
        {/* Pulsing gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
        />

        {/* Animated particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut"
            }}
            className="absolute w-2 h-2 bg-secondary rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Urgency Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="inline-block mb-4"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-destructive/30 rounded-full blur-xl animate-pulse" />
                <AlertCircle className="w-16 h-16 text-destructive relative z-10" />
              </div>
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              If Not Today, Then{" "}
              <span className="text-destructive">When?</span>
            </h2>
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl md:text-3xl font-semibold mb-4"
            >
              Your Digital Transformation Starts With One Conversation
            </motion.p>
            
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Every day you wait is another day of chaos, inefficiency, and lost revenue. 
              The first step to growth is <span className="text-secondary font-bold">100% free</span>—so why wait?
            </p>
          </motion.div>

          {/* Main CTA Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-primary-foreground/10 backdrop-blur-md rounded-2xl p-8 md:p-12 border-2 border-secondary/30 shadow-2xl mb-8"
          >
            {/* Urgency timer visual */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Clock className="w-8 h-8 text-destructive" />
              </motion.div>
              <p className="text-lg font-semibold text-destructive">
                Don't let another week pass in chaos
              </p>
            </div>

            <div className="text-center space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Let's Talk About Your Business
              </h3>
              
              <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
                Discussing your digital transformation with me is the first step to your growth. 
                It's <span className="text-secondary font-bold">completely free</span>, takes 30 minutes, 
                and you'll walk away with a clear roadmap—even if we don't work together.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Button 
                  asChild 
                  size="lg" 
                  variant="secondary" 
                  className="text-lg px-8 py-6 group relative overflow-hidden hover:bg-secondary hover:text-secondary-foreground"
                >
                  <Link to="/contact" className="flex items-center gap-2 relative z-10">
                    <motion.div
                      animate={{ x: [-100, 100] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent z-0"
                    />
                    <span className="relative z-10">Book Your Free Operations Audit</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
                  </Link>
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
                    to="/contact" 
                    className="flex items-center gap-2"
                    style={{
                      color: 'inherit'
                    }}
                  >
                    <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Start the Conversation
                  </Link>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-primary-foreground/20">
                {trustIndicators.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="flex items-center gap-3 text-left"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
                    >
                      <Check className="w-6 h-6 text-secondary flex-shrink-0" />
                    </motion.div>
                    <span className="opacity-90 font-medium">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bottom urgency message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-center"
          >
            <p className="text-lg opacity-80 italic">
              "The best time to start was yesterday. The second best time is{" "}
              <span className="text-secondary font-bold not-italic">right now</span>."
            </p>
            <p className="text-sm opacity-60 mt-2">
              Your competitors aren't waiting. Neither should you.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
