"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteData } from "@/data/siteData";

export default function PhotoGallery() {
  const photos = siteData.gallery.photos;

  return (
    <>
      {/* Section intro – shorter so the photos start sooner */}
      <section className="px-4 pt-20 pb-10 sm:pt-24 sm:pb-12 bg-gradient-to-b from-[#F3EDE0] to-ivory">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal mb-3">
            {siteData.gallery.heading}
          </h2>
          <p className="text-olive text-base md:text-lg">
            {siteData.gallery.subheading}
          </p>
        </motion.div>
      </section>

      {/* Sequential full-page photo moments */}
      {photos.map((photo, idx) => (
        <section
          key={idx}
          className="min-h-[100dvh] w-full flex flex-col items-center justify-center px-4 py-10 relative"
          style={{
            background:
              idx % 2 === 0
                ? "linear-gradient(to bottom, #F7F1E5, #F5F0E6, #F7F1E5)"
                : "linear-gradient(to bottom, #F7F1E5, #F3EDE0, #F7F1E5)",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[340px] sm:max-w-md mx-auto flex flex-col items-center"
          >
            {/* Polaroid frame */}
            <div
              className="bg-[#FFFEFA] p-3 pb-12 sm:p-4 sm:pb-14 w-full rounded-sm relative"
              style={{
                boxShadow:
                  "0 16px 40px -12px rgba(41,40,32,0.2), 0 6px 14px -6px rgba(41,40,32,0.1)",
              }}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#D8C9A5]/25">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 90vw, 400px"
                  className="object-cover object-center"
                  priority={idx < 2}
                />
              </div>

              {/* Caption inside the polaroid bottom area */}
              <div className="absolute bottom-3 left-0 right-0 text-center px-3">
                {photo.isFavorite && (
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#7D8267]/80 mb-1">
                    one of my favourite frames of you
                  </p>
                )}
                <p className="font-handwritten text-[15px] sm:text-lg text-[#292820]/85 leading-snug">
                  {photo.caption}
                </p>
              </div>
            </div>

            {/* Quiet counter */}
            <p className="mt-6 text-xs tracking-widest text-[#7D8267]/55">
              {String(idx + 1).padStart(2, "0")} — {String(photos.length).padStart(2, "0")}
            </p>
          </motion.div>
        </section>
      ))}
    </>
  );
}
