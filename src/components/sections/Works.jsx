"use client";

import { motion, useScroll, useTransform, useVelocity, useSpring, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import ImageTrailEffect from "@/components/lightswind/ImageTrailEffect";

const items = [
    {
        id: 1,
        color: "bg-gradient-to-br from-[#020806] via-[#082319] to-[#00d084]",
        title: "Auto Skin Wraps",
        desc: "A custom-coded automotive styling website for wraps, PPF, window tint, headliners, ceramic coatings, and premium vehicle finish services. Designed with a bold dark interface, green accents, service cards, gallery sections, testimonials, and a conversion-focused quote flow.",
        img: "/autoskinwraps-2.png",
        link: "https://autoskinwraps.com/",
        tech: ["Custom Code", "Next.js", "Tailwind CSS", "Responsive UI"],
        imageClassName: "object-cover object-top",
    },
    {
        id: 2,
        color: "bg-gradient-to-br from-gray-700 to-yellow-400",
        title: "Next.js Commerce",
        desc: "A modern e-commerce platform built with Next.js. Features include user authentication, product catalog, shopping cart functionality, and secure payment integration with Stripe API.",
        img: "/ecommainpic.png",
        link: "/ecommainpic.png",
        tech: ["Next.js", "TypeScript", "Stripe"],
    },
    {
        id: 3,
        color: "bg-gradient-to-br from-red-800 to-indigo-400",
        title: "WispWish AI",
        desc: "An AI-powered gifting platform where users can generate personalized gifts such as poems, images, voices, and songs. Built with full-stack technologies to provide a seamless and creative gift experience.",
        img: "/wispwishpic2.png",
        link: "https://www.wispwish.com/",
        tech: ["Node.js", "OpenAI", "React", "MongoDB"],
    },
    {
        id: 4,
        color: "bg-gradient-to-br from-[#2c4d44] to-teal-600",
        title: "Service Business",
        desc: "A professional service-oriented website built with WordPress and Elementor. It features a modern design, responsive layout, and customizable sections to showcase services and portfolio effectively.",
        img: "/servicewebsite.png",
        link: "https://mediumaquamarine-yak-187193.hostingersite.com/#",
        tech: ["WordPress", "Elementor", "SEO Friendly"],
    },
    {
        id: 5,
        color: "bg-gradient-to-br from-yellow-600 to-yellow-400",
        title: "AI Voice Agent",
        desc: "An AI-powered voice assistant built with Next.js and OpenAI. Features include real-time voice-to-text conversion, natural language processing, and dynamic responses to user queries.",
        img: "/ai-voice-agent-2.png",
        link: "https://calling-agent-omega.vercel.app",
        tech: ["Next.js", "TypeScript", "OpenAI API", "Twilio API", "Bland Ai", "MongoDB"],
    },
    {
        id: 6,
        color: "bg-gradient-to-br from-yellow-600 to-yellow-400",
        title: "SmartLedger",
        desc: "An agentic AI-powered conversational assistant built with Next.js and modern AI models. It allows users to naturally log expenses and tasks through chat, automatically stores them in a database, and intelligently manages reminders and follow-ups using autonomous agents.",
        img: "/smartledger.png",
        link: "https://calling-agent-omega.vercel.app",
        tech: ["Next.js", "TypeScript", "OpenAI API", "Twilio API", "Bland Ai", "MongoDB"],
    },
    {
        id: 7,
        color: "bg-gradient-to-br from-[#fff] via-[#fff] to-[#00d084]",
        title: "Doctor Website",
        desc: "A healthcare website for family medicine, preventive care, occupational health, lifestyle management, and patient wellness services. Designed with a clean professional interface, trust-focused branding, service cards, patient testimonials, and appointment booking experience.",
        img: "/doctor-website.png",
        link: "https://doctor-website-beta-flame.vercel.app/",
        tech: ["Next.js", "Tailwind CSS", "Responsive UI"],
        imageClassName: "object-cover object-top",
    },
];

const ProjectCard = ({ item, scrollVelocity }) => {
    const blurValue = useTransform(scrollVelocity, [-1000, 0, 1000], [15, 0, 15]);

    return (
        <div className={`h-screen w-screen flex items-center justify-center p-6 md:p-12 lg:p-24 ${item.color} border-r-8 border-brutalist-black overflow-hidden`}>
            <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* TEXT CONTENT */}
                <div className="flex flex-col items-start gap-4 bg-brutalist-white p-8 md:p-12 border-8 border-brutalist-black shadow-brutalist">
                    <span className="text-2xl md:text-3xl font-heading font-black opacity-20">0{item.id}</span>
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
                    <Image
                        src={item.img}
                        alt={item.title}
                        fill
                        className={item.imageClassName || "object-cover"}
                    />
                </motion.div>
            </div>
        </div>
    );
};

const Works = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: targetRef });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-85.714%"]);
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
            <div ref={targetRef} className="h-[700vh] relative">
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
