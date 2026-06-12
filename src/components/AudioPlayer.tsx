"use client";

import { useState, useRef, useEffect } from "react";
import { Music, Music2 } from "lucide-react";
import { motion } from "framer-motion";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // You can replace the src with any romantic instrumental track
    audioRef.current = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Audio play failed", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 1 }}
      onClick={togglePlay}
      className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gold text-maroon rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
      aria-label="Toggle Background Music"
    >
      {isPlaying ? (
        <Music2 className="w-6 h-6 animate-pulse" />
      ) : (
        <Music className="w-6 h-6" />
      )}
      
      {isPlaying && (
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cream opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-cream/50"></span>
        </span>
      )}
    </motion.button>
  );
}
