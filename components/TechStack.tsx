"use client";

import { motion } from "framer-motion";

const technologies = [
  { name: "Next.js 15", category: "Framework" },
  { name: "Tailwind 4", category: "Styling" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Framer Motion", category: "Animation" },
  { name: "TypeScript", category: "Language" },
  { name: "Lucide", category: "Icons" },
];

export default function TechStack() {
  return (
    <section className="py-12 border-t border-white/5 bg-black/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-8 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center gap-1"
            >
              <div className="text-[10px] font-mono uppercase tracking-[0.2em]">{tech.category}</div>
              <div className="text-sm font-bold uppercase italic tracking-tighter">{tech.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
