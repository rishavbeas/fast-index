"use client";

import { ClipboardList, Cpu, CheckCircle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const steps = [
  {
    icon: <ClipboardList className="text-primary" size={32} />,
    title: "Paste Your URLs",
    description: "Upload thousands of URLs via CSV, Sitemap, or direct paste into our secure portal.",
  },
  {
    icon: <Cpu className="text-accent" size={32} />,
    title: "API Processing",
    description: "Our high-speed indexing engine pings search engine APIs using rotating clean proxies.",
  },
  {
    icon: <CheckCircle className="text-success" size={32} />,
    title: "Get Indexed",
    description: "Watch your pages appear on SERPs within hours. Track progress in real-time.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Three Steps to Visibility</h2>
          <p className="text-white/50 max-w-xl mx-auto">Automated indexing designed for speed and reliability. No complex setups required.</p>
        </div>

        {/* Visual Diagram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-20 rounded-2xl border border-white/5 bg-white/[0.01] p-8 hidden lg:block overflow-hidden relative group"
        >
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <Image
            src="/diagram.svg"
            alt="Indexing Workflow Diagram"
            width={800}
            height={400}
            className="mx-auto filter grayscale invert opacity-50 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
          />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors relative group"
            >
              <div className="mb-6">{step.icon}</div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-white/60 leading-relaxed">{step.description}</p>
              <div className="absolute -top-4 -right-4 text-6xl font-black text-white/5 group-hover:text-primary/10 transition-colors">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
