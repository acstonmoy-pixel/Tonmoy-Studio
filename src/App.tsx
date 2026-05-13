/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import Navbar from "@/src/components/layout/Navbar";
import Hero from "@/src/components/sections/Hero";
import Services from "@/src/components/sections/Services";
import Portfolio from "@/src/components/sections/Portfolio";
import Process from "@/src/components/sections/Process";
import FAQ from "@/src/components/sections/FAQ";
import Contact from "@/src/components/sections/Contact";
import Footer from "@/src/components/layout/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Custom cursor effect or smooth scroll if needed could go here
    // But standard smooth scroll via CSS is enough for now
  }, []);

  return (
    <div className="relative selection:bg-primary selection:text-white">
      {/* Scroll Progress Indicator - Subtle Editorial Line */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] bg-primary z-[100] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main className="relative">
        <Hero />
        <Services />
        <Portfolio />
        <Process />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

