"use client";

import { motion, type Variants } from "framer-motion";

interface BouquetSVGProps {
  size?: "sm" | "md" | "lg";
  animate?: boolean;
  className?: string;
}

export default function BouquetSVG({
  size = "md",
  animate = true,
  className = "",
}: BouquetSVGProps) {
  const sizes = {
    sm: "w-40 h-48",
    md: "w-56 h-64 md:w-72 md:h-80",
    lg: "w-64 h-72 md:w-80 md:h-96",
  };

  const flowerVariants: Variants = {
    hidden: { scale: 0, opacity: 0, y: 20 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      y: 0,
      transition: {
        delay: animate ? 0.15 * i : 0,
        duration: 0.7,
        ease: [0.34, 1.56, 0.64, 1] as const,
      },
    }),
  };

  // Animate the SVG stroke with dash offset instead of Framer Motion's
  // pathLength variant target. This preserves the draw-in effect while
  // remaining compatible with the installed Framer Motion TypeScript types.
  const stemVariants: Variants = {
    hidden: { strokeDashoffset: 240, opacity: 0 },
    visible: {
      strokeDashoffset: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className={`relative ${sizes[size]} ${className}`}>
      <svg
        viewBox="0 0 200 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        {/* Stems */}
        <motion.path
          d="M100 220 Q95 160 90 120"
          stroke="#7D8267"
          strokeWidth="2.5"
          fill="none"
          strokeDasharray="240"
          variants={stemVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        />
        <motion.path
          d="M100 220 Q105 155 110 115"
          stroke="#7D8267"
          strokeWidth="2.5"
          fill="none"
          strokeDasharray="240"
          variants={stemVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        />
        <motion.path
          d="M100 220 Q85 165 70 130"
          stroke="#6B7058"
          strokeWidth="2"
          fill="none"
          strokeDasharray="240"
          variants={stemVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        />
        <motion.path
          d="M100 220 Q115 160 130 125"
          stroke="#6B7058"
          strokeWidth="2"
          fill="none"
          strokeDasharray="240"
          variants={stemVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        />
        <motion.path
          d="M100 220 Q90 170 80 145"
          stroke="#7D8267"
          strokeWidth="1.8"
          fill="none"
          strokeDasharray="240"
          variants={stemVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        />
        <motion.path
          d="M100 220 Q110 165 120 140"
          stroke="#7D8267"
          strokeWidth="1.8"
          fill="none"
          strokeDasharray="240"
          variants={stemVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        />

        {/* Leaves */}
        <motion.ellipse
          cx="78"
          cy="155"
          rx="12"
          ry="6"
          fill="#7D8267"
          transform="rotate(-40 78 155)"
          custom={0}
          variants={flowerVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        />
        <motion.ellipse
          cx="122"
          cy="150"
          rx="11"
          ry="5.5"
          fill="#6B7058"
          transform="rotate(35 122 150)"
          custom={1}
          variants={flowerVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        />
        <motion.ellipse
          cx="68"
          cy="140"
          rx="10"
          ry="5"
          fill="#8A8F72"
          transform="rotate(-55 68 140)"
          custom={0.5}
          variants={flowerVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        />

        {/* Center flower (largest) */}
        <motion.g
          custom={2}
          variants={flowerVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        >
          {/* Petals */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <ellipse
              key={i}
              cx={100 + Math.cos((angle * Math.PI) / 180) * 14}
              cy={105 + Math.sin((angle * Math.PI) / 180) * 14}
              rx="11"
              ry="7"
              fill="#F4D978"
              transform={`rotate(${angle} ${100 + Math.cos((angle * Math.PI) / 180) * 14} ${105 + Math.sin((angle * Math.PI) / 180) * 14})`}
              opacity={0.95}
            />
          ))}
          <circle cx="100" cy="105" r="8" fill="#E8C45A" />
          <circle cx="100" cy="105" r="4" fill="#D4A84B" />
        </motion.g>

        {/* Left flower */}
        <motion.g
          custom={3}
          variants={flowerVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        >
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={i}
              cx={72 + Math.cos((angle * Math.PI) / 180) * 11}
              cy={125 + Math.sin((angle * Math.PI) / 180) * 11}
              rx="9"
              ry="6"
              fill="#F7E08A"
              transform={`rotate(${angle} ${72 + Math.cos((angle * Math.PI) / 180) * 11} ${125 + Math.sin((angle * Math.PI) / 180) * 11})`}
            />
          ))}
          <circle cx="72" cy="125" r="6" fill="#E8C45A" />
          <circle cx="72" cy="125" r="3" fill="#D4A84B" />
        </motion.g>

        {/* Right flower */}
        <motion.g
          custom={4}
          variants={flowerVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        >
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <ellipse
              key={i}
              cx={128 + Math.cos((angle * Math.PI) / 180) * 11}
              cy={122 + Math.sin((angle * Math.PI) / 180) * 11}
              rx="9"
              ry="6"
              fill="#F4D978"
              transform={`rotate(${angle} ${128 + Math.cos((angle * Math.PI) / 180) * 11} ${122 + Math.sin((angle * Math.PI) / 180) * 11})`}
            />
          ))}
          <circle cx="128" cy="122" r="6" fill="#E8C45A" />
          <circle cx="128" cy="122" r="3" fill="#D4A84B" />
        </motion.g>

        {/* Top small flower */}
        <motion.g
          custom={5}
          variants={flowerVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        >
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse
              key={i}
              cx={100 + Math.cos((angle * Math.PI) / 180) * 9}
              cy={78 + Math.sin((angle * Math.PI) / 180) * 9}
              rx="7"
              ry="5"
              fill="#F9E6A0"
              transform={`rotate(${angle} ${100 + Math.cos((angle * Math.PI) / 180) * 9} ${78 + Math.sin((angle * Math.PI) / 180) * 9})`}
            />
          ))}
          <circle cx="100" cy="78" r="5" fill="#E8C45A" />
        </motion.g>

        {/* Extra small blooms */}
        <motion.g
          custom={6}
          variants={flowerVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        >
          {[0, 90, 180, 270].map((angle, i) => (
            <ellipse
              key={i}
              cx={85 + Math.cos((angle * Math.PI) / 180) * 7}
              cy={95 + Math.sin((angle * Math.PI) / 180) * 7}
              rx="6"
              ry="4"
              fill="#F7E08A"
              transform={`rotate(${angle} ${85 + Math.cos((angle * Math.PI) / 180) * 7} ${95 + Math.sin((angle * Math.PI) / 180) * 7})`}
            />
          ))}
          <circle cx="85" cy="95" r="3.5" fill="#E8C45A" />
        </motion.g>

        <motion.g
          custom={7}
          variants={flowerVariants}
          initial={animate ? "hidden" : "visible"}
          animate="visible"
        >
          {[0, 90, 180, 270].map((angle, i) => (
            <ellipse
              key={i}
              cx={115 + Math.cos((angle * Math.PI) / 180) * 7}
              cy={92 + Math.sin((angle * Math.PI) / 180) * 7}
              rx="6"
              ry="4"
              fill="#F4D978"
              transform={`rotate(${angle} ${115 + Math.cos((angle * Math.PI) / 180) * 7} ${92 + Math.sin((angle * Math.PI) / 180) * 7})`}
            />
          ))}
          <circle cx="115" cy="92" r="3.5" fill="#E8C45A" />
        </motion.g>
      </svg>
    </div>
  );
}
