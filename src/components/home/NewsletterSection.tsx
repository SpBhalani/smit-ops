import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink, BookOpen, Calendar, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { newsletters, getLatestNewsletters, type Newsletter } from "@/data/newsletters";

export const NewsletterSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  
  // Get latest newsletters (excluding featured) for the carousel
  const displayNewsletters = getLatestNewsletters();
  
  // Responsive items per view - show 1 on mobile, 2 on tablet, 3 on desktop
  const getItemsPerView = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth < 768) return 1; // Mobile: 1 item
    if (window.innerWidth < 1024) return 2; // Tablet: 2 items
    return 3; // Desktop: 3 items
  };

  const [itemsPerView, setItemsPerView] = useState(getItemsPerView());

  // Update items per view on resize
  useEffect(() => {
    const handleResize = () => {
      setItemsPerView(getItemsPerView());
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-rotate carousel (one-by-one with longer delay)
  useEffect(() => {
    if (displayNewsletters.length === 0) return;
    
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev >= displayNewsletters.length - 1 ? 0 : prev + 1));
    }, 6000); // Increased from 4000ms to 6000ms (6 seconds)

    return () => clearInterval(interval);
  }, [displayNewsletters.length]);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => {
      if (newDirection === 1) {
        return prev >= displayNewsletters.length - 1 ? 0 : prev + 1;
      } else {
        return prev === 0 ? displayNewsletters.length - 1 : prev - 1;
      }
    });
  };

  // Calculate visible newsletters - show itemsPerView items, but slide one at a time
  const getVisibleNewsletters = () => {
    const visible: Newsletter[] = [];
    for (let i = 0; i < itemsPerView; i++) {
      const index = (currentIndex + i) % displayNewsletters.length;
      visible.push(displayNewsletters[index]);
    }
    return visible;
  };

  const visibleNewsletters = getVisibleNewsletters();

  if (displayNewsletters.length === 0) {
    return null;
  }

  return (
    <section className="relative py-20 bg-muted/30 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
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
          className="absolute top-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 60, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 18,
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
              <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl" />
              <BookOpen className="w-16 h-16 text-accent relative z-10" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Insights on Operations &{" "}
            <span className="text-accent">Digital Transformation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Practical advice, real case studies, and proven frameworks for growing businesses
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-7xl mx-auto">
          <div className="relative">
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 100 : -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -100 : 100 }}
                  transition={{
                    x: { 
                      type: "spring", 
                      stiffness: 400, 
                      damping: 40,
                      duration: 0.6
                    },
                    opacity: { duration: 0.4 },
                  }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {visibleNewsletters.map((newsletter, index) => (
                    <motion.div
                      key={`${newsletter.id}-${currentIndex}-${index}`}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ 
                        duration: 0.5, 
                        delay: index * 0.1,
                        ease: "easeOut"
                      }}
                      whileHover={{ y: -8, scale: 1.02 }}
                      className="group bg-card rounded-xl border-2 border-border hover:border-accent transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden"
                    >
                      <div className="p-6 h-full flex flex-col">
                        {/* Category badge */}
                        <div className="flex items-center justify-between mb-4">
                          <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-semibold">
                            {newsletter.category}
                          </span>
                          <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3, delay: index * 0.2 }}
                          >
                            <TrendingUp className="w-5 h-5 text-accent/50" />
                          </motion.div>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors line-clamp-2">
                          {newsletter.title}
                        </h3>

                        {/* Description */}
                        <p className="text-muted-foreground mb-4 flex-grow line-clamp-3">
                          {newsletter.description}
                        </p>

                        {/* Meta info */}
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{newsletter.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            <span>{newsletter.readTime}</span>
                          </div>
                        </div>

                        {/* CTA */}
                        <a
                          href={newsletter.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all"
                        >
                          Read on LinkedIn
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>

                      {/* Hover effect overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation arrows */}
            {displayNewsletters.length > itemsPerView && (
              <>
                <button
                  onClick={() => paginate(-1)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 p-3 bg-background/90 backdrop-blur-sm rounded-full border border-border hover:border-accent transition-all shadow-lg hover:scale-110"
                  aria-label="Previous newsletters"
                >
                  <ArrowRight className="w-5 h-5 rotate-180" />
                </button>
                <button
                  onClick={() => paginate(1)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 p-3 bg-background/90 backdrop-blur-sm rounded-full border border-border hover:border-accent transition-all shadow-lg hover:scale-110"
                  aria-label="Next newsletters"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Dots indicator */}
            {displayNewsletters.length > itemsPerView && (
              <div className="flex justify-center gap-2 mt-8">
                {displayNewsletters.map((_, index) => {
                  const isActive = index === currentIndex;
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        setDirection(index > currentIndex ? 1 : -1);
                        setCurrentIndex(index);
                      }}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-8 bg-accent"
                          : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
                      }`}
                      aria-label={`Go to newsletter ${index + 1}`}
                    />
                  );
                })}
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
              <Link to="/newsletter" className="flex items-center gap-2">
                View All Newsletter Articles
                <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
