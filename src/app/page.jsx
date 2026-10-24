"use client";

import Hero from "@/components/sections/Hero";
import IntroVideo from "@/components/sections/IntroVideo";
import About from "@/components/sections/About";
import Works from "@/components/sections/Works";
import Contact from "@/components/sections/Contact";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";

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
      <IntroVideo />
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
          {/* Social Icons */}
          <div className="flex gap-4">
            <Link
              href="https://github.com/haseeb467"
              target="_blank"
              className="w-10 h-10 border-2 bg-[#facc15] border-brutalist-black flex items-center justify-center hover:bg-brutalist-yellow transition-colors shadow-[2px_2px_0px_0px_#000]"
            >
              <lord-icon
                src="https://cdn.lordicon.com/acgiczyg.json"
                trigger="loop"
                stroke="bold"
                colors="primary:#000000,secondary:#000000"
                style={{ width: "32px", height: "32px" }}
              />
            </Link>
            <Link
              href="https://www.linkedin.com/in/haseeb-maqsood-069b66243"
              target="_blank"
              className="w-10 h-10 border-2 bg-[#facc15] border-brutalist-black flex items-center justify-center hover:bg-brutalist-yellow transition-colors shadow-[2px_2px_0px_0px_#000]"
            >
              <lord-icon
                src="https://cdn.lordicon.com/qgebwute.json"
                trigger="loop"
                stroke="bold"
                colors="primary:#000000,secondary:#000000"
                style={{ width: "32px", height: "32px" }}
              />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
