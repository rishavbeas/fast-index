"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Code, BarChart3, Globe, Database } from "lucide-react";

const features = [
  {
    icon: <Zap className="text-primary" size={24} />,
    title: "Instant API Pings",
    description: "Direct connection to search engine indexing APIs for near-instant crawl requests.",
  },
  {
    icon: <Shield className="text-accent" size={24} />,
    title: "Safe Crawling",
    description: "Distributed processing across high-reputation proxies to avoid rate limits and blocks.",
  },
  {
    icon: <Code className="text-success" size={24} />,
    title: "RESTful API Access",
    description: "Simple endpoints to automate your indexing workflow from any programming language.",
  },
  {
    icon: <BarChart3 className="text-primary" size={24} />,
    title: "Live Analytics",
    description: "Track indexing status and success rates in real-time with our advanced dashboard.",
  },
  {
    icon: <Globe className="text-accent" size={24} />,
    title: "Global Infrastructure",
    description: "Strategic server locations worldwide to ensure low-latency requests to global search engines.",
  },
  {
    icon: <Database className="text-success" size={24} />,
    title: "Bulk Processing",
    description: "Handle up to 50,000 URLs per day with our high-concurrency background workers.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-black/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 font-mono uppercase tracking-tighter">
            System <span className="text-primary">Capabilities</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto italic">
            Engineered for SEO experts who require extreme speed and absolute reliability.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-xl border border-white/5 bg-white/[0.01] hover:border-primary/20 transition-all group"
            >
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
