"use client";

import { useEffect, useState } from "react";

interface TrailDot {
  x: number;
  y: number;
  id: number;
  timestamp: number;
}

export default function Background() {
  const [mouseTrail, setMouseTrail] = useState<TrailDot[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let trailId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const newDot: TrailDot = {
        x: e.clientX,
        y: e.clientY,
        id: trailId++,
        timestamp: Date.now()
      };

      setMouseTrail(prev => {
        const updated = [...prev, newDot];
        // Keep only last 20 dots
        return updated.slice(-20);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Auto-fade old dots
    const fadeInterval = setInterval(() => {
      const now = Date.now();
      setMouseTrail(prev => prev.filter(dot => now - dot.timestamp < 1000));
    }, 50);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(fadeInterval);
    };
  }, []);

  return (
    <>
      {/* Background layer - behind content */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Animated gradient mesh background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900">
          {/* Animated orbs */}
          <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
          
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
          
          {/* Gradient overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        </div>
        
        {/* Floating particles - only render after mount to avoid hydration issues */}
        {mounted && (
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-blue-400 rounded-full animate-float"
                style={{
                  left: `${(i * 7 + 13) % 100}%`,
                  top: `${(i * 11 + 17) % 100}%`,
                  animationDelay: `${(i * 0.3) % 5}s`,
                  animationDuration: `${8 + (i % 7)}s`,
                  opacity: 0.3 + (i % 5) * 0.1,
                }}
              ></div>
            ))}
          </div>
        )}
      </div>

      {/* Mouse trail effect - FIXED POSITION, WORKS EVERYWHERE */}
      {mounted && mouseTrail.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {mouseTrail.map((dot, index) => {
            const age = Date.now() - dot.timestamp;
            const maxAge = 1000; // 1 second
            const lifeProgress = Math.max(0, 1 - age / maxAge);
            const progress = (index + 1) / mouseTrail.length;
            
            return (
              <div
                key={dot.id}
                className="absolute rounded-full transition-opacity duration-300"
                style={{
                  left: `${dot.x}px`,
                  top: `${dot.y}px`,
                  width: `${10 + progress * 6}px`,
                  height: `${10 + progress * 6}px`,
                  opacity: lifeProgress * progress * 0.9,
                  transform: 'translate(-50%, -50%)',
                  background: `radial-gradient(circle, 
                    rgba(147, 197, 253, ${lifeProgress}) 0%, 
                    rgba(167, 139, 250, ${lifeProgress * 0.8}) 40%,
                    rgba(96, 165, 250, 0) 100%)`,
                  boxShadow: `
                    0 0 25px rgba(147, 197, 253, ${lifeProgress * progress * 0.8}),
                    0 0 50px rgba(167, 139, 250, ${lifeProgress * progress * 0.5}),
                    0 0 75px rgba(96, 165, 250, ${lifeProgress * progress * 0.3})
                  `,
                }}
              ></div>
            );
          })}
        </div>
      )}
    </>
  );
}
