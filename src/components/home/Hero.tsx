import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Sparkles, TrendingUp, Users, DollarSign, Settings, BarChart3, Zap, Database, Mail, Target, Briefcase, FileText, Calendar, MessageSquare, TrendingDown, Activity, Award, Clock, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Typing animation component
const TypingText = ({ 
  texts, 
  className = "" 
}: { 
  texts: string[]; 
  className?: string;
}) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const currentFullText = texts[currentTextIndex];
    
    const handleTyping = () => {
      if (!isDeleting) {
        if (currentText.length < currentFullText.length) {
          setCurrentText(currentFullText.slice(0, currentText.length + 1));
          setTypingSpeed(100);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1));
          setTypingSpeed(50);
        } else {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
          setTypingSpeed(500);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, texts, typingSpeed]);

  return (
    <span className={className}>
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  );
};

// Dashboard Card Component
const DashboardCard = ({ 
  icon: Icon, 
  title, 
  value, 
  change, 
  delay,
  color 
}: { 
  icon: any;
  title: string;
  value: string;
  change: string;
  delay: number;
  color: "secondary" | "accent";
}) => {
  const bgColor = color === "secondary" ? "bg-secondary/10" : "bg-accent/10";
  const textColor = color === "secondary" ? "text-secondary" : "text-accent";
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="bg-card border border-border rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between mb-3">
        <div className={`p-2 rounded-lg ${bgColor}`}>
          <Icon className={`w-5 h-5 ${textColor}`} />
        </div>
        <span className="text-xs font-semibold text-muted-foreground">{title}</span>
      </div>
      <div className="space-y-1">
        <div className="text-2xl font-bold text-primary">{value}</div>
        <div className="flex items-center gap-1 text-xs">
          <TrendingUp className="w-3 h-3 text-secondary" />
          <span className="text-secondary font-medium">{change}</span>
        </div>
      </div>
    </motion.div>
  );
};


// Advantage Box Component
const AdvantageBox = ({
  label,
  side,
  left,
  index,
  topOffset = 0
}: {
  label: string;
  side: "top" | "bottom";
  left: number;
  index: number;
  topOffset?: number;
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Calculate final position - closer to the main box, responsive for mobile
  const baseOffset = isMobile ? (side === "bottom" ? -30 : -30) : (side === "bottom" ? -40 : -40);
  const collisionOffset = topOffset * (isMobile ? 40 : 60);
  const finalOffset = baseOffset - collisionOffset;
  
  // Random slight rotation for "cross" effect
  const rotation = (index % 3 - 1) * 4; // -4, 0, 4 degrees pattern
  
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        scale: 0,
        rotate: rotation,
      }}
      animate={{ 
        opacity: 1, 
        scale: [0, 1.3, 1], // Bounce effect: scale up then settle
        rotate: rotation,
      }}
      transition={{ 
        opacity: { duration: 0.3, delay: 0.5 + index * 0.2 },
        scale: { 
          duration: 0.8, 
          delay: 0.5 + index * 0.2,
          times: [0, 0.5, 1],
          ease: [0.34, 1.56, 0.64, 1] // Bounce easing
        },
        rotate: { duration: 0.8, delay: 0.5 + index * 0.2 }
      }}
      className={`hidden md:block absolute z-30 w-56 max-w-[90%]`}
      style={{ 
        left: `${left}%`, 
        top: side === "top" ? `${finalOffset}px` : "auto",
        bottom: side === "bottom" ? `${finalOffset}px` : "auto",
        transform: `translateX(-50%)`,
      }}
    >
      <motion.div 
        className="bg-secondary/10 backdrop-blur-sm border border-secondary/20 rounded-lg px-3 py-2 shadow-lg hover:shadow-xl transition-shadow"
        whileHover={{ scale: 1.05, rotate: rotation + 2 }}
        animate={{
          y: side === "bottom" ? [0, -6, 0] : [0, 6, 0] // Continuous floating after bounce
        }}
        transition={{
          y: {
            duration: 2.5,
            delay: 1.3 + index * 0.2,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        <div className="flex items-start gap-2">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              delay: 0.7 + index * 0.2, 
              type: "spring", 
              stiffness: 300,
              damping: 10
            }}
          >
            <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
          </motion.div>
          <span className="text-xs font-medium text-secondary leading-relaxed">{label}</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Mobile Advantage Box Component (appears above main box)
const MobileAdvantageBox = ({
  label,
  index
}: {
  label: string;
  index: number;
}) => {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        scale: 0.8,
        y: -10
      }}
      animate={{ 
        opacity: 1, 
        scale: 1,
        y: 0
      }}
      transition={{ 
        opacity: { duration: 0.3, delay: 0.3 + index * 0.1 },
        scale: { 
          duration: 0.4, 
          delay: 0.3 + index * 0.1,
          ease: "easeOut"
        },
        y: { 
          duration: 0.4, 
          delay: 0.3 + index * 0.1,
          ease: "easeOut"
        }
      }}
      className="md:hidden"
    >
      <div className="bg-secondary/10 backdrop-blur-sm border border-secondary/20 rounded-lg px-2 py-1.5 shadow-md">
        <div className="flex items-center gap-1.5">
          <Check className="w-3 h-3 text-secondary flex-shrink-0" />
          <span className="text-[10px] font-medium text-secondary leading-tight">{label}</span>
        </div>
      </div>
    </motion.div>
  );
};

// Dashboard Overview View
const DashboardOverviewView = () => {
  // Calculate positions and prevent collisions
  const advantages = [
    { 
      label: "Real-time KPIs from all modules", 
      fromX: 80, 
      fromY: 60, 
      featureTop: 20,
      featureBottom: 50,
      side: "top" as const, 
      leftPercent: 15 
    },
    { 
      label: "AI-powered insights", 
      fromX: 320, 
      fromY: 120, 
      featureTop: 100,
      featureBottom: 180,
      side: "top" as const, 
      leftPercent: 50 
    },
    { 
      label: "One-click access to all modules", 
      fromX: 200, 
      fromY: 200, 
      featureTop: 200,
      featureBottom: 240,
      side: "bottom" as const, 
      leftPercent: 35 
    },
  ];

  // Group advantages by side and calculate offsets
  const topAdvantages = advantages.filter(a => a.side === "top");
  const bottomAdvantages = advantages.filter(a => a.side === "bottom");

  return (
    <>
      {/* Desktop Advantage Boxes Outside - positioned at top/bottom */}
      {advantages.map((adv, i) => {
        const sameSideAdvantages = adv.side === "top" ? topAdvantages : bottomAdvantages;
        const indexInSameSide = sameSideAdvantages.findIndex(a => a.label === adv.label);
        return (
          <AdvantageBox
            key={i}
            label={adv.label}
            side={adv.side}
            left={adv.leftPercent}
            index={i}
            topOffset={indexInSameSide}
          />
        );
      })}
      
      {/* Mobile Advantage Boxes - above main box */}
      <div className="md:hidden absolute -top-6 left-0 right-0 flex flex-wrap justify-center gap-2 px-2">
        {advantages.map((adv, i) => (
          <MobileAdvantageBox key={i} label={adv.label} index={i} />
        ))}
      </div>
    </>
  );
};

// Dashboard Overview View - Content Only (for inside dashboard)
const DashboardOverviewViewContent = () => {
  return (
    <>
      <div className="flex items-center gap-2 md:gap-3 pb-3 md:pb-4 border-b border-border mb-4 md:mb-6">
        <div className="p-2 md:p-3 rounded-lg bg-secondary/10">
          <BarChart3 className="w-5 h-5 md:w-6 md:h-6 text-secondary" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-bold text-primary">Dashboard Overview</h3>
          <p className="text-[10px] md:text-xs text-muted-foreground">Unified Business Platform</p>
        </div>
      </div>

      {/* Sample Dashboard UI */}
      <div className="bg-card border border-border rounded-xl p-2 md:p-4 space-y-2 md:space-y-4 relative overflow-hidden">
        {/* KPI Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 md:gap-3">
          {[
            { label: "Revenue", value: "$124.5K", color: "secondary" },
            { label: "Customers", value: "1,247", color: "secondary" },
            { label: "Orders", value: "342", color: "accent" },
            { label: "Growth", value: "+24%", color: "secondary" },
          ].map((kpi, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-muted/30 rounded-lg p-1.5 md:p-3 border border-border overflow-hidden"
            >
              <div className="text-[9px] md:text-xs text-muted-foreground mb-0.5 md:mb-1 truncate">{kpi.label}</div>
              <div className="text-xs md:text-lg font-bold text-primary truncate">{kpi.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Chart Area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-muted/20 rounded-lg p-2 md:p-4 border border-border overflow-hidden"
        >
          <div className="flex items-center justify-between mb-1.5 md:mb-3">
            <span className="text-[10px] md:text-sm font-semibold text-primary truncate">Performance Trend</span>
            <Zap className="w-3 h-3 md:w-4 md:h-4 text-accent flex-shrink-0" />
          </div>
          <div className="flex items-end justify-between gap-0.5 md:gap-2 h-12 md:h-24">
            {[65, 80, 55, 90, 75, 85, 70].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-secondary to-secondary/60 rounded-t"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap gap-1 md:gap-2"
        >
          {["CRM", "Finance", "Orders", "Reports"].map((action, i) => (
            <div
              key={i}
              className="px-1.5 md:px-3 py-1 md:py-2 bg-secondary/10 rounded-lg text-[9px] md:text-xs font-medium text-secondary border border-secondary/20"
            >
              {action}
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
};

// Finance Module View - Advantage Boxes Only (for outside dashboard)
const FinanceModuleView = () => {
  const advantages = [
    { 
      label: "Quick entry saves time", 
      fromX: 120, 
      fromY: 180, 
      featureTop: 20,
      featureBottom: 180,
      side: "top" as const, 
      leftPercent: 20 
    },
    { 
      label: "Auto-categorization", 
      fromX: 280, 
      fromY: 120, 
      featureTop: 20,
      featureBottom: 180,
      side: "top" as const, 
      leftPercent: 50 
    },
    { 
      label: "Real-time financial summary", 
      fromX: 200, 
      fromY: 280, 
      featureTop: 280,
      featureBottom: 320,
      side: "bottom" as const, 
      leftPercent: 35 
    },
  ];

  const topAdvantages = advantages.filter(a => a.side === "top");
  const bottomAdvantages = advantages.filter(a => a.side === "bottom");

  return (
    <>
      {/* Advantage Boxes Outside */}
      {advantages.map((adv, i) => {
        const sameSideAdvantages = adv.side === "top" ? topAdvantages : bottomAdvantages;
        const indexInSameSide = sameSideAdvantages.findIndex(a => a.label === adv.label);
        return (
          <AdvantageBox
            key={i}
            label={adv.label}
            side={adv.side}
            left={adv.leftPercent}
            index={i}
            topOffset={indexInSameSide}
          />
        );
      })}
    </>
  );
};

// Finance Module View - Content Only (for inside dashboard)
const FinanceModuleViewContent = () => {
  return (
    <>
      <div className="flex items-center gap-2 md:gap-3 pb-3 md:pb-4 border-b border-border mb-4 md:mb-6">
        <div className="p-2 md:p-3 rounded-lg bg-accent/10">
          <DollarSign className="w-5 h-5 md:w-6 md:h-6 text-accent" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-bold text-primary">Finance Module</h3>
          <p className="text-[10px] md:text-xs text-muted-foreground">Complete Accounting Solution</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 relative">
        {/* Left: Entry Modal */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-xl p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h4 className="text-xs md:text-sm font-semibold text-primary">New Transaction</h4>
            <X className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground" />
          </div>
          <div className="space-y-1.5 md:space-y-2">
            <div className="space-y-0.5 md:space-y-1">
              <label className="text-[10px] md:text-xs text-muted-foreground">Type</label>
              <select className="w-full text-[10px] md:text-xs p-1.5 md:p-2 border rounded bg-background">
                <option>Income</option>
                <option>Expense</option>
              </select>
            </div>
            <div className="space-y-0.5 md:space-y-1">
              <label className="text-[10px] md:text-xs text-muted-foreground">Amount</label>
              <input className="w-full text-[10px] md:text-xs p-1.5 md:p-2 border rounded bg-background" placeholder="$0.00" />
            </div>
            <div className="space-y-0.5 md:space-y-1">
              <label className="text-[10px] md:text-xs text-muted-foreground">Category</label>
              <select className="w-full text-[10px] md:text-xs p-1.5 md:p-2 border rounded bg-background">
                <option>Select category</option>
              </select>
            </div>
            <button className="w-full text-[10px] md:text-xs py-1.5 md:py-2 bg-secondary text-white rounded">Save Transaction</button>
          </div>
        </motion.div>

        {/* Right: Transactions List */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-xl p-2 md:p-4 space-y-1.5 md:space-y-2 overflow-hidden"
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs md:text-sm font-semibold text-primary">Recent Transactions</h4>
            <Settings className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground" />
          </div>
          {[
            { type: "Income", desc: "Client Payment", amount: "+$5,000", color: "text-secondary" },
            { type: "Expense", desc: "Office Supplies", amount: "-$250", color: "text-destructive" },
            { type: "Income", desc: "Consulting Fee", amount: "+$2,500", color: "text-secondary" },
          ].map((txn, i) => (
            <div key={i} className="flex items-center justify-between p-1.5 md:p-2 bg-muted/20 rounded text-[10px] md:text-xs">
              <div>
                <div className="font-medium text-foreground">{txn.desc}</div>
                <div className="text-muted-foreground">{txn.type}</div>
              </div>
              <div className={`font-bold ${txn.color}`}>{txn.amount}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Financial Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-2 md:mt-4 bg-card border border-border rounded-xl p-2 md:p-4 relative overflow-hidden"
      >
        <div className="grid grid-cols-3 gap-1 md:gap-4">
          <div className="min-w-0">
            <div className="text-[9px] md:text-xs text-muted-foreground mb-0.5 md:mb-1 truncate">Total Income</div>
            <div className="text-xs md:text-lg font-bold text-secondary truncate">$124.5K</div>
          </div>
          <div className="min-w-0">
            <div className="text-[9px] md:text-xs text-muted-foreground mb-0.5 md:mb-1 truncate">Total Expenses</div>
            <div className="text-xs md:text-lg font-bold text-destructive truncate">$45.2K</div>
          </div>
          <div className="min-w-0">
            <div className="text-[9px] md:text-xs text-muted-foreground mb-0.5 md:mb-1 truncate">Net Profit</div>
            <div className="text-xs md:text-lg font-bold text-primary truncate">$79.3K</div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

// CRM Module View - Advantage Boxes Only (for outside dashboard)
const CRMModuleView = () => {
  const advantages = [
    { 
      label: "Complete customer history", 
      fromX: 80, 
      fromY: 120, 
      featureTop: 20,
      featureBottom: 180,
      side: "top" as const, 
      leftPercent: 15 
    },
    { 
      label: "Visual pipeline tracking", 
      fromX: 200, 
      fromY: 100, 
      featureTop: 20,
      featureBottom: 180,
      side: "top" as const, 
      leftPercent: 35 
    },
    { 
      label: "Automated activity tracking", 
      fromX: 320, 
      fromY: 140, 
      featureTop: 20,
      featureBottom: 180,
      side: "bottom" as const, 
      leftPercent: 55 
    },
  ];

  const topAdvantages = advantages.filter(a => a.side === "top");
  const bottomAdvantages = advantages.filter(a => a.side === "bottom");

  return (
    <>
      {/* Desktop Advantage Boxes Outside */}
      {advantages.map((adv, i) => {
        const sameSideAdvantages = adv.side === "top" ? topAdvantages : bottomAdvantages;
        const indexInSameSide = sameSideAdvantages.findIndex(a => a.label === adv.label);
        return (
          <AdvantageBox
            key={i}
            label={adv.label}
            side={adv.side}
            left={adv.leftPercent}
            index={i}
            topOffset={indexInSameSide}
          />
        );
      })}
      
      {/* Mobile Advantage Boxes - above main box */}
      <div className="md:hidden absolute -top-12 left-0 right-0 flex flex-wrap justify-center gap-2 px-2">
        {advantages.map((adv, i) => (
          <MobileAdvantageBox key={i} label={adv.label} index={i} />
        ))}
      </div>
    </>
  );
};

// CRM Module View - Content Only (for inside dashboard)
const CRMModuleViewContent = () => {
  return (
    <>
      <div className="flex items-center gap-3 pb-4 border-b border-border mb-6">
        <div className="p-3 rounded-lg bg-secondary/10">
          <Users className="w-6 h-6 text-secondary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-primary">CRM Module</h3>
          <p className="text-xs text-muted-foreground">Customer Relationship Management</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 relative">
        {/* Contacts List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-xl p-3 space-y-2"
        >
          <div className="text-[10px] md:text-xs font-semibold text-primary mb-1.5 md:mb-2">Contacts</div>
          {[
            { name: "John Smith", company: "Acme Corp", status: "Active" },
            { name: "Sarah Johnson", company: "Tech Inc", status: "Lead" },
            { name: "Mike Davis", company: "Global Ltd", status: "Active" },
          ].map((contact, i) => (
            <div key={i} className="p-1.5 md:p-2 bg-muted/20 rounded text-[10px] md:text-xs">
              <div className="font-medium text-foreground">{contact.name}</div>
              <div className="text-muted-foreground">{contact.company}</div>
              <div className="text-secondary text-[9px] md:text-[10px] mt-0.5 md:mt-1">{contact.status}</div>
            </div>
          ))}
        </motion.div>

        {/* Deal Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-card border border-border rounded-xl p-2 md:p-3 space-y-1 md:space-y-2 overflow-hidden"
        >
          <div className="text-[10px] md:text-xs font-semibold text-primary mb-1.5 md:mb-2">Deal Pipeline</div>
          {[
            { stage: "Qualified", value: "$45K", color: "bg-secondary/20" },
            { stage: "Proposal", value: "$28K", color: "bg-accent/20" },
            { stage: "Negotiation", value: "$15K", color: "bg-secondary/20" },
          ].map((deal, i) => (
            <div key={i} className={`p-1.5 md:p-2 rounded ${deal.color} text-[10px] md:text-xs`}>
              <div className="font-medium text-foreground">{deal.stage}</div>
              <div className="text-secondary font-bold">{deal.value}</div>
            </div>
          ))}
        </motion.div>

        {/* Activity Feed */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-card border border-border rounded-xl p-2 md:p-3 space-y-1 md:space-y-2 overflow-hidden"
        >
          <div className="text-[10px] md:text-xs font-semibold text-primary mb-1.5 md:mb-2">Recent Activity</div>
          {[
            { action: "Call scheduled", time: "2h ago", icon: Calendar },
            { action: "Email sent", time: "5h ago", icon: Mail },
            { action: "Meeting completed", time: "1d ago", icon: Check },
          ].map((activity, i) => {
            const Icon = activity.icon;
            return (
              <div key={i} className="flex items-center gap-1.5 md:gap-2 p-1.5 md:p-2 bg-muted/20 rounded text-[10px] md:text-xs">
                <Icon className="w-2.5 h-2.5 md:w-3 md:h-3 text-secondary" />
                <div>
                  <div className="text-foreground">{activity.action}</div>
                  <div className="text-muted-foreground text-[9px] md:text-[10px]">{activity.time}</div>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </>
  );
};

// Marketing Module View - Advantage Boxes Only (for outside dashboard)
const MarketingModuleView = () => {
  const advantages = [
    { 
      label: "Unified campaign management", 
      fromX: 120, 
      fromY: 180, 
      featureTop: 20,
      featureBottom: 200,
      side: "top" as const, 
      leftPercent: 20 
    },
    { 
      label: "Real-time performance tracking", 
      fromX: 280, 
      fromY: 140, 
      featureTop: 20,
      featureBottom: 200,
      side: "bottom" as const, 
      leftPercent: 50 
    },
  ];

  const topAdvantages = advantages.filter(a => a.side === "top");
  const bottomAdvantages = advantages.filter(a => a.side === "bottom");

  return (
    <>
      {/* Desktop Advantage Boxes Outside */}
      {advantages.map((adv, i) => {
        const sameSideAdvantages = adv.side === "top" ? topAdvantages : bottomAdvantages;
        const indexInSameSide = sameSideAdvantages.findIndex(a => a.label === adv.label);
        return (
          <AdvantageBox
            key={i}
            label={adv.label}
            side={adv.side}
            left={adv.leftPercent}
            index={i}
            topOffset={indexInSameSide}
          />
        );
      })}
      
      {/* Mobile Advantage Boxes - above main box */}
      <div className="md:hidden absolute -top-12 left-0 right-0 flex flex-wrap justify-center gap-2 px-2">
        {advantages.map((adv, i) => (
          <MobileAdvantageBox key={i} label={adv.label} index={i} />
        ))}
      </div>
    </>
  );
};

// Marketing Module View - Content Only (for inside dashboard)
const MarketingModuleViewContent = () => {
  return (
    <>
      <div className="flex items-center gap-3 pb-4 border-b border-border mb-6">
        <div className="p-3 rounded-lg bg-secondary/10">
          <Target className="w-6 h-6 text-secondary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-primary">Marketing Module</h3>
          <p className="text-xs text-muted-foreground">Campaign Management</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 relative">
        {/* Campaign List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-xl p-4 space-y-3"
        >
          <div className="text-xs md:text-sm font-semibold text-primary mb-1.5 md:mb-2">Active Campaigns</div>
          {[
            { name: "Summer Sale", status: "Running", reach: "12.5K", color: "bg-secondary/20" },
            { name: "Newsletter", status: "Scheduled", reach: "8.2K", color: "bg-accent/20" },
            { name: "Product Launch", status: "Draft", reach: "0", color: "bg-muted/20" },
          ].map((campaign, i) => (
            <div key={i} className={`p-2 md:p-3 rounded ${campaign.color} border border-border`}>
              <div className="flex items-center justify-between mb-1 md:mb-2">
                <div className="font-medium text-foreground text-xs md:text-sm">{campaign.name}</div>
                <span className="text-[9px] md:text-xs px-1.5 md:px-2 py-0.5 md:py-1 bg-secondary/20 rounded text-secondary">{campaign.status}</span>
              </div>
              <div className="text-[10px] md:text-xs text-muted-foreground">Reach: {campaign.reach}</div>
            </div>
          ))}
        </motion.div>

        {/* Analytics */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-xl p-2 md:p-4 space-y-2 md:space-y-3 overflow-hidden"
        >
          <div className="text-xs md:text-sm font-semibold text-primary mb-1.5 md:mb-2">Campaign Performance</div>
          <div className="space-y-2 md:space-y-3">
            {[
              { metric: "Open Rate", value: "42%", trend: "+8%" },
              { metric: "Click Rate", value: "18%", trend: "+5%" },
              { metric: "Conversion", value: "12%", trend: "+3%" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center justify-between p-1.5 md:p-2 bg-muted/20 rounded">
                <div>
                  <div className="text-[10px] md:text-xs text-muted-foreground">{stat.metric}</div>
                  <div className="text-base md:text-lg font-bold text-primary">{stat.value}</div>
                </div>
                <div className="flex items-center gap-0.5 md:gap-1 text-[10px] md:text-xs text-secondary">
                  <TrendingUp className="w-2.5 h-2.5 md:w-3 md:h-3" />
                  {stat.trend}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
};

// HR Module View - Advantage Boxes Only (for outside dashboard)
const HRModuleView = () => {
  const advantages = [
    { 
      label: "Complete employee database", 
      fromX: 120, 
      fromY: 160, 
      featureTop: 20,
      featureBottom: 180,
      side: "top" as const, 
      leftPercent: 20 
    },
    { 
      label: "Automated attendance tracking", 
      fromX: 280, 
      fromY: 140, 
      featureTop: 20,
      featureBottom: 180,
      side: "bottom" as const, 
      leftPercent: 50 
    },
  ];

  const topAdvantages = advantages.filter(a => a.side === "top");
  const bottomAdvantages = advantages.filter(a => a.side === "bottom");

  return (
    <>
      {/* Desktop Advantage Boxes Outside */}
      {advantages.map((adv, i) => {
        const sameSideAdvantages = adv.side === "top" ? topAdvantages : bottomAdvantages;
        const indexInSameSide = sameSideAdvantages.findIndex(a => a.label === adv.label);
        return (
          <AdvantageBox
            key={i}
            label={adv.label}
            side={adv.side}
            left={adv.leftPercent}
            index={i}
            topOffset={indexInSameSide}
          />
        );
      })}
      
      {/* Mobile Advantage Boxes - above main box */}
      <div className="md:hidden absolute -top-12 left-0 right-0 flex flex-wrap justify-center gap-2 px-2">
        {advantages.map((adv, i) => (
          <MobileAdvantageBox key={i} label={adv.label} index={i} />
        ))}
      </div>
    </>
  );
};

// HR Module View - Content Only (for inside dashboard)
const HRModuleViewContent = () => {
  return (
    <>
      <div className="flex items-center gap-2 md:gap-3 pb-3 md:pb-4 border-b border-border mb-4 md:mb-6">
        <div className="p-2 md:p-3 rounded-lg bg-secondary/10">
          <Briefcase className="w-5 h-5 md:w-6 md:h-6 text-secondary" />
        </div>
        <div>
          <h3 className="text-base md:text-lg font-bold text-primary">HR Module</h3>
          <p className="text-[10px] md:text-xs text-muted-foreground">Human Resources Management</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4 relative">
        {/* Employee List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-xl p-2 md:p-4 space-y-1.5 md:space-y-2 overflow-hidden"
        >
          <div className="text-xs md:text-sm font-semibold text-primary mb-1.5 md:mb-3">Team Members</div>
          {[
            { name: "Alex Johnson", role: "Developer", status: "Active" },
            { name: "Maria Garcia", role: "Designer", status: "Active" },
            { name: "David Lee", role: "Manager", status: "On Leave" },
          ].map((emp, i) => (
            <div key={i} className="flex items-center justify-between p-1.5 md:p-2 bg-muted/20 rounded">
              <div>
                <div className="text-[10px] md:text-xs font-medium text-foreground">{emp.name}</div>
                <div className="text-[9px] md:text-[10px] text-muted-foreground">{emp.role}</div>
              </div>
              <span className={`text-[9px] md:text-[10px] px-1.5 md:px-2 py-0.5 md:py-1 rounded ${
                emp.status === "Active" ? "bg-secondary/20 text-secondary" : "bg-accent/20 text-accent"
              }`}>
                {emp.status}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Attendance & Leave */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-border rounded-xl p-2 md:p-4 space-y-1.5 md:space-y-3 overflow-hidden"
        >
          <div className="text-xs md:text-sm font-semibold text-primary mb-2 md:mb-3">Attendance Summary</div>
          <div className="space-y-1.5 md:space-y-2">
            <div className="flex items-center justify-between p-1.5 md:p-2 bg-muted/20 rounded">
              <div className="text-[10px] md:text-xs text-muted-foreground">Today's Attendance</div>
              <div className="text-xs md:text-sm font-bold text-secondary">96%</div>
            </div>
            <div className="flex items-center justify-between p-1.5 md:p-2 bg-muted/20 rounded">
              <div className="text-[10px] md:text-xs text-muted-foreground">Leave Balance</div>
              <div className="text-xs md:text-sm font-bold text-primary">12 days</div>
            </div>
            <div className="flex items-center justify-between p-1.5 md:p-2 bg-muted/20 rounded">
              <div className="text-[10px] md:text-xs text-muted-foreground">Pending Requests</div>
              <div className="text-xs md:text-sm font-bold text-accent">3</div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

// Animated Dashboard Carousel
const DashboardMockup = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { component: DashboardOverviewViewContent, title: "Dashboard" },
    { component: FinanceModuleViewContent, title: "Finance" },
    { component: CRMModuleViewContent, title: "CRM" },
    { component: MarketingModuleViewContent, title: "Marketing" },
    { component: HRModuleViewContent, title: "HR" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Change slide every 6 seconds

    return () => clearInterval(interval);
  }, [slides.length]);

  const CurrentComponent = slides[currentSlide].component;

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Main Dashboard Container - Centered with space for top/bottom boxes */}
      <div className="flex justify-center relative pt-8 pb-28 md:pt-16 md:pb-20 px-2 md:px-4" style={{ position: "relative", minHeight: "auto" }}>
        {/* Advantage Boxes Container - Outside main dashboard */}
        <div className="absolute inset-0 pointer-events-none z-20 overflow-visible">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {currentSlide === 0 && <DashboardOverviewView />}
              {currentSlide === 1 && <FinanceModuleView />}
              {currentSlide === 2 && <CRMModuleView />}
              {currentSlide === 3 && <MarketingModuleView />}
              {currentSlide === 4 && <HRModuleView />}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative bg-gradient-to-br from-card via-card to-muted/30 rounded-2xl border-2 border-border shadow-2xl overflow-hidden backdrop-blur-xl min-h-[400px] md:min-h-[500px] w-full max-w-2xl mx-auto z-10"
          style={{ position: "relative" }}
        >
          {/* Dashboard Header */}
          <div className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border-b border-border p-3 md:p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-destructive"></div>
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-accent"></div>
                <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-secondary"></div>
                <span className="ml-2 md:ml-4 text-xs md:text-sm font-semibold text-primary">Unified Business Platform</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 md:w-8 md:h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Database className="w-3 h-3 md:w-4 md:h-4 text-secondary" />
                </div>
              </div>
            </div>
          </div>

          {/* Dashboard Content - Carousel */}
          <div className="p-4 md:p-6 relative min-h-[350px] md:min-h-[450px] overflow-visible">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <CurrentComponent />
              </motion.div>
            </AnimatePresence>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export const Hero = () => {
  const painPoints = [
    "Outgrowing Your Systems",
    "still Running on Excel and WhatsApp",
    "paying for Software that doesn't fit your workflow",
    "losing revenue to manual processes",
    "juggling too many tools",
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced animated background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-0 left-0 w-[600px] h-[600px] bg-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            x: [0, -80, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-accent/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
        />

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px"
          }}
        />
      </div>

      <div className="container mx-auto px-4 pt-24 pb-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left space-y-8">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-center lg:justify-start gap-2"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="w-5 h-5 text-secondary" />
                </motion.div>
                <span className="text-sm font-semibold text-secondary bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
                  Digital Process Architect
                </span>
              </motion.div>

              {/* Dynamic Headline */}
              <div className="space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight"
                >
                  Is Your Business{" "}
                  <span className="text-destructive">
                    <TypingText texts={painPoints} />
                  </span>
                  ?
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed"
          >
                  You're growing fast, but your operations are holding you back. 
                  <span className="text-secondary font-semibold"> Multiple tools</span>, 
                  <span className="text-accent font-semibold"> manual processes</span>, and 
                  <span className="text-destructive font-semibold"> data silos</span> are killing your efficiency.
          </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="text-lg md:text-xl text-foreground font-medium max-w-2xl mx-auto lg:mx-0"
                >
                  I build <span className="text-secondary font-bold">custom unified platforms</span> that replace 
                  all your tools and spreadsheets, giving you <span className="text-accent font-bold">one system</span> to run your entire business.
                </motion.p>
              </div>

              {/* Enhanced CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button asChild size="lg" className="text-lg px-8 py-6 group shadow-lg hover:shadow-xl transition-all">
                  <Link to="/contact" className="flex items-center gap-2">
                    Book Free Operations Audit
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
            </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 border-2 hover:bg-muted/50 hover:text-foreground">
              <a href="#ops-framework">See How It Works</a>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4"
          >
            {[
              "2-3 Month Delivery",
                  "Own Your Platform Forever",
                  "No Monthly SaaS Fees",
            ].map((item, index) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.1 + index * 0.1 }}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                    <div className="p-1 rounded-full bg-secondary/20">
                      <Check className="w-4 h-4 text-secondary" />
                    </div>
                <span>{item}</span>
              </motion.div>
            ))}
          </motion.div>
            </div>

            {/* Right Column - Animated Dashboard */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <DashboardMockup />
              
              {/* Floating Elements */}
              <motion.div
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-4 -right-4 bg-secondary/10 backdrop-blur-sm border border-secondary/20 rounded-lg p-3 shadow-lg"
              >
                <Zap className="w-6 h-6 text-secondary" />
              </motion.div>
              
              <motion.div
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
                className="absolute -bottom-4 -left-4 bg-accent/10 backdrop-blur-sm border border-accent/20 rounded-lg p-3 shadow-lg"
              >
                <TrendingUp className="w-6 h-6 text-accent" />
              </motion.div>
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
