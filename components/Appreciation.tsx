"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data/siteData";

export default function Appreciation() {
  let globalIndex = 0;

  return (
    <section className="py-16 sm:py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal mb-3 sm:mb-4 px-1 tracking-tight">
            {siteData.appreciation.heading}
          </h2>
          <p className="text-olive max-w-xl mx-auto text-sm sm:text-base md:text-lg px-2 leading-relaxed">
            {siteData.appreciation.subheading}
          </p>
        </motion.div>

        <div className="space-y-14 sm:space-y-16">
          {siteData.appreciation.groups.map((group, gIdx) => (
            <div key={gIdx}>
              <motion.h3
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="font-serif text-lg sm:text-xl md:text-2xl text-olive mb-5 sm:mb-6 flex items-center justify-center gap-2 sm:gap-3 tracking-wide"
              >
                <span className="hidden sm:block w-8 h-px bg-champagne" />
                {group.title}
                <span className="hidden sm:block w-8 h-px bg-champagne" />
              </motion.h3>

              <div className="grid gap-3.5 sm:gap-4 grid-cols-1 sm:grid-cols-2">
                {group.items.map((item, iIdx) => {
                  globalIndex += 1;
                  const num = globalIndex;

                  return (
                    <motion.div
                      key={iIdx}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ duration: 0.45, delay: iIdx * 0.06 }}
                      className="relative bg-warmwhite border border-champagne/50 rounded-xl p-4 sm:p-5 md:p-6 shadow-sm"
                    >
                      <span className="absolute -top-2.5 -left-1.5 font-serif text-3xl sm:text-4xl text-butter/70 select-none leading-none">
                        {String(num).padStart(2, "0")}
                      </span>
                      <p className="pl-7 sm:pl-8 text-sm sm:text-base text-charcoal/90 leading-[1.65]">
                        {item}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
