"use client";

import { motion } from "framer-motion";

export default function ProjectStats() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 py-6 border-y border-white/5 bg-white/[0.01]">
      {[
        { label: "Uptime", value: "99.99%", color: "text-success" },
        { label: "Avg_Indexing", value: "142m", color: "text-primary" },
        { label: "Cluster_Nodes", value: "1,248", color: "text-accent" },
        { label: "Data_Transmitted", value: "842TB", color: "text-white/60" },
      ].map((stat) => (
        <div key={stat.label} className="flex items-center gap-2">
          <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">{stat.label}:</span>
          <span className={`text-[10px] font-mono font-bold ${stat.color}`}>{stat.value}</span>
        </div>
      ))}
    </div>
  );
}
