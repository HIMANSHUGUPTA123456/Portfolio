"use client";

import { motion } from "framer-motion";

const skillCategories = [
    {
        title: "Technical",
        skills: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "Database Management", "System Design"]
    },
    {
        title: "Management & Tools",
        skills: ["Project Management", "Agile", "Strategic Planning", "Team Leadership", "Git", "Jira", "Analytics"]
    }
];

export default function Skills() {
    return (
        <section id="skills" className="py-20">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
                        <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                            Skills & Expertise
                        </span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
                        {skillCategories.map((category, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="glass-strong p-8 rounded-2xl hover:border-purple-500/50 transition-all hover-lift"
                            >
                                <h3 className="text-xl font-bold mb-6 text-center text-gray-200">{category.title}</h3>
                                <div className="flex flex-wrap justify-center gap-3">
                                    {category.skills.map((skill, sIdx) => (
                                        <motion.span
                                            key={sIdx}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: idx * 0.2 + sIdx * 0.05 }}
                                            className="px-4 py-2 glass rounded-full text-sm text-gray-300 hover:text-white border border-white/10 hover:border-purple-500/50 transition-all cursor-default hover-lift glow-purple"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
