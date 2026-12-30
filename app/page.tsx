"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import OpeningBouquet from "@/components/OpeningBouquet";
import Introduction from "@/components/Introduction";
import Reassurance from "@/components/Reassurance";
import Appreciation from "@/components/Appreciation";
import PhotoGallery from "@/components/PhotoGallery";
import PersonalLetter from "@/components/PersonalLetter";
import ClosingBouquet from "@/components/ClosingBouquet";
import MusicToggle from "@/components/MusicToggle";

export default function Home() {
  const [started, setStarted] = useState(false);
  const [openingKey, setOpeningKey] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleContinue = useCallback(() => {
    setStarted(true);
    setTimeout(() => {
      contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
  }, []);

  const handleReplay = useCallback(() => {
    setStarted(false);
    // Remount the opening experience so its internal state returns to the prologue.
    setOpeningKey((key) => key + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!started) return;
    const onScroll = () => {
      const scrolled = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? Math.min((scrolled / height) * 100, 100) : 0;
      const bar = document.getElementById("progress-bar");
      if (bar) bar.style.width = `${progress}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [started]);

  return (
    <main className="relative overflow-x-hidden">
      {/* Thin elegant progress indicator */}
      {started && (
        <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-champagne/30">
          <div
            id="progress-bar"
            className="h-full bg-butter/90 transition-[width] duration-200 ease-out"
            style={{ width: "0%" }}
          />
        </div>
      )}

      {/* Optional music – only loads when user clicks */}
      <MusicToggle />

      <OpeningBouquet key={openingKey} onContinue={handleContinue} />

      {started && (
        <div ref={contentRef} className="space-y-0">
          {/* Slight intentional pause between major chapters via padding */}
          <div className="pt-4">
            <Introduction />
          </div>
          <div className="pt-2">
            <Reassurance />
          </div>
          <div className="pt-2">
            <Appreciation />
          </div>
          <div className="pt-2">
            <PhotoGallery />
          </div>
          <div className="pt-2">
            <PersonalLetter />
          </div>
          <div className="pt-2">
            <ClosingBouquet onReplay={handleReplay} />
          </div>
        </div>
      )}
    </main>
  );
}
