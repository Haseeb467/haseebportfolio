"use client";

import Brain from "@/components/brain";
import { motion, useInView, useScroll } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const skills = [
    "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express",
    "MongoDB", "PostgreSQL", "Tailwind", "Framer Motion", "Three.js", "Docker",
    "Langchain", "OpenAI", "CrewAI", "Twilio", "N8N", "Git", "Figma"
];

const experiences = [
    {
        title: "Freelancer",
        date: "2023 - 2025",
        desc: "Developed and delivered customized web solutions for diverse clients across business websites, e-commerce platforms, and portfolio sites. Specialized in responsive design, SEO optimization, and performance-driven development while ensuring seamless client collaboration and timely project delivery."
    },
    {
        title: "AI Agent Developer",
        date: "2024 - Present",
        desc: "Built and deployed AI agents using LangChain, Gemini API, and CrewAI. Worked on automation solutions such as WhatsApp chatbots, AI calling agents with Twilio, and tool-calling style agents integrated with web applications."
    },
    {
        title: "MERN Stack Specialist",
        date: "2023 - 2025",
        desc: "Developed full-stack applications using MongoDB, Express.js, React, and Node.js. Built secure authentication systems, role-based dashboards, and real-time features with a focus on performance and clean UI/UX."
    }
];

const About = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const skillRef = useRef(null);
    const isSkillRefInView = useInView(skillRef, { margin: "-100px" });

    const experienceRef = useRef(null);
    const isExperienceRefInView = useInView(experienceRef, { margin: "-100px" });

    return (
        <section id="about" ref={containerRef} className="bg-brutalist-white min-h-screen py-24 border-b-8 border-brutalist-black">
            <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row gap-24">

                {/* LEFT CONTENT */}
                <div className="flex-1 flex flex-col gap-32">

                    {/* BIOGRAPHY */}
                    <div className="flex flex-col gap-12">
                        <div className="flex items-center gap-20">
                            <div className="w-32 h-32 border-4 border-brutalist-black p-1 bg-brutalist-yellow">
                                <div className="relative w-full h-full bg-brutalist-black overflow-hidden border-2 border-brutalist-black">
                                    <Image
                                        src="/me-pic-2.png"
                                        alt="Haseeb"
                                        width={250}
                                        height={250}
                                        priority
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-6xl md:text-8xl font-heading font-black text-brutalist-black tracking-tighter uppercase">ABOUT</h1>
                                <span className="bg-brutalist-black text-brutalist-white px-3 py-1 font-heading font-bold text-sm self-start">ID NO: 467-ALPHA-94</span>
                            </div>
                        </div>

                        <div className="border-8 border-brutalist-black p-8 md:p-12 bg-brutalist-white shadow-brutalist relative">
                            <div className="absolute top-4 right-4 text-4xl font-black opacity-10">BIO_01</div>
                            <p className="text-2xl font-bold text-brutalist-black leading-tight uppercase">
                                I am a Senior Frontend Architect and AI Integration Specialist. My work is defined by <span className="text-brutalist-pink">structural honesty</span> and <span className="text-brutalist-cyan">technical precision</span>.
                                <br /><br />
                                I reject the average. Every project is an opportunity to push the boundaries of WebGL, framer-motion, and autonomous logic.
                            </p>
                        </div>
                    </div>

                    {/* SKILLS */}
                    <div ref={skillRef} className="flex flex-col gap-8">
                        <h2 className="text-4xl md:text-6xl font-heading font-black text-brutalist-black tracking-tighter uppercase border-b-8 border-brutalist-black pb-4">
                            TECH_SPECS
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {skills.map((skill, i) => (
                                <motion.div
                                    key={skill}
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={isSkillRefInView ? { scale: 1, opacity: 1 } : {}}
                                    transition={{ delay: i * 0.15, duration: 0.6, type: "spring" }}
                                    className="border-3 border-brutalist-black p-4 bg-brutalist-white shadow-brutalist-sm hover:bg-brutalist-yellow transition-colors cursor-crosshair group"
                                >
                                    <span className="text-sm font-black text-brutalist-black group-hover:italic">{skill}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* EXPERIENCE */}
                    <div ref={experienceRef} className="flex flex-col gap-12">
                        <h2 className="text-4xl md:text-6xl font-heading font-black text-brutalist-black tracking-tighter uppercase border-b-8 border-brutalist-black pb-4">
                            CHRONOLOGY
                        </h2>
                        <div className="flex flex-col gap-12 border-l-8 border-brutalist-black pl-8 ml-4">
                            {experiences.map((exp, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ x: 50, opacity: 0 }}
                                    animate={isExperienceRefInView ? { x: 0, opacity: 1 } : {}}
                                    transition={{ delay: i * 0.3, duration: 0.8, type: "spring" }}
                                    className="relative"
                                >
                                    <div className="absolute -left-[44px] top-2 w-6 h-6 bg-brutalist-yellow border-4 border-brutalist-black rounded-full" />
                                    <div className="bg-brutalist-white border-4 border-brutalist-black p-8 shadow-brutalist relative overflow-hidden group">
                                        <div className="absolute top-0 right-0 bg-brutalist-black text-brutalist-white px-4 py-1 text-sm font-black uppercase">
                                            {exp.date}
                                        </div>
                                        <h3 className="text-3xl font-heading font-black text-brutalist-black mb-2 uppercase">{exp.title}</h3>
                                        <p className="text-md font-bold text-brutalist-black/70 leading-tight uppercase">
                                            {exp.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* RIGHT CONTENT (BRAIN) */}
                <div className="hidden lg:block w-1/3 relative">
                    <div className="sticky top-0 h-screen flex items-center justify-center">
                        <div className="w-full h-[120vh] max-h-[800px]">
                            <Brain scrollYProgress={scrollYProgress} />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
