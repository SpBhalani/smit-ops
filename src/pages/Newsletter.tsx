import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  BookOpen, ExternalLink, Calendar, Clock, TrendingUp, 
  ArrowRight, Search, Sparkles, FileText
} from "lucide-react";
import { useState } from "react";
import { 
  newsletters, 
  getFeaturedNewsletters, 
  getAllCategories,
  getNewslettersByCategory,
  type Newsletter 
} from "@/data/newsletters";

const Newsletter = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = getAllCategories();

  const filteredNewsletters = getNewslettersByCategory(selectedCategory).filter(newsletter => {
    const matchesSearch = 
      newsletter.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      newsletter.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (newsletter.tags && newsletter.tags.some(tag => 
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      ));
    return matchesSearch;
  });

  const featuredNewsletter = getFeaturedNewsletters()[0];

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
              className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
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
                  <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl" />
                  <BookOpen className="w-20 h-20 text-accent relative z-10" />
                </div>
              </motion.div>

              <h1 className="text-5xl md:text-7xl font-bold text-primary mb-6">
              Insights on Operations & Systems
            </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Practical advice, proven frameworks, and real case studies for growing businesses
              </p>

              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  <span>{newsletters.length} Articles</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-muted-foreground" />
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  <span>Updated Weekly</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Newsletter */}
        {featuredNewsletter && (
          <section className="py-12 bg-background border-b border-border">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-4xl mx-auto"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <span className="text-sm font-semibold text-accent">Featured Article</span>
                </div>
                <div className="bg-gradient-to-br from-accent/10 via-card to-secondary/10 p-8 rounded-2xl border-2 border-accent/30 shadow-xl">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-xs font-semibold">
                      {featuredNewsletter.category}
                    </span>
                    <span className="text-sm text-muted-foreground">{featuredNewsletter.date}</span>
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                    {featuredNewsletter.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    {featuredNewsletter.description}
                  </p>
                  {featuredNewsletter.tags && featuredNewsletter.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {featuredNewsletter.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-muted/50 text-muted-foreground rounded text-xs"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <a
                    href={featuredNewsletter.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent font-semibold hover:gap-3 transition-all group"
                  >
                    Read Full Article on LinkedIn
                    <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Filters and Search */}
        <section className="py-8 bg-background/95 backdrop-blur-md sticky top-20 z-40 border-b border-border shadow-sm">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                {/* Search */}
                <div className="relative flex-1 max-w-md w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search articles by title, description, or tags..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
                  />
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedCategory === category
                          ? "bg-accent text-accent-foreground shadow-lg"
                          : "bg-background text-muted-foreground hover:bg-muted border border-border"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Grid */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {filteredNewsletters.length === 0 ? (
          <div className="text-center py-20">
                  <p className="text-muted-foreground text-lg">No articles found matching your criteria.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredNewsletters
                    .filter(n => !n.featured) // Exclude featured from grid
                    .map((newsletter, index) => (
                      <motion.div
                        key={newsletter.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -8, scale: 1.02 }}
                        className="group bg-card rounded-xl border-2 border-border hover:border-accent transition-all duration-300 shadow-lg hover:shadow-2xl overflow-hidden"
                      >
                        <div className="p-6 h-full flex flex-col">
                          {/* Category and Meta */}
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

                          {/* Tags */}
                          {newsletter.tags && newsletter.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 mb-4">
                              {newsletter.tags.slice(0, 3).map((tag, tagIndex) => (
                                <span
                                  key={tagIndex}
                                  className="px-2 py-0.5 bg-muted/50 text-muted-foreground rounded text-xs"
                                >
                                  #{tag}
                                </span>
                              ))}
                              {newsletter.tags.length > 3 && (
                                <span className="px-2 py-0.5 text-muted-foreground text-xs">
                                  +{newsletter.tags.length - 3}
                                </span>
                              )}
                            </div>
                          )}

                          {/* Meta Info */}
                          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{newsletter.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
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
                </div>
              )}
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
                Want More Insights?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Follow me on LinkedIn for weekly articles on operations, digital transformation, and building custom platforms.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="text-lg px-8 py-6">
                  <a 
                    href="https://www.linkedin.com/in/smitbhalani" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    Follow on LinkedIn
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6">
                  <Link to="/contact">Get Custom Insights</Link>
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

export default Newsletter;
