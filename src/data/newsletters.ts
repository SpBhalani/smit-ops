/**
 * Newsletter Data Management
 * 
 * Add your LinkedIn newsletter URLs here along with all required information.
 * Simply paste the LinkedIn URL and fill in the details below.
 * 
 * IMPORTANT: To get individual article URLs:
 * 1. Go to your LinkedIn newsletter page: https://www.linkedin.com/newsletters/building-better-operations-7378852187457703937/
 * 2. Click on each edition/article
 * 3. Copy the URL from the browser address bar
 * 4. Replace the linkedinUrl field below with the actual article URL
 * 
 * Fields:
 * - id: Unique identifier (auto-generated or manual)
 * - linkedinUrl: Full LinkedIn newsletter/article URL (direct link to individual article)
 * - title: Article title
 * - description: Brief description/summary
 * - date: Publication date (e.g., "3 weeks ago", "March 2024")
 * - readTime: Estimated reading time (e.g., "5 min read")
 * - category: Category tag (e.g., "Framework", "Operations", "Strategy")
 * - featured: Set to true to feature on homepage and newsletter page
 * - tags: Array of relevant tags for better searchability
 */

export interface Newsletter {
  id: string;
  linkedinUrl: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  category: string;
  featured?: boolean;
  tags?: string[];
}

export const newsletters: Newsletter[] = [
  {
    id: "1",
    linkedinUrl: "https://www.linkedin.com/pulse/hidden-cost-manual-processes-why-operational-matters-now-smit-bhalani-sauyf",
    title: "The Hidden Cost of Manual Processes: Why Operational Efficiency Matters Now",
    description: "Every manual process is a leak in your business. Discover how automation and process optimization can transform your operations and save you thousands of hours annually. Learn why operational efficiency isn't just a nice-to-have—it's essential for scaling your business.",
    date: "November 20, 2025",
    readTime: "6 min read",
    category: "Operations",
    featured: true,
    tags: ["Manual Processes", "Operational Efficiency", "Automation", "Process Optimization", "Business Scaling"],
  },
  {
    id: "2",
    linkedinUrl: "https://www.linkedin.com/pulse/user-adoption-how-get-your-team-using-new-systems-smit-bhalani-vmfif",
    title: "User Adoption: How to Get Your Team Using New Systems",
    description: "The best system is useless if your team doesn't use it. Learn proven strategies for ensuring 100% adoption of new operational platforms. Discover how to overcome resistance, create buy-in, and make system adoption seamless for your entire organization.",
    date: "November 13, 2025",
    readTime: "7 min read",
    category: "Strategy",
    tags: ["User Adoption", "Change Management", "Team Training", "System Implementation", "Organizational Change"],
  },
  {
    id: "3",
    linkedinUrl: "https://www.linkedin.com/pulse/how-digitize-your-business-processes-smit-bhalani-sgncf",
    title: "How to Digitize Your Business Processes",
    description: "A step-by-step guide to transforming manual workflows into automated, efficient processes that scale with your business. Learn the framework for identifying which processes to digitize first and how to avoid common pitfalls in digital transformation.",
    date: "November 6, 2025",
    readTime: "8 min read",
    category: "Digital Transformation",
    tags: ["Digital Transformation", "Workflow Automation", "Business Processes", "Scaling", "Process Digitization"],
  },
  {
    id: "4",
    linkedinUrl: "https://www.linkedin.com/pulse/mapping-your-current-processes-foundation-any-erp-smit-bhalani-svwkf",
    title: "Mapping Your Current Processes (The Foundation of Any ERP)",
    description: "Before you can optimize, you need to understand what you're working with. Learn how to map your current business processes effectively—the critical first step in building any ERP system. Discover tools and techniques for process documentation that actually works.",
    date: "October 29, 2025",
    readTime: "6 min read",
    category: "ERP",
    tags: ["Process Mapping", "ERP Foundation", "Business Analysis", "Process Documentation", "ERP Planning"],
  },
  {
    id: "5",
    linkedinUrl: "https://www.linkedin.com/pulse/which-erp-approach-fits-your-business-smit-bhalani-jp8gf",
    title: "Which ERP Approach Fits Your Business?",
    description: "Not all ERP implementations are created equal. Explore different ERP approaches—from off-the-shelf solutions to custom platforms—and learn which one fits your business size, industry, and growth trajectory. Make the right choice from day one.",
    date: "October 23, 2025",
    readTime: "7 min read",
    category: "ERP",
    tags: ["ERP Strategy", "Business Planning", "Custom Solutions", "Off-the-Shelf ERP", "Business Fit"],
  },
  {
    id: "6",
    linkedinUrl: "https://www.linkedin.com/pulse/your-business-ready-integrated-operations-smit-bhalani-gg2uf",
    title: "Is Your Business Ready for Integrated Operations?",
    description: "Integrated operations can transform how your business runs, but not every business is ready. Learn the key indicators that show your business is ready for integrated operations and what you need to prepare before making the leap.",
    date: "1 month ago",
    readTime: "5 min read",
    category: "Operations",
    tags: ["Integrated Operations", "Business Readiness", "Operations Strategy", "Business Assessment", "Digital Maturity"],
  },
  {
    id: "7",
    linkedinUrl: "https://www.linkedin.com/pulse/7-core-modules-every-erp-system-has-smit-bhalani-thazc",
    title: "The 7 Core Modules Every ERP System Has",
    description: "Understanding ERP structure is key to building or choosing the right system. Discover the 7 core modules that every ERP system includes, what each one does, and how they work together to create a unified business platform.",
    date: "1 month ago",
    readTime: "6 min read",
    category: "ERP",
    tags: ["ERP Modules", "ERP Structure", "Business Systems", "ERP Components", "Unified Platform"],
  },
  {
    id: "8",
    linkedinUrl: "https://www.linkedin.com/pulse/what-actually-erp-why-matters-smit-bhalani-ctqrf",
    title: "What Actually IS an ERP? (And Why It Matters)",
    description: "ERP is one of those terms everyone uses but few truly understand. Get a clear, practical explanation of what an ERP actually is, why it matters for growing businesses, and how it differs from just using multiple software tools.",
    date: "1 month ago",
    readTime: "5 min read",
    category: "ERP",
    tags: ["ERP Basics", "Business Education", "Operations Management", "Enterprise Systems", "Business Technology"],
  },
];

// Helper function to get featured newsletters
export const getFeaturedNewsletters = (): Newsletter[] => {
  return newsletters.filter(n => n.featured);
};

// Helper function to get latest newsletters (excluding featured)
export const getLatestNewsletters = (limit?: number): Newsletter[] => {
  const nonFeatured = newsletters.filter(n => !n.featured);
  return limit ? nonFeatured.slice(0, limit) : nonFeatured;
};

// Helper function to get newsletters by category
export const getNewslettersByCategory = (category: string): Newsletter[] => {
  if (category === "All") return newsletters;
  return newsletters.filter(n => n.category === category);
};

// Get all unique categories
export const getAllCategories = (): string[] => {
  return ["All", ...Array.from(new Set(newsletters.map(n => n.category)))];
};
