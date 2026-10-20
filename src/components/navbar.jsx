"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import NavLink from "./navLink";
import Script from "next/script";

const links = [
  { url: "#home", title: "Home" },
  { url: "#about", title: "About" },
  { url: "#works", title: "Works" },
  { url: "/blogs", title: "Blogs" },
  { url: "#contact", title: "Contact", mobileOnly: true },
];

const socialLinks = [
  {
    url: "https://github.com/haseeb467",
    alt: "github",
    isLordicon: true,
    iconSrc: "https://cdn.lordicon.com/acgiczyg.json"
  },
  {
    url: "https://www.linkedin.com/in/haseeb-maqsood-069b66243",
    alt: "linkedin",
    isLordicon: true,
    iconSrc: "https://cdn.lordicon.com/qgebwute.json"
  },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="w-full fixed top-0 z-50 px-4 md:px-12 py-8">
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
        {/* LOGO */}
        <div className="z-50">
          <Link
            href="#home"
            className="flex items-center gap-2 group"
          >
            <div className="bg-brutalist-black p-3 border-2 border-brutalist-black group-hover:bg-brutalist-yellow transition-colors duration-200">
              <span className="text-brutalist-white group-hover:text-brutalist-black text-xl font-heading font-black leading-none">H</span>
            </div>
            <div className="hidden sm:block border-2 border-brutalist-black px-4 py-2 bg-brutalist-white font-heading font-black tracking-tighter shadow-[4px_4px_0px_0px_#000] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all">
              HASEEB.DEV
            </div>
          </Link>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-2 bg-brutalist-white p-2 border-4 border-brutalist-black shadow-brutalist">
          {links.filter(l => !l.mobileOnly).map((link) => (
            <NavLink link={link} key={link.title} />
          ))}
        </div>

        {/* SOCIALS & HIRE ME (DESKTOP) */}
        <div className="hidden lg:flex items-center gap-6">
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.alt}
                href={social.url}
                target="_blank"
                className="w-10 h-10 border-2 bg-[#facc15] border-brutalist-black flex items-center justify-center hover:bg-brutalist-yellow transition-colors shadow-[2px_2px_0px_0px_#000]"
              >
                {social.isLordicon ? (
                  <lord-icon
                    src={social.iconSrc}
                    trigger="loop"
                    stroke="bold"
                    colors="primary:#000000,secondary:#000000"
                    style={{ width: "32px", height: "32px" }}
                  />
                ) : (
                  <Image
                    src={social.src}
                    alt={social.alt}
                    width={20}
                    height={20}
                    className="invert"
                  />
                )}
              </Link>
            ))}
          </div>
          <Link
            href="#contact"
            onClick={() => {
              const confetti = require('canvas-confetti');
              confetti({
                particleCount: 80,
                spread: 50,
                origin: { y: 0.1, x: 0.9 },
                colors: ['#000000', '#DCEFFB', '#FFD100', '#FF3E9E']
              });
            }}
            className="brutalist-btn text-sm py-2"
          >
            LET&apos;S TALK
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden z-50">
          <button
            className="w-12 h-12 bg-brutalist-yellow border-3 border-brutalist-black shadow-[4px_4px_0px_0px_#000] flex flex-col items-center justify-center gap-1.5 active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
            onClick={() => setOpen(!open)}
          >
            <motion.span
              animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              className="w-8 h-1 bg-brutalist-black"
            ></motion.span>
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              className="w-8 h-1 bg-brutalist-black"
            ></motion.span>
            <motion.span
              animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              className="w-8 h-1 bg-brutalist-black"
            ></motion.span>
          </button>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 w-full h-screen bg-brutalist-yellow z-[45] flex flex-col items-center justify-center gap-8 p-8"
          >
            {links.map((link) => (
              <Link
                key={link.title}
                href={link.url}
                onClick={() => setOpen(false)}
                className="text-5xl font-heading font-black text-brutalist-black uppercase tracking-tighter hover:italic transition-all"
              >
                {link.title}
              </Link>
            ))}

            <div className="flex gap-8 mt-12">
              {socialLinks.map((social) => (
                <Link
                  key={social.alt}
                  href={social.url}
                  target="_blank"
                  className="w-16 h-16 border-4 border-brutalist-black flex items-center justify-center bg-brutalist-white shadow-brutalist overflow-hidden"
                >
                  {social.isLordicon ? (
                    <lord-icon
                      src={social.iconSrc}
                      trigger="loop"
                      stroke="bold"
                      colors="primary:#000000,secondary:#000000"
                      style={{ width: "50px", height: "50px" }}
                    />
                  ) : (
                    <Image src={social.src} alt={social.alt} width={32} height={32} className="invert" />
                  )}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <Script src="https://cdn.lordicon.com/lordicon.js" strategy="afterInteractive" />
    </nav>
  );
};

export default Navbar;
