"use client";

import { motion } from "framer-motion";

interface GlitchTextProps {
  text: string;
  className?: string;
}

export default function GlitchText({ text, className = "" }: GlitchTextProps) {
  return (
    <div className={`relative inline-block ${className}`}>
      <span className="relative z-10">{text}</span>
      <motion.span
        animate={{
          x: [0, -2, 2, -1, 1, 0],
          y: [0, 1, -1, 2, -2, 0],
          opacity: [0, 0.5, 0.2, 0.5, 0]
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatDelay: Math.random() * 5 + 2
        }}
        className="absolute top-0 left-0 -z-10 text-primary w-full h-full select-none"
      >
        {text}
      </motion.span>
      <motion.span
        animate={{
          x: [0, 2, -2, 1, -1, 0],
          y: [0, -1, 1, -2, 2, 0],
          opacity: [0, 0.5, 0.2, 0.5, 0]
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatDelay: Math.random() * 5 + 2
        }}
        className="absolute top-0 left-0 -z-10 text-accent w-full h-full select-none"
      >
        {text}
      </motion.span>
    </div>
  );
}
