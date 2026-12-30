"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteData } from "@/data/siteData";

export default function PersonalLetter() {
  const [opened, setOpened] = useState(false);
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const [finishedPulse, setFinishedPulse] = useState(false);
  const skipRef = useRef(false);
  const fullText = siteData.letter.content;

  useEffect(() => {
    if (!opened || done) return;
    skipRef.current = false;
    let i = 0;
    const interval = setInterval(() => {
      if (skipRef.current) {
        setDisplayed(fullText);
        setDone(true);
        setFinishedPulse(true);
        clearInterval(interval);
        return;
      }
      if (i < fullText.length) {
        setDisplayed(fullText.slice(0, i + 1));
        i++;
      } else {
        setDone(true);
        setFinishedPulse(true);
        clearInterval(interval);
      }
    }, 15);
    return () => clearInterval(interval);
  }, [opened, done, fullText]);

  const handleSkip = () => {
    if (!done) {
      skipRef.current = true;
      setDisplayed(fullText);
      setDone(true);
      setFinishedPulse(true);
    }
  };

  return (
    <section className="min-h-[100dvh] flex items-center justify-center px-4 py-16 sm:py-20">
      <div className="max-w-xl w-full mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal mb-6 sm:mb-8"
        >
          {siteData.letter.heading}
        </motion.h2>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="closed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="space-y-6 sm:space-y-8"
            >
              <p className="font-serif text-lg sm:text-xl text-olive italic px-2">
                {siteData.letter.teaser}
              </p>

              <div className="relative mx-auto w-52 h-32 sm:w-64 sm:h-40">
                <div className="absolute inset-0 bg-champagne/40 rounded-lg border border-champagne shadow-md" />
                <div
                  className="absolute top-0 left-0 right-0 h-16 sm:h-20 bg-butter/60 rounded-t-lg"
                  style={{ clipPath: "polygon(0 0, 50% 70%, 100% 0)" }}
                />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-olive/20 flex items-center justify-center">
                  <span className="text-olive text-xs">♥</span>
                </div>
              </div>

              <button
                onClick={() => setOpened(true)}
                className="px-7 sm:px-8 py-3.5 bg-butter text-charcoal font-medium rounded-full shadow-md hover:bg-butter/90 active:scale-95 transition-all min-h-[48px] text-sm sm:text-base"
              >
                {siteData.letter.openButton}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, y: 24 }}
              animate={{
                opacity: 1,
                y: 0,
                boxShadow: finishedPulse
                  ? "0 0 0 3px rgba(244,217,120,0.45), 0 12px 30px -8px rgba(41,40,32,0.12)"
                  : "0 12px 30px -8px rgba(41,40,32,0.12)",
              }}
              transition={{ duration: 0.5 }}
              className="bg-warmwhite border border-champagne/60 rounded-xl p-5 sm:p-8 md:p-10 text-left relative"
              onClick={handleSkip}
              onTouchEnd={handleSkip}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") handleSkip();
              }}
              aria-label={done ? "Letter content" : "Tap to skip animation"}
            >
              {!done && (
                <p className="absolute top-3 right-4 text-[11px] sm:text-xs text-olive/60">
                  Tap to skip
                </p>
              )}
              <pre className="font-handwritten text-[17px] sm:text-lg md:text-xl leading-relaxed text-charcoal whitespace-pre-wrap break-words">
                {displayed}
                {!done && (
                  <span className="inline-block w-0.5 h-5 bg-charcoal/60 ml-0.5 animate-pulse" />
                )}
              </pre>

              {/* Subtle finish acknowledgement */}
              <AnimatePresence>
                {done && (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-center text-xs text-olive/70 font-serif italic"
                  >
                    — end of letter —
                  </motion.p>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
