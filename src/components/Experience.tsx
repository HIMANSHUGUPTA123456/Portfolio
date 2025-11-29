"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "BPCL (Bharat Petroleum Corporation Limited)",
    role: "Management Trainee",
    period: "Present",
    description: "Currently working as a Management Trainee, contributing to strategic initiatives and operations.",
    color: "blue"
  },
  {
    company: "United Tech Lab",
    role: "Software Engineer / Intern", // Assuming role, can be generic
    period: "Past",
    description: "Worked at a startup environment, developing innovative solutions and gaining hands-on experience in tech.",
    color: "purple"
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Work Experience
            </span>
          </h2>

          <div className="max-w-3xl mx-auto space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 border-l-2 border-gray-800 hover:border-blue-500 transition-colors"
              >
                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50 animate-pulse" />
                
                <div className="glass-strong p-6 rounded-xl hover:border-blue-500/50 transition-all hover-lift">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                      <Briefcase size={20} className="text-blue-400" />
                      {exp.role}
                    </h3>
                    <span className="text-sm text-gray-400 glass px-3 py-1 rounded-full">
                      {exp.period}
                    </span>
                  </div>
                  <h4 className="text-lg text-blue-400 mb-3">{exp.company}</h4>
                  <p className="text-gray-400 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
