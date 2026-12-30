"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { siteData } from "@/data/siteData";
import FloatingPetals from "./FloatingPetals";

interface OpeningBouquetProps {
  onContinue: () => void;
}

export default function OpeningBouquet({ onContinue }: OpeningBouquetProps) {
  const [stage, setStage] = useState<"prologue" | "intro" | "question" | "yes" | "noFinal">("prologue");
  const [noCount, setNoCount] = useState(0);
  const [noPosIndex, setNoPosIndex] = useState(0);
  const [buttonsDisabled, setButtonsDisabled] = useState(false);
  const [showPetals, setShowPetals] = useState(false);
  const lastTrigger = useRef(0);

  // Prologue auto-advance
  useEffect(() => {
    if (stage !== "prologue") return;
    const t = setTimeout(() => setStage("intro"), 3200);
    return () => clearTimeout(t);
  }, [stage]);

  // Playful but bounded positions
  const positions = [
    { x: 0, y: 0 },
    { x: 70, y: -28 },
    { x: -60, y: 22 },
    { x: 50, y: 36 },
    { x: -45, y: -20 },
    { x: 35, y: 12 },
  ];

  const handleNoInteraction = useCallback(() => {
    const now = Date.now();
    if (now - lastTrigger.current < 420) return;
    lastTrigger.current = now;

    if (noCount < 5) {
      setNoCount((c) => c + 1);
      setNoPosIndex((p) => p + 1);
    }
  }, [noCount]);

  const handleYes = () => {
    if (buttonsDisabled) return;
    setButtonsDisabled(true);
    setShowPetals(true);
    setStage("yes");
  };

  const handleNoClick = () => {
    if (buttonsDisabled) return;
    if (noCount >= 5) setStage("noFinal");
  };

  const currentPos = positions[Math.min(noPosIndex, positions.length - 1)];

  return (
    <section className="min-h-[100dvh] flex flex-col items-center justify-center px-4 py-10 sm:py-12 relative overflow-hidden">
      {/* Warm ambient glow – intensifies after YES */}
      <div className="absolute inset-0 pointer-events-none transition-all duration-1000">
        <div
          className={`absolute top-1/4 left-1/2 -translate-x-1/2 rounded-full blur-3xl transition-all duration-1000 ${
            stage === "yes" || showPetals
              ? "w-[28rem] h-[28rem] bg-butter/35"
              : "w-72 h-72 sm:w-96 sm:h-96 bg-butter/20"
          }`}
        />
      </div>

      {/* Subtle petals only after YES */}
      <FloatingPetals count={10} active={showPetals} />

      <div className="relative z-10 w-full max-w-lg flex flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {/* PROLOGUE */}
          {stage === "prologue" && (
            <motion.div
              key="prologue"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              {siteData.prologue.lines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.55, duration: 0.7 }}
                  className="font-serif text-lg sm:text-xl text-olive italic"
                >
                  {line}
                </motion.p>
              ))}
            </motion.div>
          )}

          {/* MAIN CONTENT (intro / question / yes / noFinal) */}
          {stage !== "prologue" && (
            <motion.div
              key="main"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full flex flex-col items-center"
            >
              {/* Bouquet */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="mb-6 sm:mb-8 relative w-full flex justify-center"
              >
                <div className="relative w-[220px] h-[260px] sm:w-64 sm:h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden shadow-xl shadow-champagne/40">
                  <Image
                    src="/images/bouquet-opening.png"
                    alt="A beautiful bouquet of butter-yellow roses"
                    fill
                    sizes="(max-width: 640px) 220px, (max-width: 768px) 256px, 288px"
                    className="object-cover object-center"
                    priority
                  />
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-40 h-6 bg-butter/30 blur-xl rounded-full" />
              </motion.div>

              <AnimatePresence mode="wait">
                {stage === "intro" && (
                  <motion.div
                    key="intro"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-3 sm:space-y-4 px-1"
                  >
                    {siteData.opening.intro.map((line, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 + i * 0.22 }}
                        className="font-serif text-base sm:text-lg md:text-xl text-charcoal/90 leading-relaxed"
                      >
                        {line}
                      </motion.p>
                    ))}
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.3 }}
                      className="font-serif text-lg sm:text-xl md:text-2xl text-olive mt-4 sm:mt-6 italic"
                    >
                      {siteData.opening.teaser}
                    </motion.p>
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.7 }}
                      onClick={() => setStage("question")}
                      className="mt-6 sm:mt-8 px-7 sm:px-8 py-3 bg-butter text-charcoal font-medium rounded-full shadow-md hover:bg-butter/90 active:scale-95 transition-all min-h-[48px] text-sm sm:text-base"
                    >
                      Continue
                    </motion.button>
                  </motion.div>
                )}

                {stage === "question" && (
                  <motion.div
                    key="question"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="w-full px-1"
                  >
                    <p className="font-serif text-xl sm:text-2xl md:text-3xl text-charcoal mb-6 sm:mb-8 leading-snug">
                      {siteData.opening.question}
                    </p>

                    <div className="min-h-[4.2rem] sm:min-h-[4.5rem] mb-5 sm:mb-6 flex items-center justify-center">
                      <AnimatePresence mode="wait">
                        {noCount > 0 && noCount <= 5 && (
                          <motion.div
                            key={noCount}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            className="space-y-1"
                          >
                            <p className="font-serif text-base sm:text-lg text-charcoal">
                              {siteData.noAttempts[noCount - 1].title}
                            </p>
                            <p className="text-xs sm:text-sm text-olive px-2">
                              {siteData.noAttempts[noCount - 1].message}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 min-h-[110px] sm:min-h-[70px]">
                      <button
                        onClick={handleYes}
                        disabled={buttonsDisabled}
                        className="px-8 sm:px-10 py-3.5 bg-butter text-charcoal font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-95 transition-all min-h-[48px] min-w-[130px] z-20 disabled:opacity-60 text-sm sm:text-base"
                      >
                        {siteData.opening.yesButton}
                      </button>

                      <motion.button
                        onPointerEnter={handleNoInteraction}
                        onTouchStart={(e) => {
                          if (noCount < 5) {
                            e.preventDefault();
                            handleNoInteraction();
                          }
                        }}
                        onClick={handleNoClick}
                        onKeyDown={(event) => {
                          if (
                            (event.key === "Enter" || event.key === " ") &&
                            noCount < 5
                          ) {
                            event.preventDefault();
                            handleNoInteraction();
                          }
                        }}
                        aria-label={
                          noCount < 5
                            ? `No, attempt ${noCount + 1} of 5; this button will move`
                            : "No, continue without accepting the flowers"
                        }
                        disabled={buttonsDisabled}
                        animate={{ x: currentPos.x, y: currentPos.y }}
                        transition={{ type: "spring", stiffness: 320, damping: 18, mass: 0.7 }}
                        className="px-7 sm:px-8 py-3.5 bg-warmwhite border-2 border-champagne text-charcoal/80 font-medium rounded-full shadow-sm hover:bg-champagne/30 active:scale-95 transition-colors min-h-[48px] min-w-[100px] z-10 text-sm sm:text-base touch-manipulation"
                        style={{ position: "relative" }}
                      >
                        {siteData.opening.noButton}
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {stage === "yes" && (
                  <motion.div
                    key="yes"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 sm:space-y-5 px-1"
                  >
                    {siteData.yesMessages.map((msg, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 + i * 0.35 }}
                        className="font-serif text-base sm:text-lg md:text-xl text-charcoal"
                      >
                        {msg}
                      </motion.p>
                    ))}
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 1.5 }}
                      onClick={onContinue}
                      className="mt-5 sm:mt-6 px-7 sm:px-8 py-3 bg-butter text-charcoal font-medium rounded-full shadow-md hover:bg-butter/90 active:scale-95 transition-all min-h-[48px] text-sm sm:text-base"
                    >
                      {siteData.continueButton}
                    </motion.button>
                  </motion.div>
                )}

                {stage === "noFinal" && (
                  <motion.div
                    key="noFinal"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 sm:space-y-5 px-1"
                  >
                    <p className="font-serif text-base sm:text-lg md:text-xl text-charcoal">
                      {siteData.noAfterFive.message}
                    </p>
                    <button
                      onClick={onContinue}
                      className="mt-3 sm:mt-4 px-7 sm:px-8 py-3 bg-butter text-charcoal font-medium rounded-full shadow-md hover:bg-butter/90 active:scale-95 transition-all min-h-[48px] text-sm sm:text-base"
                    >
                      {siteData.noAfterFive.continue}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
