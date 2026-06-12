"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Monogram from "./Monogram";

const Particles = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="absolute inset-0 overflow-hidden pointer-events-none z-0"></div>;
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bg-gold rounded-full opacity-30 blur-[1px]"
          style={{
            width: Math.random() * 6 + 2 + "px",
            height: Math.random() * 6 + 2 + "px",
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
          }}
          animate={{
            y: [0, -100 - Math.random() * 100],
            x: [0, (Math.random() - 0.5) * 50],
            opacity: [0, 0.6, 0],
            scale: [0, Math.random() + 0.5, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 3,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

export default function Envelope({ onOpen }: { onOpen: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    setTimeout(() => {
      onOpen();
    }, 4000); // Grand sequence time
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F0A] overflow-hidden"
        initial={{ opacity: 1 }}
        animate={isOpen ? { opacity: 0, scale: 3 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 3, ease: "easeInOut" }}
        style={{ pointerEvents: isOpen ? "none" : "auto" }}
      >
        <Particles />
        
        {/* Intense Golden Flash at the end */}
        <motion.div 
          className="absolute inset-0 bg-white z-[60] pointer-events-none"
          initial={{ opacity: 0 }}
          animate={isOpen ? { opacity: [0, 1, 0] } : { opacity: 0 }}
          transition={{ duration: 1.5, delay: 2.5, times: [0, 0.5, 1] }}
        />

        {/* Ambient Glowing Aura behind the envelope */}
        <motion.div 
          className="absolute w-[150%] h-[150%] bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-gold/20 via-transparent to-transparent pointer-events-none z-0"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        <div 
          className="relative w-[90%] max-w-md h-[300px] md:h-[400px] cursor-pointer z-10" 
          onClick={handleOpen}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Envelope Back */}
          <div className="absolute inset-0 bg-gold-dark shadow-2xl rounded-sm overflow-hidden">
            {/* Shimmer sweep effect */}
            <motion.div 
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
              animate={!isOpen ? { x: ["-200%", "300%"] } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
            />
          </div>
          
          {/* Inner Card Peeking & Sliding Up */}
          <motion.div 
            className="absolute inset-x-4 top-4 bottom-8 bg-cream flex flex-col items-center justify-center rounded-sm shadow-inner overflow-hidden border border-gold/30"
            whileHover={!isOpen ? { y: -15 } : {}}
            animate={isOpen ? { y: -250, opacity: 1, zIndex: 15 } : { y: 0, opacity: 1, zIndex: 5 }}
            transition={{ type: "spring", stiffness: 60, delay: isOpen ? 1 : 0, duration: 1 }}
          >
            {/* Decorative border inside card */}
            <div className="absolute inset-2 border border-gold/40 rounded-sm pointer-events-none"></div>
            <div className="absolute inset-3 border border-gold/20 rounded-sm pointer-events-none"></div>

            <h2 className="text-3xl md:text-4xl font-serif text-maroon mb-2 text-center px-4 tracking-wider drop-shadow-sm">You&apos;re Invited</h2>
            <p className="font-sans text-xs tracking-[0.3em] text-foreground uppercase mt-4">
              {isOpen ? "Welcome" : "Tap to Open"}
            </p>
          </motion.div>

          {/* Envelope Flap (Top) */}
          <motion.div 
            className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-gold to-gold-dark origin-top rounded-t-sm shadow-xl z-10 border-b border-gold-light/50"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", backfaceVisibility: "hidden" }}
            initial={{ rotateX: 0 }}
            animate={isOpen ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 10 }}
            transition={{ duration: 1, delay: isOpen ? 0.3 : 0, ease: "easeInOut" }}
          />
          
          {/* Envelope Bottom Flap */}
          <div 
            className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-gold-dark to-gold rounded-b-sm shadow-2xl z-20 border-t border-gold-light/30"
            style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 40%, 50% 70%, 0 40%)" }}
          />

          {/* Wax Seal */}
          <motion.div 
            className="absolute top-[60%] md:top-[65%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-br from-maroon via-[#5A2A3A] to-maroon rounded-full z-30 shadow-[0_0_20px_rgba(0,0,0,0.5)] border-2 border-gold flex items-center justify-center cursor-pointer"
            initial={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            animate={isOpen ? { scale: [1, 1.5, 0], opacity: [1, 1, 0], rotate: 180 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <Monogram className="w-14 h-14 text-gold-light drop-shadow-md" />
            
            {/* Burst effect on click */}
            {isOpen && (
              <motion.div 
                className="absolute inset-0 rounded-full border-2 border-gold"
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: 3, opacity: 0 }}
                transition={{ duration: 0.5 }}
              />
            )}
          </motion.div>

          {/* Call to action floating hint */}
          <AnimatePresence>
            {!isOpen && !isHovered && (
              <motion.div 
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-gold-light font-sans text-xs tracking-[0.2em] uppercase whitespace-nowrap"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                Tap the seal to break it
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
