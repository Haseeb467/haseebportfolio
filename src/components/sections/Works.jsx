"use client";

import { motion, useScroll, useTransform, useVelocity, useSpring, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import ImageTrailEffect from "@/components/lightswind/ImageTrailEffect";

const items = [
    {
        id: 1,
        color: "bg-gradient-to-br from-[#0b2f36] via-[#12645f] to-[#8fdcc9]",
        title: "Clean Slate Co.",
        desc: "A premium cleaning services website for homes and offices, covering deep, move-in, move-out, carpet, and post-construction cleaning. Built with a calm, modern interface featuring service cards, a before-and-after gallery, client reviews, and a quote request flow.",
        img: "/projects/clean-slate-card.jpg",
        link: "https://cleaningsitedemo.vercel.app",
        tech: ["React", "Vite", "Tailwind CSS", "Responsive UI"],
        imageClassName: "object-cover object-top",
    },
    {
        id: 2,
        color: "bg-gradient-to-br from-[#020806] via-[#082319] to-[#00d084]",
        title: "Auto Skin Wraps",
        desc: "A custom-coded automotive styling website for wraps, PPF, window tint, headliners, ceramic coatings, and premium vehicle finish services. Designed with a bold dark interface, green accents, service cards, gallery sections, testimonials, and a conversion-focused quote flow.",
        img: "/autoskinwraps-2.png",
        link: "https://autoskinwraps.com/",
        tech: ["Custom Code", "Next.js", "Tailwind CSS", "Responsive UI"],
        imageClassName: "object-cover object-top",
    },
    {
        id: 3,
        color: "bg-gradient-to-br from-[#fff] via-[#fff] to-[#00d084]",
        title: "Doctor Website",
        desc: "A healthcare website for family medicine, preventive care, occupational health, lifestyle management, and patient wellness services. Designed with a clean professional interface, trust-focused branding, service cards, patient testimonials, and appointment booking experience.",
        img: "/doctor-website.png",
        link: "https://doctor-website-beta-flame.vercel.app/",
        tech: ["Next.js", "Tailwind CSS", "Responsive UI"],
        imageClassName: "object-cover object-top",
    },
    {
        id: 4,
        color: "bg-gradient-to-br from-red-800 to-indigo-400",
        title: "WispWish AI",
        desc: "An AI-powered gifting platform where users can generate personalized gifts such as poems, images, voices, and songs. Built with full-stack technologies to provide a seamless and creative gift experience.",
        img: "/wispwishpic2.png",
        link: "https://www.wispwish.com/",
        tech: ["Node.js", "OpenAI", "React", "MongoDB"],
    },
    {
        id: 5,
        color: "bg-gradient-to-br from-[#2c4d44] to-teal-600",
        title: "Service Business",
        desc: "A professional service-oriented website built with WordPress and Elementor. It features a modern design, responsive layout, and customizable sections to showcase services and portfolio effectively.",
        img: "/servicewebsite.png",
        link: "https://mediumaquamarine-yak-187193.hostingersite.com/#",
        tech: ["WordPress", "Elementor", "SEO Friendly"],
    },
    {
        id: 6,
        color: "bg-gradient-to-br from-yellow-600 to-yellow-400",
        title: "AI Voice Agent",
        desc: "An AI-powered voice assistant built with Next.js and OpenAI. Features include real-time voice-to-text conversion, natural language processing, and dynamic responses to user queries.",
        img: "/ai-voice-agent-2.png",
        link: "https://calling-agent-omega.vercel.app",
        tech: ["Next.js", "TypeScript", "OpenAI API", "Twilio API", "Bland Ai", "MongoDB"],
    },
    {
        id: 7,
        color: "bg-gradient-to-br from-yellow-600 to-yellow-400",
        title: "SmartLedger",
        desc: "An agentic AI-powered conversational assistant built with Next.js and modern AI models. It allows users to naturally log expenses and tasks through chat, automatically stores them in a database, and intelligently manages reminders and follow-ups using autonomous agents.",
        img: "/smartledger.png",
        link: "https://calling-agent-omega.vercel.app",
        tech: ["Next.js", "TypeScript", "OpenAI API", "Twilio API", "Bland Ai", "MongoDB"],
    },
    {
        id: 8,
        color: "bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#64748b]",
        title: "Rudan Roofing",
        desc: "A modern metal roofing platform manufactured for Canadian weather. Features premium roof panels, installation services, custom quotes, high-performance product showcases, and responsive architecture.",
        img: "/projects/rudan-roofing-card.jpg",
        link: "https://rudanroofingdemo.vercel.app/",
        tech: ["Custom Code", "React", "Tailwind CSS", "Responsive UI"],
        imageClassName: "object-cover object-top",
    },
    {
        id: 9,
        color: "bg-gradient-to-br from-gray-700 to-yellow-400",
        title: "Next.js Commerce",
        desc: "A modern e-commerce platform built with Next.js. Features include user authentication, product catalog, shopping cart functionality, and secure payment integration with Stripe API.",
        img: "/ecommainpic.png",
        link: "/ecommainpic.png",
        tech: ["Next.js", "TypeScript", "Stripe"],
    },
    {
        id: 10,
        color: "bg-gradient-to-br from-[#123a3c] via-[#247575] to-[#d6e9df]",
        title: "Stone & Frame",
        desc: "A construction and real-estate demo website showcasing services, selected projects, and the studio's approach. Features a refined visual design, responsive layouts, and a project enquiry form to guide visitors from discovery to contact.",
        img: "/projects/stone-and-frame.webp",
        link: "https://construction-demosite.vercel.app/",
        tech: ["Construction", "Responsive UI", "Service Showcase"],
        imageClassName: "object-cover object-top",
    },
    {
        id: 11,
        color: "bg-gradient-to-br from-[#16234c] via-[#35458e] to-[#9cb8ff]",
        title: "The Wombat Post",
        desc: "Migrated the old WordPress site's content to a dedicated archive. Built two custom plugins for searching archived content from the new website and automatically transferring posts to the archive once they are six months old.",
        img: "/projects/wombat-search-top.jpg",
        archiveImg: "/projects/wombat-archive-results.jpg",
        link: "https://thewombatpost.com.au/",
        tech: ["WordPress", "2 Custom Plugins", "Archive Search", "Automation"],
        imageClassName: "object-cover object-top",
    },
    {
        id: 12,
        color: "bg-gradient-to-br from-[#281548] via-[#7042a6] to-[#d2baff]",
        title: "Embeddable Chatbot SaaS",
        desc: "A self-service SaaS platform that lets users add a chatbot to their own website with a copy-and-paste embed code. Designed for non-technical users, with a simple setup that requires no coding expertise. The project is not live yet.",
        img: "/projects/chatbot-saas.svg",
        link: "/projects/chatbot-saas.svg",
        tech: ["SaaS", "Chatbot", "Embed Code", "No-Code Setup"],
        imageClassName: "object-contain bg-[#181127]",
    },
    {
        id: 13,
        color: "bg-gradient-to-br from-[#082f35] via-[#0b6470] to-[#61d4bd]",
        title: "Web3 Crypto Platform",
        desc: "Developed a Web3 platform handling cryptocurrency market and investment data, wallet transactions, and end-to-end payment flows. Built custom transaction and payment handling without relying on third-party payment services.",
        img: "/projects/web3-platform.svg",
        link: "/projects/web3-platform.svg",
        tech: ["Web3", "Market Data", "Wallet Transactions", "Custom Payments"],
        imageClassName: "object-contain bg-[#08282d]",
    },
];

const ProjectCard = ({ item, scrollVelocity }) => {
    const blurValue = useTransform(scrollVelocity, [-1000, 0, 1000], [15, 0, 15]);

    return (
        <div className={`h-screen w-screen flex items-center justify-center p-6 md:p-12 lg:p-24 ${item.color} border-r-8 border-brutalist-black overflow-hidden`}>
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* TEXT CONTENT */}
                <div className="flex flex-col items-start gap-4 bg-brutalist-white p-8 md:p-12 border-8 border-brutalist-black shadow-brutalist">
                    <span className="text-2xl md:text-3xl font-heading font-black opacity-20">{String(item.id).padStart(2, "0")}</span>
                    <h2 className="text-4xl md:text-6xl font-heading font-black text-brutalist-black uppercase tracking-tighter">
                        {item.title}
                    </h2>
                    <p className="text-xl font-bold text-brutalist-black uppercase leading-[1.1]">
                        {item.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {item.tech.map((t) => (
                            <span key={t} className="px-3 py-1 bg-brutalist-black text-brutalist-white font-heading font-bold text-sm uppercase">
                                {t}
                            </span>
                        ))}
                    </div>
                    <Link
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="brutalist-btn mt-4 w-full text-center"
                    >
                        VIEW PROJECT
                    </Link>
                </div>

                {/* IMAGE CONTENT */}
                <motion.div
                    className={item.imageFrame || "relative aspect-video lg:aspect-square border-8 border-brutalist-black shadow-brutalist overflow-hidden"}
                    style={{ filter: useTransform(blurValue, v => `blur(${v}px)`) }}
                >
                    {item.archiveImg ? (
                        <div className="absolute inset-0 grid grid-rows-2 bg-brutalist-white">
                            <div className="relative min-h-0 overflow-hidden border-b-4 border-brutalist-black">
                                <Image
                                    src={item.img}
                                    alt={`${item.title} website header and search results`}
                                    fill
                                    unoptimized
                                    className="object-cover object-top"
                                />
                            </div>
                            <div className="relative min-h-0 overflow-hidden">
                                <Image
                                    src={item.archiveImg}
                                    alt={`${item.title} Results from Archive`}
                                    fill
                                    unoptimized
                                    className="object-cover object-top"
                                />
                            </div>
                        </div>
                    ) : (
                        <Image
                            src={item.img}
                            alt={item.title}
                            fill
                            unoptimized={item.img?.endsWith(".svg")}
                            className={item.imageClassName || "object-cover"}
                        />
                    )}
                </motion.div>
            </div>
        </div>
    );
};

const Works = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-92.3077%"]);
    const scrollVelocity = useVelocity(scrollYProgress);
    const smoothVelocity = useSpring(scrollVelocity, { stiffness: 100, damping: 30 });

    // NAVBAR HIDING LOGIC
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const navbar = document.querySelector("nav");
        if (!navbar) return;

        const sectionTop = targetRef.current?.offsetTop || 0;
        const sectionHeight = targetRef.current?.offsetHeight || 0;
        const scrollPosition = latest;

        if (scrollPosition > sectionTop - 100 && scrollPosition < (sectionTop + sectionHeight - 100)) {
            navbar.style.transform = "translateY(-100%)";
            navbar.style.opacity = "0";
            navbar.style.pointerEvents = "none";
            navbar.style.transition = "all 0.5s ease-in-out";
        } else {
            navbar.style.transform = "translateY(0)";
            navbar.style.opacity = "1";
            navbar.style.pointerEvents = "auto";
            navbar.style.transition = "all 0.5s ease-in-out";
        }
    });

    return (
        <section id="works">
            {/* INTRO SECTION */}
            <div className="h-screen w-screen relative overflow-hidden flex flex-col items-center justify-center bg-brutalist-white">
                <ImageTrailEffect
                    imageSources={[
                        "/trail1.png", "/trail2.png", "/trail3.png", "/trail4.png",
                        "/trail5.png", "/trail6.png", "/trail7.png", "/trail8.jpg"
                    ]}
                    containerClassName="h-full w-full"
                    imageClassName="w-32 h-40 border-4 border-brutalist-black shadow-brutalist"
                    triggerDistance={20}
                    maxTrailImages={5}
                    content={
                        <div className="pointer-events-none gap-8 z-10 flex flex-col items-center justify-center mt-10">
                            <h1 className="text-[8rem] md:text-[10rem] lg:text-[12rem] font-heading font-black text-brutalist-black leading-[0.7] tracking-tighter uppercase">
                                WORKS
                            </h1>
                            <div className=" bg-brutalist-black text-brutalist-white px-8 py-4 font-heading font-black text-xl uppercase tracking-widest">
                                Scroll to explore selected projects
                            </div>
                        </div>
                    }
                />
            </div>

            {/* HORIZONTAL SCROLL SECTION */}
            <div ref={targetRef} className="h-[1200vh] relative">
                <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                    <motion.div style={{ x }} className="flex">
                        {items.map((item) => (
                            <ProjectCard key={item.id} item={item} scrollVelocity={smoothVelocity} />
                        ))}
                    </motion.div>
                </div>
            </div>
            {/* FOOTER CTA (TRANSITION TO CONTACT) */}
            <div className="h-screen w-screen flex flex-col items-center justify-center bg-brutalist-black text-brutalist-white p-6 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

                <motion.h2
                    className="text-6xl md:text-[10rem] font-heading font-black leading-none tracking-tighter text-center uppercase"
                    whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
                >
                    LET&apos;S SCALE <br />YOUR VISION
                </motion.h2>

                <Link
                    href="#contact"
                    onClick={() => {
                        const confetti = require('canvas-confetti');
                        confetti({
                            particleCount: 150,
                            spread: 70,
                            origin: { y: 0.6 },
                            colors: ['#000000', '#DCEFFB', '#FFD100', '#FF3E9E']
                        });
                    }}
                    className="brutalist-btn bg-brutalist-yellow text-brutalist-black text-4xl px-16 py-8 mt-12 hover:bg-brutalist-white"
                >
                    HIRE ME
                </Link>
            </div>
        </section>
    );
};

export default Works;
