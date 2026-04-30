"use client";

import { Check, Minus } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  { name: "Monthly URLs", starter: "1,000", pro: "10,000", agency: "50,000" },
  { name: "Indexing Guarantee", starter: <Check className="text-success mx-auto" />, pro: <Check className="text-success mx-auto" />, agency: <Check className="text-success mx-auto" /> },
  { name: "API Access", starter: <Check className="text-success mx-auto" />, pro: <Check className="text-success mx-auto" />, agency: <Check className="text-success mx-auto" /> },
  { name: "Support Tier", starter: "Standard", pro: "24/7 Priority", agency: "Dedicated Account Manager" },
  { name: "White-label Reports", starter: <Minus className="text-white/10 mx-auto" />, pro: <Check className="text-success mx-auto" />, agency: <Check className="text-success mx-auto" /> },
  { name: "Bulk Import (CSV)", starter: <Minus className="text-white/10 mx-auto" />, pro: <Check className="text-success mx-auto" />, agency: <Check className="text-success mx-auto" /> },
  { name: "Priority Processing", starter: <Minus className="text-white/10 mx-auto" />, pro: <Check className="text-success mx-auto" />, agency: <Check className="text-success mx-auto" /> },
  { name: "Custom API Limits", starter: <Minus className="text-white/10 mx-auto" />, pro: <Minus className="text-white/10 mx-auto" />, agency: <Check className="text-success mx-auto" /> },
];

export default function ComparisonTable() {
  return (
    <section className="py-24 bg-black/20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 uppercase tracking-tighter italic">Detailed <span className="text-primary">Breakdown</span></h2>
          <p className="text-white/40 text-sm font-mono tracking-widest uppercase">// System_Specs_Comparison</p>
        </div>

        <div className="max-w-5xl mx-auto overflow-x-auto">
          <table className="w-full border-collapse border border-white/5 bg-white/[0.01]">
            <thead>
              <tr className="border-b border-white/10 text-xs font-mono text-white/40 uppercase tracking-widest">
                <th className="p-6 text-left border-r border-white/5">Feature_Metric</th>
                <th className="p-6 text-center border-r border-white/5 text-white">Starter</th>
                <th className="p-6 text-center border-r border-white/5 text-primary">Professional</th>
                <th className="p-6 text-center text-accent">Agency</th>
              </tr>
            </thead>
            <tbody className="text-sm font-medium">
              {features.map((feature, i) => (
                <motion.tr
                  key={feature.name}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="p-6 border-r border-white/5 text-white/60 font-mono text-xs italic">{feature.name}</td>
                  <td className="p-6 border-r border-white/5 text-center text-white/80">{feature.starter}</td>
                  <td className="p-6 border-r border-white/5 text-center text-white/80">{feature.pro}</td>
                  <td className="p-6 text-center text-white/80">{feature.agency}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
