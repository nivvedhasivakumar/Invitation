"use client";

import { motion } from "framer-motion";

export default function Events() {
  return (
    <section className="py-24 px-6 relative bg-background">
      <div className="max-w-4xl mx-auto text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-16 flex flex-col items-center"
        >
          <p className="font-sans text-xl text-foreground mb-4">
            Smt. Sumathi Sivakumar &amp; Sri. Sivakumar
          </p>
          <p className="font-sans text-xl text-foreground mb-4">
            WITH
          </p>
          <p className="font-sans text-xl text-foreground mb-4">
            Smt. Sumathi Sankar &amp; Sri. Sankar
          </p>
          <p className="font-serif italic text-gold-dark text-2xl mb-8">
            cordially invite you
          </p>
          <p className="font-sans text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            With divine blessings and hearts filled with joy, and under the gracious guidance of our beloved elders, our families take immense pleasure in inviting you to a splendid celebration of love and union.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:gap-12 items-center mb-16 relative">
          {/* Decorative Divider */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold to-transparent -translate-x-1/2"></div>
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center md:text-right pr-4 md:pr-8"
          >
            <h3 className="font-serif text-xl sm:text-3xl md:text-4xl text-maroon mb-1 sm:mb-2 whitespace-nowrap">Nivvedha Sivakumar</h3>
            <p className="font-sans text-foreground/70 uppercase tracking-widest text-[10px] sm:text-sm">MBA</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-center md:text-left pl-4 md:pl-8"
          >
            <h3 className="font-serif text-xl sm:text-3xl md:text-4xl text-maroon mb-1 sm:mb-2 whitespace-nowrap">Subbiah Sankar</h3>
            <p className="font-sans text-foreground/70 uppercase tracking-widest text-[10px] sm:text-sm mb-1 sm:mb-2">M.A. Eng</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="bg-foreground/5 backdrop-blur-md border border-gold/30 rounded-2xl p-8 shadow-xl max-w-2xl mx-auto relative overflow-hidden"
        >
          {/* Corner decorations */}
          <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-gold opacity-50"></div>
          <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-gold opacity-50"></div>
          <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-gold opacity-50"></div>
          <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-gold opacity-50"></div>

          <h4 className="font-serif text-2xl text-gold-dark mb-4 uppercase tracking-widest">Wedding Reception</h4>
          
          <div className="flex flex-col gap-4 text-lg">
            <div className="flex items-center justify-center gap-2">
              <span className="text-maroon">📅</span>
              <span className="font-sans font-medium text-foreground">Sunday, 6th of September, 2026</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-maroon">⏰</span>
              <span className="font-sans font-medium text-foreground">6:00 PM onwards</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <span className="text-maroon">📍</span>
              <span className="font-sans font-medium text-foreground">Food Village, Chennai</span>
            </div>
          </div>
          
          <p className="mt-8 font-serif italic text-maroon/80 text-xl">
            "We request the honour of your esteemed presence to grace this joyous occasion and bless the couple."
          </p>
        </motion.div>

      </div>
    </section>
  );
}
