"use client";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Works from "@/components/sections/Works";
import Contact from "@/components/sections/Contact";
import { motion, useScroll, useSpring } from "framer-motion";

const Homepage = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="bg-brutalist-white selection:bg-brutalist-yellow">
      {/* GLOBAL SCROLL PROGRESS BAR */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-2 bg-brutalist-black z-[100] origin-left"
        style={{ scaleX }}
      />

      <Hero />
      <About />
      <Works />
      <Contact />

      {/* FOOTER STAMP */}
      <footer className="bg-brutalist-black py-12 px-6 text-center border-t-8 border-brutalist-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-brutalist-white font-heading font-black text-2xl uppercase tracking-tighter">
            HASEEB.DEV © 2026
          </div>
          <p className="text-brutalist-white/50 font-bold uppercase text-sm">
            Built with structural honesty and technical precision
          </p>
          <div className="flex gap-4">
            <div className="w-8 h-8 border-2 border-brutalist-white" />
            <div className="w-8 h-8 border-2 border-brutalist-white bg-brutalist-white" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;