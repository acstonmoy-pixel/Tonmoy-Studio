import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Play, Star } from "lucide-react";
import { MagneticButton } from "@/src/components/ui/CreativeUI";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[140px]"
        />
      </div>

      <div className="container mx-auto px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Content side */}
          <div className="w-full lg:w-3/5 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 inline-flex items-center space-x-2 px-4 py-1.5 bg-primary/10 border border-primary/20 rounded-full w-fit"
            >
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-primary font-black">Accepting Q3 Projects</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-8xl editorial-heading mb-8"
            >
              Building <br />
              Digital <span className="text-gradient">Legacy</span> <br />
              For Modern Brands.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-white/60 leading-relaxed max-w-lg mb-10 font-light"
            >
              We combine strategic design with high-performance tech to transform startups into market leaders. Results-driven, aesthetically superior.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center space-x-6"
            >
              <MagneticButton>
                <button className="px-10 py-5 bg-primary text-white font-bold text-sm uppercase tracking-tighter flex items-center space-x-3 shadow-2xl shadow-primary/20 group">
                  <span>Start Your Project</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </MagneticButton>
              <div className="hidden sm:flex items-center space-x-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-dark bg-gray-600 flex items-center justify-center overflow-hidden">
                       <img src={`https://i.pravatar.cc/150?u=hero${i}`} alt="user" />
                    </div>
                  ))}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-dark bg-primary text-[10px] font-bold">+2k</div>
                </div>
                <span className="text-xs text-white/40 font-medium italic tracking-tight">Trusted by 120+ leading creators</span>
              </div>
            </motion.div>
          </div>

          {/* Feature highlights side */}
          <div className="w-full lg:w-2/5 flex flex-col space-y-4">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="p-8 glass rounded-2xl group hover:border-primary/50 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Digital Design</h3>
                <span className="text-[10px] text-white/40 tracking-widest">01 / 06</span>
              </div>
              <p className="text-sm text-white/80 leading-relaxed font-light">High-converting websites and immersive UI experiences built for speed and conversion.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="p-8 glass rounded-2xl border-l-[6px] border-l-primary group cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Growth Strategy</h3>
                <span className="text-[10px] text-white/40 tracking-widest">02 / 06</span>
              </div>
              <p className="text-sm text-white/80 leading-relaxed font-light">Data-driven campaigns across Meta & Google that actually scale revenue and build market authority.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="p-8 glass rounded-2xl group hover:border-primary/50 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Brand Identity</h3>
                <span className="text-[10px] text-white/40 tracking-widest">03 / 06</span>
              </div>
              <p className="text-sm text-white/80 leading-relaxed font-light">Visual storytelling that builds instant trust, differentiates your brand, and commands premium pricing.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
