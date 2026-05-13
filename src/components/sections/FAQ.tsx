import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "How long does a typical project take?",
    answer: "Most projects take between 4 to 8 weeks depending on complexity. A custom high-converting website usually takes 6 weeks from strategy to launch."
  },
  {
    question: "What industries do you work with?",
    answer: "We work across various sectors including SaaS, E-commerce, Real Estate, Health & Wellness, and B2B Services. We specialize in businesses ready to scale."
  },
  {
    question: "Do you offer monthly marketing management?",
    answer: "Yes, we offer ongoing growth partnerships for SEO, Social Media Ads, and Content Creation to ensure consistent ROI after the initial project."
  },
  {
    question: "Can you redesign existing websites?",
    answer: "Absolutely. We often take existing websites and transform them into high-performance sales machines through UX optimization and modern design."
  },
  {
    question: "What platforms do you use for development?",
    answer: "We primarily build on React (Vite/Next.js) for high-performance needs, and Shopify or Webflow for content management flexibility."
  },
  {
    question: "How much do your projects cost?",
    answer: "Our projects are custom-quoted based on your specific goals and scope. Contact us for a free strategy session to get a personalized quote."
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-dark font-display">
      <div className="container mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary label-micro mb-8"
            >
              Intelligence
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl editorial-heading mb-10"
            >
              Foundational <br /> <span className="text-white/30 italic">clarity.</span>
            </motion.h2>
            <p className="text-white/40 text-sm font-medium leading-relaxed mb-16">
              Critical insights into our methodology, implementation cycles, and strategic expectations.
            </p>
            <div className="p-10 bg-white/5 border border-white/5  hover:border-primary/50 transition-all">
               <h4 className="text-xl font-bold mb-4 tracking-tight">Unanswered?</h4>
               <p className="text-white/40 text-xs font-medium mb-8 leading-relaxed">Execute a direct inquiry to our specialized support command.</p>
               <a href="#contact" className="inline-block px-8 py-3 bg-white text-black font-black uppercase tracking-widest text-[10px] hover:bg-primary hover:text-white transition-all">
                 Contact Unit
               </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className="overflow-hidden border-b border-white/5 first:border-t"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full py-10 flex items-center justify-between text-left group transition-all"
                >
                  <span className="text-xl md:text-3xl font-display font-bold tracking-tight group-hover:text-primary transition-colors">
                    {faq.question}
                  </span>
                  <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:border-primary transition-all">
                    {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-10 text-white/40 text-lg leading-relaxed max-w-2xl font-light">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
