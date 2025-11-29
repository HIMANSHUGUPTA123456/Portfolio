"use client";

import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center pt-20">
            <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex-1 text-center md:text-left"
                >
                    <h1 className="text-2xl md:text-4xl text-blue-400 font-medium mb-4">Hello, I'm Himanshu Gupta</h1>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent gradient-animate">
                            Management Trainee
                        </span>
                        <br />
                        <span className="text-2xl md:text-4xl text-gray-400">
                            at BPCL
                        </span>
                    </h2>
                    <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto md:mx-0">
                        Passionate about technology and management. Previously worked at United Tech Lab.
                        Building modern solutions for complex problems.
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
                        <a
                            href="/Himanshu_Gupta_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all flex items-center justify-center gap-2 hover-lift glow-blue"
                        >
                            <Download size={20} />
                            Download Resume
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-3 glass border border-white/20 hover:border-white/40 text-gray-300 hover:text-white rounded-full font-medium transition-all flex items-center justify-center gap-2 hover-lift"
                        >
                            <Mail size={20} />
                            Message Me
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex-1 flex justify-center"
                >
                    <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-blue-500/30 shadow-2xl shadow-blue-500/20 animate-float-slow hover-lift glow-blue">
                        <Image 
                            src="/profile.jpg" 
                            alt="Profile" 
                            fill 
                            sizes="(max-width: 768px) 256px, 320px"
                            className="object-cover"
                        />
                        {/* Gradient overlay for depth */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-transparent to-purple-500/20 pointer-events-none"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
