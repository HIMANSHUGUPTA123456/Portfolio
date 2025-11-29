"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink, Folder } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    title: "Apna Dost",
    description: "AI-Powered Mental Wellness Platform",
    tags: ["Next.js", "FastApi", "Firebase","Google Gemini AI"],
    links: { demo: "https://apnadost-frontend.vercel.app/", github: "#" },
    image: "/Apna_dost.png"
  },
  {
    title: "Online Judge",
    description: "A project made with an intention to learn how coding platforms work",
    tags: ["React", "Node.js", "MongoDB"],
    links: { demo: "https://online-judge-e34be.web.app/", github: "https://github.com/HIMANSHUGUPTA123456/Online-Judge" },
    image: "/Online_Judge.png"
  },
  {
    title: "Covid Detection using X-Rays",
    description: "Project using ANN, CNN to detect Covid-19 from X-Rays images of patients",
    tags: ["Python", "Kaggle", "TensorFlow", "Sklearn"],
    links: { demo: "#", github: "https://github.com/HIMANSHUGUPTA123456/covid_detection_using_x-rays" },
    image: "/Covid_Detection.png"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group glass rounded-xl overflow-hidden hover:border-pink-500/50 transition-all transform-3d hover-lift"
              >
                <div className="h-48 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-blue-500/10 flex items-center justify-center relative overflow-hidden">
                  {project.image ? (
                    <Image 
                      src={project.image} 
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <Folder size={48} className="text-gray-400 group-hover:text-pink-400 transition-colors z-10" />
                  )}
                  {/* Animated gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-pink-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-xs px-3 py-1 glass rounded-full text-gray-300 hover:text-white hover:border-pink-500/50 transition-all">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a href={project.links.github} className="text-gray-400 hover:text-pink-400 flex items-center gap-2 text-sm transition-colors">
                      <Github size={16} /> Code
                    </a>
                    <a href={project.links.demo} className="text-gray-400 hover:text-pink-400 flex items-center gap-2 text-sm transition-colors">
                      <ExternalLink size={16} /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
