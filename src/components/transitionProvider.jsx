"use client";

import { AnimatePresence } from "framer-motion";
import Navbar from "./navbar";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import SmoothScroll from "./SmoothScroll";
import CustomCursor from "./CustomCursor";

const TransitionProvider = ({ children }) => {
  const pathName = usePathname();

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-brutalist-white selection:bg-brutalist-yellow">
        <CustomCursor />
        <AnimatePresence mode="wait">
          <div key={pathName} className="relative min-h-screen">
            {/* Exit curtain (Goes UP when leaving) */}
            <motion.div
              className="h-screen w-screen fixed bg-brutalist-black z-[110] bottom-0 left-0"
              initial={{ height: "0vh" }}
              exit={{ height: "100vh" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Entry curtain (Goes DOWN when arriving) */}
            <motion.div
              className="h-screen w-screen fixed bg-brutalist-black z-[100] top-0 left-0"
              initial={{ height: "100vh" }}
              animate={{ height: "0vh" }}
              transition={{ duration: 0.5, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
            />

            {/* Page title for entry - Show during curtain swap */}
            <motion.div
              className="fixed inset-0 flex items-center justify-center text-brutalist-white text-4xl md:text-7xl font-heading font-black z-[105] pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 1, 0],
                transition: { times: [0, 0.2, 0.8, 1], duration: 1 }
              }}
            >
              <div className="bg-brutalist-black px-12 py-6 border-4 border-brutalist-white shadow-[8px_8px_0px_0px_white]">
                {pathName === "/" ? "HOME" : pathName.substring(1).toUpperCase()}
              </div>
            </motion.div>

            {/* Navbar */}
            <div className="relative z-50">
              <Navbar />
            </div>

            {/* Main Content */}
            <motion.main
              className="relative z-10"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0, delay: 1 }
              }}
            >
              {children}
            </motion.main>
          </div>
        </AnimatePresence>
      </div>
    </SmoothScroll>
  );
};

export default TransitionProvider;
