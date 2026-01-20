"use client";

import Image from "next/image";
import { motion, useScroll, useTransform, useVelocity, useSpring, useMotionValueEvent } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const roles = [
    {
        title: "Full Stack Developer",
        desc: "I’m a versatile full-stack developer crafting scalable, user-centric web applications with modern JavaScript frameworks and robust backend solutions. Explore my projects to see my end-to-end expertise in action!"
    },
    {
        title: "Agentic AI Developer",
        desc: "Designing autonomous AI agents and LLM-powered systems that solve complex problems independently. Expert in agent frameworks and intelligent automation, building production-ready solutions that enhance workflows and unlock new possibilities."
    },
    {
        title: "Mern Stack Developer",
        desc: "Specializing in the MERN stack, I build high-performance, dynamic web applications with MongoDB, Express.js, React, and Node.js. Check out my work to see seamless front-to-back solutions!"
    },
    {
        title: "AI-Driven Developer",
        desc: "Building intelligent, scalable AI solutions with expertise in generative AI, prompt engineering, and neural automation. Transforming complex problems into elegant, AI-enhanced products."
    },
    {
        title: "UI/UX Architect",
        desc: "I create intuitive, user-centered interfaces that prioritize accessibility, performance, and visual appeal. My expertise in UI/UX design ensures seamless user experiences across all devices."
    },
    {
        title: "WordPress Developer",
        desc: "As a WordPress developer, I create custom themes, plugins, and optimized websites tailored to your needs. Dive into my portfolio to see my WordPress-powered projects!"
    }
];

const AnimatedDescription = ({ text }) => {
    const words = text.split(" ");

    return (
        <div key={text} className="max-w-2xl flex flex-wrap gap-x-2">
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.5,
                        delay: i * 0.1,
                        ease: [0.215, 0.61, 0.355, 1]
                    }}
                    className="text-2xl text-brutalist-black font-bold leading-tight uppercase inline-block"
                >
                    {word}
                </motion.span>
            ))}
        </div>
    );
};

const Hero = () => {
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState("");
    const [isTyping, setIsTyping] = useState(true);
    const [charIndex, setCharIndex] = useState(0);

    const { scrollYProgress } = useScroll();

    const scrollVelocity = useVelocity(scrollYProgress);
    const smoothVelocity = useSpring(scrollVelocity, { stiffness: 100, damping: 30 });
    const blurValue = useTransform(smoothVelocity, [-1, 0, 1], [10, 0, 10]);

    const currentRole = roles[currentRoleIndex];

    useEffect(() => {
        let timeout;
        if (isTyping) {
            if (charIndex < currentRole.title.length) {
                timeout = setTimeout(() => {
                    setDisplayedText((prev) => prev + currentRole.title[charIndex]);
                    setCharIndex((prev) => prev + 1);
                }, 100);
            } else {
                timeout = setTimeout(() => {
                    setIsTyping(false);
                    setCharIndex(0);
                }, 3000);
            }
        } else {
            if (charIndex < currentRole.title.length) {
                timeout = setTimeout(() => {
                    setDisplayedText(currentRole.title.substring(0, currentRole.title.length - charIndex - 1));
                    setCharIndex((prev) => prev + 1);
                }, 50);
            } else {
                setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
                setIsTyping(true);
                setDisplayedText("");
                setCharIndex(0);
            }
        }
        return () => clearTimeout(timeout);
    }, [charIndex, isTyping, currentRoleIndex, currentRole]);

    return (
        <section id="home" className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-40 pb-24 overflow-hidden border-b-8 border-brutalist-black">
            {/* GRAPHIC BACKGROUND ELEMENTS */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-brutalist-cyan border-8 border-brutalist-black -z-10 rotate-12 translate-x-1/2 opacity-20" />
            <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-brutalist-pink border-8 border-brutalist-black -z-10 -rotate-12 -translate-x-1/2 opacity-20" />

            <div className="max-w-7xl mx-auto w-full flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center">

                {/* LEFT CONTENT */}
                <div className="lg:col-span-8 flex flex-col items-start gap-8 z-10 mt-6 md:mt-16">
                    <motion.div
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="bg-brutalist-black text-brutalist-white px-6 py-2 font-heading font-black text-base md:text-xl uppercase tracking-widest border-2 border-brutalist-black">
                            Pioneer of Digital Craft
                        </span>
                    </motion.div>

                    <motion.h1
                        style={{ filter: useTransform(blurValue, v => `blur(${v}px)`) }}
                        className="text-5xl md:text-7xl lg:text-[9rem] font-heading font-black leading-[0.8] tracking-tighter text-brutalist-black uppercase"
                    >
                        HASEEB<br />
                        <span className="text-brutalist-yellow" style={{ WebkitTextStroke: "2px black" }}>MAQSOOD</span>
                    </motion.h1>

                    <div className="flex flex-col gap-4 w-full">
                        <div className="flex items-center gap-4">
                            <div className="w-12 md:w-16 h-2 bg-brutalist-black" />
                            <p className="text-2xl md:text-5xl font-heading font-black text-brutalist-black uppercase italic tracking-tighter">
                                {displayedText}
                                <motion.span
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.5, repeat: Infinity }}
                                    className="inline-block w-4 h-10 md:w-6 md:h-14 bg-brutalist-black ml-2 align-middle border-2 border-brutalist-black"
                                />
                            </p>
                        </div>
                        <AnimatedDescription text={currentRole.desc} />
                    </div>

                    {/* MOBILE ONLY USER IMAGE (ABOVE BUTTONS, SMALLER) */}
                    <motion.div
                        className="lg:hidden relative w-full max-w-[220px] aspect-square z-10 border-4 border-brutalist-black bg-brutalist-yellow shadow-brutalist p-2 mt-4 mx-auto"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                    >
                        <div className="relative w-full h-full bg-brutalist-black overflow-hidden border-2 border-brutalist-black">
                            <Image
                                src="/me-pic.png"
                                alt="Haseeb Maqsood"
                                fill
                                priority
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-500 contrast-125"
                            />
                        </div>
                        <div className="absolute -bottom-3 -left-3 bg-brutalist-cyan text-brutalist-black border-2 border-brutalist-black px-2 py-1 font-heading font-black text-[10px] uppercase -rotate-12 shadow-[2px_2px_0px_0px_#000]">
                            AUTH_ID: 467
                        </div>
                    </motion.div>

                    <div className="flex flex-wrap gap-4 md:gap-6 mt-8 w-full md:w-auto">
                        <Link href="#works" className="brutalist-btn text-lg md:text-xl px-8 md:px-10 py-3 flex-1 md:flex-none text-center">
                            EXPLORE WORKS
                        </Link>
                        <Link href="#contact" className="brutalist-btn bg-brutalist-white text-lg md:text-xl px-8 md:px-10 py-3 flex-1 md:flex-none text-center">
                            START A PROJECT
                        </Link>
                    </div>
                </div>

                {/* DESKTOP ONLY USER IMAGE */}
                <div className="hidden lg:block lg:col-span-4 relative h-[600px] z-10 w-full">
                    <motion.div
                        className="relative w-full h-full border-8 border-brutalist-black bg-brutalist-yellow shadow-brutalist p-4 mt-12"
                        style={{
                            rotate: useTransform(scrollYProgress, [0, 1], [-3, 10]),
                            filter: useTransform(blurValue, v => `blur(${v * 2}px)`)
                        }}
                        initial={{ x: 100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                    >
                        <div className="relative w-full h-full bg-brutalist-black overflow-hidden border-4 border-brutalist-black">
                            <Image
                                src="/me-pic.png"
                                alt="Haseeb Maqsood"
                                fill
                                priority
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-500 contrast-125"
                            />
                        </div>
                        {/* STAMP IDENTIFIER */}
                        <div className="absolute -bottom-6 -left-6 bg-brutalist-cyan text-brutalist-black border-4 border-brutalist-black px-4 py-2 font-heading font-black text-sm uppercase -rotate-12 shadow-[4px_4px_0px_0px_#000]">
                            AUTH_ID: 467
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* VALUE PROP SECTION */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 mt-32">
                <motion.div
                    className="border-8 border-brutalist-black p-8 md:p-12 bg-brutalist-cyan shadow-brutalist-lg flex flex-col gap-6"
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-5xl md:text-7xl font-heading font-black text-brutalist-black uppercase tracking-tighter leading-[0.9]">
                        FULLSTACK<br />POWER
                    </h2>
                    <p className="text-xl md:text-2xl font-bold text-brutalist-black leading-tight uppercase">
                        Building scalable, production-ready systems with a focus on structural integrity and tactile user experiences.
                    </p>
                </motion.div>

                <motion.div
                    className="border-8 border-brutalist-black p-8 md:p-12 bg-brutalist-yellow shadow-brutalist-lg flex flex-col gap-6 relative overflow-hidden"
                    initial={{ y: 100, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <div className="text-8xl md:text-9xl font-heading font-black text-brutalist-black opacity-10 absolute -top-4 -right-4">01</div>
                    <h2 className="text-5xl md:text-7xl font-heading font-black text-brutalist-black uppercase tracking-tighter leading-[0.9] z-10">
                        AI-DRIVEN<br />EVOLUTION
                    </h2>
                    <p className="text-xl md:text-2xl font-bold text-brutalist-black leading-tight uppercase z-10">
                        Integrating autonomous reasoning and neural automation into applications that think, learn, and scale.
                    </p>
                </motion.div>
            </div>

            {/* MARQUEE EFFECT (RETRO VIBE) */}
            <div className="mt-32 -mx-24 bg-brutalist-black py-4 border-y-8 border-brutalist-black overflow-hidden flex whitespace-nowrap">
                <motion.div
                    animate={{ x: [0, -1000] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="flex gap-12 items-center"
                >
                    {[...Array(10)].map((_, i) => (
                        <span key={i} className="text-brutalist-white text-4xl font-heading font-black uppercase italic tracking-tighter">
                            - Ai Agent Developement - FULL STACK - AI ENGINEER - UI/UX ARCHITECT - SCALABLE SYSTEMS - AI-DRIVEN EVOLUTION -
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
