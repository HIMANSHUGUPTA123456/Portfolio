"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    try {
      const response = await fetch('https://formspree.io/f/xovbkdnb', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setFormState('success');
        form.reset();
        setTimeout(() => setFormState('idle'), 5000);
      } else {
        setFormState('error');
        setTimeout(() => setFormState('idle'), 5000);
      }
    } catch (error) {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">Let's Connect</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                I'm currently open to new opportunities and collaborations. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>
              
              <div className="space-y-4">
                <a href="mailto:himgupta01072003@gmail.com" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors p-4 bg-white/5 rounded-lg border border-white/5 hover:border-white/20">
                  <Mail className="text-blue-400" />
                  <span>himgupta01072003@gmail.com</span>
                </a>
                <a href="https://www.linkedin.com/in/himanshu-gupta-945272231" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors p-4 bg-white/5 rounded-lg border border-white/5 hover:border-white/20">
                  <Linkedin className="text-blue-400" />
                  <span>LinkedIn Profile</span>
                </a>
                <a href="https://github.com/HIMANSHUGUPTA123456" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors p-4 bg-white/5 rounded-lg border border-white/5 hover:border-white/20">
                  <Github className="text-blue-400" />
                  <span>GitHub Profile</span>
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6 glass-strong p-8 rounded-2xl hover:border-green-500/30 transition-all">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  required
                  className="w-full glass border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:glow-blue transition-all"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  required
                  className="w-full glass border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:glow-blue transition-all"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  required
                  rows={4}
                  className="w-full glass border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:glow-blue transition-all resize-none"
                  placeholder="Your message..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={formState !== 'idle'}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover-lift glow-blue"
              >
                {formState === 'idle' && (
                  <>
                    Send Message <Send size={18} />
                  </>
                )}
                {formState === 'submitting' && 'Sending...'}
                {formState === 'success' && '✓ Message Sent!'}
                {formState === 'error' && '✗ Failed. Try again?'}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
