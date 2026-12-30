"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/siteData";

export default function Introduction() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 py-16 sm:py-20">
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal mb-8 sm:mb-10"
        >
          {siteData.introduction.heading}
        </motion.h2>

        <div className="space-y-5 sm:space-y-6">
          {siteData.introduction.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="text-sm sm:text-base md:text-lg leading-relaxed text-charcoal/85 px-1"
            >
              {p}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
