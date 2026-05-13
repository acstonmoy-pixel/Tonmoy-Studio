import React from "react";
import { motion } from "motion/react";
import { 
  Megaphone, 
  Facebook, 
  Fingerprint, 
  Globe, 
  Palette, 
  Video, 
  Search, 
  ShoppingCart, 
  Zap, 
  ArrowUpRight 
} from "lucide-react";
import { GlassCard } from "@/src/components/ui/CreativeUI";

const services = [
  {
    title: "Social Media Marketing",
    desc: "Scale your brand presence across all digital platforms with viral strategy.",
    icon: <Megaphone />,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Facebook & Instagram Ads",
    desc: "ROI-focused campaigns that turn scrolls into sales consistently.",
    icon: <Facebook />,
    color: "from-blue-600 to-indigo-600"
  },
  {
    title: "Branding & Identity",
    desc: "We craft unique visual languages that resonate with your target audience.",
    icon: <Fingerprint />,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Website Design",
    desc: "Ultra-fast, high-converting websites optimized for all devices.",
    icon: <Globe />,
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Graphic Design",
    desc: "Stunning visuals that stop the scroll and build brand trust.",
    icon: <Palette />,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Video Editing",
    desc: "Premium video content that tells your brand story effectively.",
    icon: <Video />,
    color: "from-red-500 to-rose-500"
  },
  {
    title: "SEO Optimization",
    desc: "Rank higher on search engines and attract organic high-intent traffic.",
    icon: <Search />,
    color: "from-blue-400 to-indigo-400"
  },
  {
    title: "Ecommerce Growth",
    desc: "Specific strategies to scale Shopify and WooCommerce stores rapidly.",
    icon: <ShoppingCart />,
    color: "from-yellow-500 to-orange-500"
  }
];

const stats = [
  { label: "Projects Completed", value: "120+" },
  { label: "Client Satisfaction", value: "95%" },
  { label: "Years Experience", value: "4+" },
  { label: "Reach Generated", value: "2M+" }
];

const Services = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-dark">
      <div className="container mx-auto px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-primary label-micro mb-6"
            >
              <Zap className="w-4 h-4 fill-current" /> Mastery
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl editorial-heading mb-8"
            >
              Solutions that <br /> <span className="text-white/30 italic">define ecosystems.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white/40 max-w-sm text-sm font-medium leading-relaxed"
          >
            From creative strategy to technical execution, we construct the digital infrastructure required to dominate and scale in saturated markets.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group p-8 bg-white/5 border border-white/5 backdrop-blur-xl rounded-none hover:border-primary/50 transition-all cursor-pointer relative overflow-hidden"
            >
               {/* Editorial Number */}
               <div className="flex items-center justify-between mb-8">
                  <div className={`w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-primary`}>
                    {React.cloneElement(service.icon as React.ReactElement, { className: "w-5 h-5" })}
                  </div>
                  <span className="text-[10px] text-white/20 font-bold tracking-[0.2em]">0{i + 1} / 0{services.length}</span>
               </div>
               
               <h3 className="text-xl font-display font-bold mb-4 tracking-tight">{service.title}</h3>
               <p className="text-white/40 text-sm leading-relaxed mb-8 font-light">
                 {service.desc}
               </p>
               
               <div className="w-full h-px bg-white/5 group-hover:bg-primary/30 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
