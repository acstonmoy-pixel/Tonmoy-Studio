import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle2, MessageSquare, Mail, MapPin, Globe } from "lucide-react";
import { MagneticButton } from "@/src/components/ui/CreativeUI";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error("Error submitting form:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-darker font-display">
      <div className="container mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          
          {/* Info Side */}
          <div className="flex flex-col justify-between h-full">
            <div>
               <motion.div
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="text-primary label-micro mb-12"
               >
                 Inquiries
               </motion.div>
               <motion.h2
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 className="text-6xl md:text-8xl editorial-heading mb-12"
               >
                 Let's <br /> <span className="text-white/30 italic">orchestrate</span> <br /> growth.
               </motion.h2>
               <p className="text-white/40 text-lg mb-16 leading-relaxed font-light max-w-md">
                 We accept only 4 high-stakes projects per quarter to ensure absolute peak performance and outcome.
               </p>

               <div className="space-y-12">
                  <div className="group cursor-pointer">
                     <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold mb-3">Electronic Mail</div>
                     <div className="text-2xl font-bold tracking-tighter hover:text-primary transition-colors">hello@tonmoy.studio</div>
                  </div>
                  <div className="group cursor-pointer">
                     <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold mb-3">Direct Signal</div>
                     <div className="text-2xl font-bold tracking-tighter hover:text-primary transition-colors">+1 234 567 890</div>
                  </div>
               </div>
            </div>

            <div className="mt-20 pt-12 border-t border-white/5 flex items-center justify-between">
               <div>
                  <div className="text-[10px] text-white/20 uppercase font-black mb-3 tracking-widest">Base of Operations</div>
                  <div className="text-sm font-bold tracking-tight">Worldwide / UTC+6</div>
               </div>
               <div className="flex gap-10">
                  {["IG", "TW", "LI"].map(s => (
                     <span key={s} className="text-xs font-black tracking-widest hover:text-primary cursor-pointer transition-colors px-2">{s}</span>
                  ))}
               </div>
            </div>
          </div>

          {/* Form Side - Minimalist Approach */}
          <div className="relative">
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="space-y-12"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="relative group">
                       <input 
                         required 
                         name="name"
                         type="text" 
                         placeholder="Your Identity" 
                         className="w-full bg-transparent border-b border-white/10 py-4 focus:border-primary outline-none transition-all placeholder:text-white/10 font-bold tracking-tight"
                       />
                       <label className="absolute left-0 -top-4 text-[9px] uppercase tracking-widest font-black text-primary opacity-0 group-focus-within:opacity-100 transition-opacity">Full Name</label>
                    </div>
                    <div className="relative group">
                       <input 
                         required 
                         name="email"
                         type="email" 
                         placeholder="Communication Email" 
                         className="w-full bg-transparent border-b border-white/10 py-4 focus:border-primary outline-none transition-all placeholder:text-white/10 font-bold tracking-tight"
                       />
                       <label className="absolute left-0 -top-4 text-[9px] uppercase tracking-widest font-black text-primary opacity-0 group-focus-within:opacity-100 transition-opacity">Contact Email</label>
                    </div>
                  </div>

                  <div className="relative group">
                     <select 
                       name="service"
                       className="w-full bg-transparent border-b border-white/10 py-4 focus:border-primary outline-none transition-all font-bold tracking-tight appearance-none text-white/40"
                     >
                        <option value="" className="bg-dark">Select Objective</option>
                        <option value="branding" className="bg-dark">Branding & Identity</option>
                        <option value="web" className="bg-dark">Digital ecosystem</option>
                        <option value="marketing" className="bg-dark">Growth engine</option>
                        <option value="ads" className="bg-dark">Performance scale</option>
                     </select>
                     <label className="absolute left-0 -top-4 text-[9px] uppercase tracking-widest font-black text-primary opacity-0 group-focus-within:opacity-100 transition-opacity">Service Required</label>
                  </div>

                  <div className="relative group">
                     <textarea 
                       name="message"
                       rows={4} 
                       placeholder="Brief Context" 
                       className="w-full bg-transparent border-b border-white/10 py-4 focus:border-primary outline-none transition-all placeholder:text-white/10 font-bold tracking-tight resize-none"
                     />
                     <label className="absolute left-0 -top-4 text-[9px] uppercase tracking-widest font-black text-primary opacity-0 group-focus-within:opacity-100 transition-opacity">Context</label>
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="w-full py-6 bg-white text-black font-black uppercase tracking-[0.3em] text-xs hover:bg-primary hover:text-white transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? "Transmitting..." : "Initiate Consultation"}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-20 border border-white/10 border-dashed"
                >
                  <h3 className="text-4xl font-display font-bold mb-6 tracking-tight">Signal Received.</h3>
                  <p className="text-white/40 mb-10 max-w-xs text-sm font-medium leading-relaxed">
                    We will analyze your requirements and reach out within 24 standard business hours.
                  </p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-[10px] font-black uppercase tracking-widest border-b border-primary text-primary hover:text-white hover:border-white transition-all pb-2"
                  >
                    Back to Inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
