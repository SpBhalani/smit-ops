import { Quote, Star, TrendingUp, Users, Award } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  image?: string;
  content: string;
  results: string[];
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    name: "Pankaj Khokhani",
    role: "Founder",
    company: "Microtek CNC",
    content: "Honestly, I didn't realize how much time we were wasting until Smit showed us. We were juggling spreadsheets, multiple apps, and paper records, it was chaos. But now I can see exactly where every order stands at any moment. It's like we finally have control of our business. Smit understood our needs and provided a solution that has transformed our operations.",
    results: ["15+ hours/week saved", "Better decision-making", "Complete control"],
    rating: 5,
  },
  {
    name: "Paras Suvagiya",
    role: "Sales & Marketing Executive",
    company: "Treonya Environmental Solutions Pvt Ltd",
    content: "The worst part was constantly chasing people for updates. 'Where are we on this project?' 'What's the status of that certificate?' It was exhausting. Now, everything is right there when I need it. Our clients notice the difference too, we're more responsive and professional. He did a great job of understanding our needs and providing a solution that has transformed how we work together.",
    results: ["No more chasing updates", "Better client relationships", "Team alignment"],
    rating: 5,
  },
  {
    name: "Billy Coulis",
    role: "CEO",
    company: "Pillar Point Properties",
    content: "We were using so many different tools that nothing connected. I'd have to piece together information from five different places just to understand what was happening. Now? Everything flows together seamlessly. I can see the full picture from a lead coming in, to the property showing, to closing the deal, to the financials. The insights we're getting now are things I never even knew I was missing. It's made us a much smarter business.",
    results: ["Complete visibility", "Smarter decisions", "Seamless operations"],
    rating: 5,
  },
];

const TestimonialCard = ({ testimonial, index }: { testimonial: Testimonial; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.2,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ y: -12, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative bg-card p-8 rounded-2xl border-2 border-border hover:border-secondary transition-all duration-300 shadow-xl hover:shadow-2xl group overflow-hidden"
    >
      {/* Animated background gradient */}
      <motion.div
        animate={{
          background: isHovered
            ? "linear-gradient(135deg, hsl(var(--secondary)) 0%, hsl(var(--accent)) 100%)"
            : "linear-gradient(135deg, hsl(var(--secondary)/0.05) 0%, hsl(var(--accent)/0.05) 100%)",
        }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 opacity-10 group-hover:opacity-20"
      />

      {/* Quote icon */}
      <div className="relative z-10 mb-6">
        <motion.div
          animate={{ rotate: isHovered ? [0, -10, 10, 0] : 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block"
        >
          <div className="p-3 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
            <Quote className="w-8 h-8 text-secondary" fill="currentColor" />
          </div>
        </motion.div>
      </div>

      {/* Rating stars */}
      <div className="relative z-10 flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.2 + i * 0.1 }}
          >
            <Star className="w-5 h-5 text-accent fill-accent" />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <p className="relative z-10 text-foreground mb-6 leading-relaxed text-lg">
        "{testimonial.content}"
      </p>

      {/* Results */}
      <div className="relative z-10 grid grid-cols-3 gap-3 mb-6">
        {testimonial.results.map((result, i) => (
          <motion.div
            key={result}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.2 + 0.4 + i * 0.1 }}
            whileHover={{ scale: 1.1 }}
            className="text-center p-3 bg-secondary/5 rounded-lg border border-secondary/20 group-hover:bg-secondary/10 transition-colors"
          >
            <p className="text-xs font-semibold text-secondary">{result}</p>
          </motion.div>
        ))}
      </div>

      {/* Author */}
      <div className="relative z-10 flex items-center gap-4 pt-6 border-t border-border">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white font-bold text-lg">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
};

const StatCard = ({ icon: Icon, value, label, delay }: { 
  icon: any; 
  value: string; 
  label: string; 
  delay: number;
}) => {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.match(/\d+/)?.[0] || "0");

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

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, type: "spring" }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-card p-6 rounded-xl border-2 border-border hover:border-secondary transition-all duration-300 shadow-lg text-center group"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        className="inline-block mb-4"
      >
        <div className="p-4 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
          <Icon className="w-8 h-8 text-secondary" />
        </div>
      </motion.div>
      <p className="text-4xl font-bold text-primary mb-2">
        {value.includes("%") ? `${count}%` : value.includes("+") ? `${count}+` : value}
      </p>
      <p className="text-sm text-muted-foreground font-medium">{label}</p>
    </motion.div>
  );
};

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-20 bg-muted/30 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-30">
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            x: [0, 80, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-0 w-96 h-96 bg-secondary/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -70, 0],
            y: [0, 50, 0],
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
          className="max-w-3xl mx-auto text-center mb-16"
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
              <Award className="w-16 h-16 text-accent relative z-10" />
            </div>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Trusted by Growing Businesses
          </h2>
          <p className="text-xl text-muted-foreground">
            See how businesses like yours transformed their operations
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-16">
          <StatCard
            icon={Users}
            value="15+"
            label="Businesses Transformed"
            delay={0.1}
          />
          <StatCard
            icon={TrendingUp}
            value="60%"
            label="Time Saved Weekly"
            delay={0.2}
          />
          <StatCard
            icon={Award}
            value="100%"
            label="Client Satisfaction"
            delay={0.3}
          />
          <StatCard
            icon={Star}
            value="5.0"
            label="Average Rating"
            delay={0.4}
          />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-12">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-secondary/10 via-accent/10 to-secondary/10 p-8 rounded-2xl border-2 border-secondary/30 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-primary mb-4">
              Ready to Join Them?
            </h3>
            <p className="text-muted-foreground mb-6">
              Book a free Operations Audit and see how we can transform your business
            </p>
            <Button asChild size="lg" className="text-lg px-8 py-6">
              <Link to="/contact">Book Your Free Audit</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

