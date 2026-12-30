"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/siteData";

export default function Reassurance() {
  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-16 sm:py-20 bg-gradient-to-b from-ivory to-[#F3EDE0]">
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal mb-8 sm:mb-12"
        >
          {siteData.reassurance.heading}
        </motion.h2>

        <div className="space-y-4 sm:space-y-5 mb-8 sm:mb-10">
          {siteData.reassurance.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="text-sm sm:text-base md:text-lg leading-relaxed text-charcoal/85 px-1"
            >
              {p}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 sm:mt-12 p-6 sm:p-8 md:p-10 bg-warmwhite/80 border border-champagne/60 rounded-2xl shadow-sm"
        >
          <p className="text-xs sm:text-sm uppercase tracking-widest text-olive mb-3 sm:mb-4">
            {siteData.reassurance.emphasis[0]}
          </p>
          <p className="font-serif text-lg sm:text-xl md:text-2xl text-charcoal leading-snug mb-4 sm:mb-6">
            {siteData.reassurance.emphasis[1]}
          </p>
          <p className="font-serif text-base sm:text-lg md:text-xl text-olive italic">
            {siteData.reassurance.emphasis[2]}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
