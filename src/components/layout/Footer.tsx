import React from "react";
import { motion } from "motion/react";
import { Instagram, Facebook, Linkedin, Video, Youtube } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Facebook />, href: "#" },
    { icon: <Instagram />, href: "#" },
    { icon: <Linkedin />, href: "#" },
    { icon: <Video />, href: "#" },
    { icon: <Youtube />, href: "#" },
  ];

  const quickLinks = [
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <footer className="pt-24 pb-12 relative overflow-hidden bg-black/40 border-t border-white/5 font-display">
      <div className="container mx-auto px-12">
        {/* Editorial Stats Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 mb-20">
          <div className="flex flex-wrap lg:flex-nowrap gap-16">
            <div>
              <div className="text-4xl font-bold text-white tracking-tight">120+</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest mt-2 font-bold">Success stories</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white tracking-tight">95%</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest mt-2 font-bold">Client retention</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white tracking-tight">$2M+</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest mt-2 font-bold">Reach generated</div>
            </div>
          </div>

          <div className="flex items-center space-x-10 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-xl font-black italic tracking-tighter">NIKE</div>
            <div className="text-xl font-bold tracking-[0.2em] uppercase">stripe</div>
            <div className="text-xl font-black uppercase">Revolut</div>
            <div className="text-xl font-black tracking-tighter">OpenAI</div>
          </div>

          <div className="flex flex-col items-end">
            <div className="flex space-x-4 mb-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-xs hover:bg-primary hover:border-primary transition-all group"
                >
                  {React.cloneElement(social.icon as React.ReactElement, { className: "w-4 h-4 group-hover:scale-110 transition-transform" })}
                </a>
              ))}
            </div>
            <span className="text-[10px] text-white/20 tracking-[0.2em] font-bold uppercase">
              © {currentYear} TONMOY STUDIO. ALL RIGHTS RESERVED.
            </span>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-20 border-t border-white/5">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-primary rounded-sm rotate-45 flex items-center justify-center font-bold text-lg">
                <div className="w-2.5 h-2.5 bg-white rounded-full" />
              </div>
              <span className="font-bold text-lg tracking-tighter uppercase">
                TONMOY <span className="text-primary">Studio</span>
              </span>
            </div>
            <p className="text-white/40 text-xs leading-relaxed mb-8 max-w-xs font-medium">
              We combine strategic design with high-performance tech to transform brands into market leaders. Results-driven, aesthetically superior.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-8">Navigation</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-white/50 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8">Services</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li>Social Media Marketing</li>
              <li>Facebook Ads</li>
              <li>Branding & Identity</li>
              <li>Website Design</li>
              <li>Content Creation</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-8">Join the VIP List</h4>
            <p className="text-white/50 text-sm mb-6">
              Get creative growth strategies delivered directly to your inbox. No spam.
            </p>
            <div className="flex gap-2 p-1.5 glass rounded-xl">
               <input 
                 type="email" 
                 placeholder="Enter email" 
                 className="flex-1 bg-transparent px-4 py-2 outline-none text-sm"
               />
               <button className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary/80 transition-colors">
                 Join Now
               </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs text-white/30">
            &copy; {currentYear} TONMOY Studio. All rights reserved. Built with precision for results.
          </div>
          <div className="flex gap-8 text-xs text-white/30">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookies Settings</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
