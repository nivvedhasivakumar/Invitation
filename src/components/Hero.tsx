"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Background elegant pattern or particles could go here. For now, a subtle radial gradient. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cream via-background to-background opacity-80" />

      <motion.div 
        className="relative z-10 text-center px-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5 }}
      >
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="font-sans tracking-[0.3em] uppercase text-gold-dark text-sm md:text-base">
            With Divine Blessings
          </span>
        </motion.div>

        <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl lg:text-8xl text-maroon mb-4 sm:mb-6 tracking-wide drop-shadow-sm whitespace-nowrap flex items-center justify-center">
          Nivvedha
          <span className="text-gold mx-2 sm:mx-4 inline-block transform -rotate-12 scale-125 sm:scale-150 font-serif italic">&amp;</span>
          Subbiah
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="mt-6 sm:mt-8 flex flex-col items-center gap-3 sm:gap-4 px-4"
        >
          <p className="font-sans text-sm sm:text-lg md:text-2xl text-foreground max-w-2xl mx-auto leading-relaxed">
            Invite you to a splendid celebration of love and union.
          </p>
          <div className="w-24 h-[1px] bg-gold my-4" />
          <p className="font-serif text-2xl md:text-3xl text-maroon tracking-wider">
            September 06, 2026
          </p>
        </motion.div>
      </motion.div>

      {/* Floating flower petals or sparkles effect can be added via framer-motion loops */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center text-gold-dark">
        <span className="font-sans text-xs uppercase tracking-widest mb-2">Scroll to Begin</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </section>
  );
}
