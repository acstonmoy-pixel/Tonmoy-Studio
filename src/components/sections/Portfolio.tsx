import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { cn } from "@/src/lib/utils";

const categories = ["All", "Branding", "Social Media", "Web Design", "Ads Campaigns"];

const projects = [
  {
    title: "EcoVibe Rebranding",
    category: "Branding",
    result: "150% Increase in Awareness",
    image: "https://images.unsplash.com/photo-1524143986875-3b098d78b363?auto=format&fit=crop&q=80&w=800",
    size: "large"
  },
  {
    title: "Luxe Watches Campaign",
    category: "Social Media",
    result: "2M+ Impressions Generated",
    image: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    title: "TechFlow SaaS Platform",
    category: "Web Design",
    result: "45% Growth in Signups",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    title: "FreshBasket Growth",
    category: "Ads Campaigns",
    result: "3.5x Return on Ad Spend",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
    size: "medium"
  },
  {
    title: "Minimal Interior UI",
    category: "Web Design",
    result: "Award Winning Design",
    image: "https://images.unsplash.com/photo-1505691722718-dd10303ecd09?auto=format&fit=crop&q=80&w=800",
    size: "large"
  }
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-dark">
      <div className="container mx-auto px-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="text-primary label-micro mb-6"
            >
              Exhibition
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl editorial-heading"
            >
              Works that <br /> <span className="text-white/30 italic">define benchmarks.</span>
            </motion.h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 border transition-all text-[10px] font-black uppercase tracking-widest",
                  activeCategory === cat 
                    ? "bg-white text-black border-white" 
                    : "border-white/10 text-white/40 hover:border-white/30"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="relative group cursor-pointer break-inside-avoid"
              >
                <div className="relative overflow-hidden bg-white/5 border border-white/5">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-8 flex flex-col justify-end z-20">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-primary font-black text-[10px] uppercase tracking-[0.2em] mb-4">{project.category}</div>
                        <h3 className="text-3xl font-display font-bold text-white mb-2 leading-none tracking-tight">{project.title}</h3>
                        <div className="text-white/40 text-xs font-medium italic mt-2">{project.result}</div>
                      </div>
                      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                        <ArrowUpRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
