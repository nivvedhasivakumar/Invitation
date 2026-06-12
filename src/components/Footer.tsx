"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Footer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer className="relative bg-background py-32 px-6 overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Sparkles / Stars Background */}
      {mounted && (
        <div className="absolute inset-0 opacity-20">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-gold-light rounded-full"
              style={{
                width: Math.random() * 4 + 1 + "px",
                height: Math.random() * 4 + 1 + "px",
                top: Math.random() * 100 + "%",
                left: Math.random() * 100 + "%",
                animation: `twinkle ${Math.random() * 5 + 3}s infinite alternate`
              }}
            />
          ))}
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
        className="relative z-10"
      >
        <h2 className="font-serif text-5xl md:text-7xl text-gold mb-8">Thank You</h2>
        <p className="font-sans text-xl text-cream/80 max-w-2xl mx-auto leading-relaxed mb-12">
          Your presence will add grandeur to our celebration, and your blessings will be treasured as we begin this beautiful new chapter.
        </p>
        
        <p className="font-serif text-3xl text-gold-dark italic">Nivvedha &amp; Subbiah</p>
      </motion.div>

      <div className="absolute bottom-4 text-center w-full text-white/30 font-sans text-xs uppercase tracking-widest">
        Made with love for the beautiful couple
      </div>
    </footer>
  );
}
