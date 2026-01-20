"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";

const Contact = () => {
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const formRef = useRef();
    const titleRef = useRef();
    const isTitleInView = useInView(titleRef, { once: true });

    const sendEmail = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(false);
        setIsLoading(true);

        const formData = new FormData(formRef.current);
        const data = {
            name: formData.get("user_name"),
            email: formData.get("user_email"),
            subject: formData.get("subject"),
            message: formData.get("user_message"),
        };

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await res.json();
            if (res.ok) {
                setSuccess(true);
                formRef.current.reset();
            } else {
                setError(result.message || "Failed to send message");
            }
        } catch (err) {
            console.error("Error:", err);
            setError("Network error. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="contact" className="bg-brutalist-white min-h-screen py-24 selection:bg-brutalist-yellow border-t-8 border-brutalist-black">
            <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-24 items-start">

                {/* LEFT CONTENT */}
                <div className="lg:col-span-5 flex flex-col gap-12">
                    <motion.div
                        ref={titleRef}
                        initial={{ x: -100, opacity: 0 }}
                        animate={isTitleInView ? { x: 0, opacity: 1 } : {}}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col gap-4"
                    >
                        <h1 className="text-7xl md:text-9xl font-heading font-black text-brutalist-black uppercase leading-[0.8] tracking-tighter">
                            GET IN<br />TOUCH
                        </h1>
                        <div className="bg-brutalist-black text-brutalist-white px-4 py-2 font-heading font-black text-xl uppercase self-start">
                            DIRECTORY_04
                        </div>
                    </motion.div>

                    <div className="flex flex-col gap-8">
                        <div className="border-4 border-brutalist-black p-6 bg-brutalist-cyan shadow-brutalist">
                            <h3 className="text-xl font-black uppercase text-brutalist-black mb-2 italic">Electronic Mail</h3>
                            <p className="text-2xl font-black text-brutalist-black uppercase tracking-tighter">haseebdev786@gmail.com</p>
                        </div>
                        <div className="border-4 border-brutalist-black p-6 bg-brutalist-yellow shadow-brutalist">
                            <h3 className="text-xl font-black uppercase text-brutalist-black mb-2 italic">Social Networks</h3>
                            <div className="flex gap-4">
                                {["GitHub", "LinkedIn", "Twitter"].map(s => (
                                    <span key={s} className="bg-brutalist-black text-brutalist-white px-3 py-1 font-heading font-bold text-sm uppercase cursor-pointer hover:bg-brutalist-white hover:text-brutalist-black transition-colors border-2 border-brutalist-black">
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="border-4 border-brutalist-black p-6 bg-brutalist-pink shadow-brutalist">
                            <h3 className="text-xl font-black uppercase text-brutalist-black mb-2 italic">Availability</h3>
                            <p className="text-2xl font-black text-brutalist-black uppercase tracking-tighter">Open  for  Q1  2026</p>
                        </div>
                    </div>
                </div>

                {/* RIGHT CONTENT (FORM) */}
                <motion.div
                    className="lg:col-span-7"
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <form
                        ref={formRef}
                        onSubmit={sendEmail}
                        className="border-8 border-brutalist-black p-8 md:p-12 bg-brutalist-white shadow-brutalist-lg flex flex-col gap-8 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 bg-brutalist-black text-brutalist-white px-6 py-2 font-heading font-black text-sm uppercase">
                            Transmission Form
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                                <label className="text-xl font-black uppercase text-brutalist-black tracking-tight underline decoration-4">Sender Name</label>
                                <input
                                    type="text"
                                    name="user_name"
                                    required
                                    className="bg-brutalist-white border-4 border-brutalist-black p-4 text-xl font-bold uppercase focus:bg-brutalist-yellow focus:outline-none transition-colors"
                                    placeholder="Insert Name"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xl font-black uppercase text-brutalist-black tracking-tight underline decoration-4">Sender Email</label>
                                <input
                                    type="email"
                                    name="user_email"
                                    required
                                    className="bg-brutalist-white border-4 border-brutalist-black p-4 text-xl font-bold uppercase focus:bg-brutalist-yellow focus:outline-none transition-colors"
                                    placeholder="name@email.com"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xl font-black uppercase text-brutalist-black tracking-tight underline decoration-4">Subject Reference</label>
                            <input
                                type="text"
                                name="subject"
                                required
                                className="bg-brutalist-white border-4 border-brutalist-black p-4 text-xl font-bold uppercase focus:bg-brutalist-yellow focus:outline-none transition-colors"
                                placeholder="Topic of Discussion"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xl font-black uppercase text-brutalist-black tracking-tight underline decoration-4">Encoded Message</label>
                            <textarea
                                rows={6}
                                name="user_message"
                                required
                                className="bg-brutalist-white border-4 border-brutalist-black p-4 text-xl font-bold uppercase focus:bg-brutalist-yellow focus:outline-none transition-colors resize-none"
                                placeholder="Write your transmission here..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            onClick={() => {
                                const confetti = require('canvas-confetti');
                                confetti({
                                    particleCount: 100,
                                    spread: 60,
                                    origin: { y: 0.8 },
                                    colors: ['#000000', '#DCEFFB', '#FFD100', '#FF3E9E']
                                });
                            }}
                            className="brutalist-btn text-3xl py-6 flex items-center justify-center gap-4 disabled:opacity-50"
                        >
                            {isLoading ? "TRANSMITTING..." : "SEND TRANSMISSION"}
                        </button>

                        {success && (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="bg-brutalist-cyan border-4 border-brutalist-black p-6 text-center shadow-brutalist"
                            >
                                <p className="text-2xl font-black uppercase text-brutalist-black">Message Received Successfully.</p>
                            </motion.div>
                        )}

                        {error && (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="bg-brutalist-pink border-4 border-brutalist-black p-6 text-center shadow-brutalist"
                            >
                                <p className="text-2xl font-black uppercase text-brutalist-black">Error Encountered: {error}</p>
                            </motion.div>
                        )}
                    </form>
                </motion.div>

            </div>
        </section>
    );
};

export default Contact;
