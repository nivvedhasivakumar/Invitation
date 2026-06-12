"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";

export default function Venue() {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-maroon mb-4">The Venue</h2>
          <div className="w-16 h-[1px] bg-gold mx-auto mb-6" />
          <p className="font-sans text-lg text-foreground/80">Join us at the beautiful Food Village in Chennai</p>
        </div>

        <div className="flex flex-row gap-4 sm:gap-12 items-stretch h-[300px] sm:h-auto">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex-1 flex flex-col justify-center bg-foreground/5 p-4 sm:p-8 md:p-12 rounded-xl sm:rounded-2xl border border-gold/20"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 sm:gap-4 mb-4 sm:mb-8 text-center sm:text-left">
              <MapPin className="text-gold w-6 h-6 sm:w-8 sm:h-8 flex-shrink-0 sm:mt-1" />
              <div>
                <h3 className="font-serif text-lg sm:text-2xl text-maroon mb-1 sm:mb-2">Food Village</h3>
                <p className="hidden sm:block font-sans text-foreground/80 leading-relaxed mb-4 text-xs sm:text-sm">
                  A beautiful and serene location chosen to host our celebrations. 
                  Experience the grandeur and elegant ambiance.
                </p>
                <p className="font-sans text-foreground/70 text-[10px] sm:text-sm">
                  Chennai, Tamil Nadu
                </p>
              </div>
            </div>

            <a 
              href="https://maps.google.com/?q=Food+Village,+Chennai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 sm:gap-2 bg-maroon text-cream px-3 py-2 sm:px-8 sm:py-4 rounded-full font-sans uppercase tracking-wider sm:tracking-widest text-[10px] sm:text-sm transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-maroon/20 w-full sm:w-fit"
            >
              <Navigation className="w-3 h-3 sm:w-4 sm:h-4" />
              Directions
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex-1 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white/50"
          >
            <iframe 
              src="https://maps.google.com/maps?q=Food+Village,+Chennai&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full object-cover filter contrast-125 saturate-50"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
