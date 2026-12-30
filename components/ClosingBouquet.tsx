"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { siteData } from "@/data/siteData";
import FloatingPetals from "./FloatingPetals";

interface ClosingBouquetProps {
  onReplay: () => void;
}

export default function ClosingBouquet({ onReplay }: ClosingBouquetProps) {
  const [clicks, setClicks] = useState(0);
  const [showEaster, setShowEaster] = useState(false);
  const lastClick = useRef(0);

  const handleBouquetClick = () => {
    const now = Date.now();
    // Reset streak if clicks are too far apart
    if (now - lastClick.current > 1200) {
      setClicks(1);
    } else {
      setClicks((c) => c + 1);
    }
    lastClick.current = now;

    if (clicks + 1 >= 3) {
      setShowEaster(true);
    }
  };

  return (
    <section className="min-h-[100dvh] flex flex-col items-center justify-center px-4 py-16 sm:py-20 relative overflow-hidden bg-gradient-to-b from-ivory via-[#F5EDD8] to-[#F0E6C8]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-80 h-80 sm:w-[500px] sm:h-[500px] bg-butter/25 rounded-full blur-3xl" />
      </div>

      <FloatingPetals count={8} active={true} />

      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6 sm:space-y-8">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal"
        >
          {siteData.closing.heading}
        </motion.h2>

        <div className="space-y-4 sm:space-y-5 px-1">
          {siteData.closing.messages.map((msg, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 + i * 0.22, duration: 0.6 }}
              className="text-sm sm:text-base md:text-lg leading-relaxed text-charcoal/90"
            >
              {msg}
            </motion.p>
          ))}
        </div>

        {/* Final bouquet – slower, more deliberate */}
        <motion.div
          initial={{ opacity: 0, scale: 0.82, y: 28 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
          className="py-4 sm:py-6 relative flex justify-center"
        >
          <button
            onClick={handleBouquetClick}
            className="relative w-[220px] h-[260px] sm:w-64 sm:h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden shadow-2xl shadow-champagne/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-butter"
            aria-label="Final bouquet"
          >
            <Image
              src="/images/bouquet-closing.png"
              alt="A soft bouquet of yellow roses and white daisies"
              fill
              sizes="(max-width: 640px) 220px, (max-width: 768px) 256px, 288px"
              className="object-cover object-center"
            />
          </button>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-44 h-8 bg-butter/25 blur-xl rounded-full pointer-events-none" />
        </motion.div>

        {/* Stronger final line */}
        <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4 px-1">
          {siteData.closing.final.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 + i * 0.25, duration: 0.6 }}
              className="font-serif text-base sm:text-lg md:text-xl text-charcoal"
            >
              {line}
            </motion.p>
          ))}

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5, duration: 0.7 }}
            className="font-serif text-lg sm:text-xl md:text-2xl text-olive italic pt-2"
          >
            {siteData.closing.strongerFinal}
          </motion.p>
        </div>

        {/* Easter egg reveal */}
        <AnimatePresence>
          {showEaster && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 px-5 py-4 bg-warmwhite/90 border border-champagne rounded-xl shadow-sm"
            >
              <p className="font-handwritten text-base sm:text-lg text-charcoal/90 leading-relaxed">
                {siteData.closing.easterEgg}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.8 }}
          className="pt-4 sm:pt-6"
        >
          <p className="font-handwritten text-lg sm:text-xl text-olive whitespace-pre-line mb-8 sm:mb-10">
            {siteData.closing.signature}
          </p>

          <button
            onClick={onReplay}
            className="px-7 sm:px-8 py-3 border-2 border-champagne text-charcoal rounded-full hover:bg-butter/40 active:scale-95 transition-all min-h-[48px] font-medium text-sm sm:text-base"
          >
            {siteData.closing.replay}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
