"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "URLs Indexed", value: "84M+" },
  { label: "Success Rate", value: "99.2%" },
  { label: "Avg. Time", value: "12h" },
  { label: "Active Users", value: "15k+" },
];

export default function Stats() {
  return (
    <section className="py-12 border-y border-white/5 bg-black/30 backdrop-blur-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-white/40 uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
