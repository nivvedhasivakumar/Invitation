"use client";

import { useState, useEffect } from "react";
import Envelope from "@/components/Envelope";
import Hero from "@/components/Hero";
import Events from "@/components/Events";
import Countdown from "@/components/Countdown";
import Venue from "@/components/Venue";
import Footer from "@/components/Footer";
import AudioPlayer from "@/components/AudioPlayer";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-gold selection:text-white">
      <Envelope onOpen={() => setIsOpened(true)} />
      
      {isOpened && (
        <div className="animate-in fade-in duration-1000 ease-in-out">
          <AudioPlayer />
          <Hero />
          <Events />
          <Countdown />
          <Venue />
          <Footer />
        </div>
      )}
    </main>
  );
}
