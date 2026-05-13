import React from "react";
import { motion } from "motion/react";
import { MessageSquare, Target, PenTool, Code, Rocket, BarChart3 } from "lucide-react";
import { GlassCard } from "@/src/components/ui/CreativeUI";

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "We dive deep into your brand, audience, and goals to build a winning foundation.",
    icon: <MessageSquare />
  },
  {
    num: "02",
    title: "Strategy",
    desc: "A custom roadmap designed for conversion and long-term digital growth.",
    icon: <Target />
  },
  {
    num: "03",
    title: "Creative Design",
    desc: "Modern visuals that build trust and resonate with your target market.",
    icon: <PenTool />
  },
  {
    num: "04",
    title: "Development",
    desc: "Turning designs into high-performance, mobile-optimized digital experiences.",
    icon: <Code />
  },
  {
    num: "05",
    title: "Launch",
    desc: "Strategic deployment and rollout to ensure maximum impact from day one.",
    icon: <Rocket />
  },
  {
    num: "06",
    title: "Optimization",
    desc: "Continuous monitoring and data-driven tweaks to maximize your ROI.",
    icon: <BarChart3 />
  }
];

const Process = () => {
  return (
    <section id="process" className="py-24 relative bg-dark">
      <div className="container mx-auto px-12">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-24">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-primary label-micro mb-8"
            >
              Protocol
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl editorial-heading mb-10"
            >
              How we <br /> <span className="text-white/30 italic">orchestrate</span> <br /> dominance.
            </motion.h2>
            <p className="text-white/40 text-sm font-medium leading-relaxed max-w-lg">
              A systematic framework designed for surgical precision and maximum market impact. No guesswork, only results.
            </p>
          </div>
          <div className="lg:pt-20">
             <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-16 h-16 rounded-full border-4 border-dark flex items-center justify-center font-bold text-xl overflow-hidden grayscale hover:grayscale-0 transition-all cursor-pointer shadow-xl">
                     <img src={`https://i.pravatar.cc/150?u=team${i}`} alt="team" />
                  </div>
                ))}
                <div className="w-16 h-16 rounded-full border-4 border-dark flex items-center justify-center font-black text-[10px] bg-primary text-white tracking-widest">+12</div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-white/5">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="p-12 border-r border-b border-white/5 group hover:bg-white/5 transition-all cursor-crosshair relative"
            >
              <div className="text-[10px] font-black text-white/10 uppercase tracking-[0.3em] mb-12 group-hover:text-primary transition-colors">
                Section {step.num}
              </div>
              <div className="w-12 h-12 rounded-sm bg-white/5 flex items-center justify-center text-white mb-8 group-hover:bg-primary transition-all">
                 {React.cloneElement(step.icon as React.ReactElement, { className: "w-5 h-5" })}
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 tracking-tight">{step.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed font-light">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
