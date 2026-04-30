"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Lock, EyeOff, Server } from "lucide-react";

const securityFeatures = [
  {
    icon: <Lock className="text-primary" size={20} />,
    title: "AES-256 Encryption",
    description: "All URL submissions and API keys are encrypted at rest and in transit using military-grade protocols.",
  },
  {
    icon: <EyeOff className="text-accent" size={20} />,
    title: "Privacy First",
    description: "We never store your site structure or content. We only process the URLs for indexing purposes.",
  },
  {
    icon: <ShieldCheck className="text-success" size={20} />,
    title: "Compliance Ready",
    description: "Our infrastructure follows ISO 27001 and SOC2 standards to ensure your data is always protected.",
  },
  {
    icon: <Server className="text-primary" size={20} />,
    title: "Secure Proxies",
    description: "We use high-reputation, dedicated proxy clusters to prevent any IP-based penalties to your domain.",
  },
];

export default function Security() {
  return (
    <section className="py-24 bg-white/[0.01] border-y border-white/5 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto border border-white/10 rounded-3xl p-12 bg-black/40 backdrop-blur-sm shadow-2xl relative overflow-hidden group">
          {/* Animated background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] -translate-y-1/2 translate-x-1/2 rounded-full group-hover:bg-primary/20 transition-colors" />

          <div className="text-center mb-12 relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight uppercase italic">
              Enterprise <span className="text-primary font-black">Security</span>
            </h2>
            <p className="text-white/40 max-w-xl mx-auto font-mono text-sm uppercase tracking-widest">
              // Encrypted_Indexing_Protocol_v4.0
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 relative z-10">
            {securityFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5"
              >
                <div className="mt-1">{feature.icon}</div>
                <div>
                  <h3 className="font-bold text-white mb-1 uppercase tracking-tighter text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-white/50 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-8 text-white/20 text-[10px] font-mono tracking-[0.2em] uppercase grayscale opacity-50">
            <span>SSL_CERTIFIED</span>
            <span>GDPR_COMPLIANT</span>
            <span>SOC2_TYPE_2</span>
            <span>HIPAA_READY</span>
          </div>
        </div>
      </div>
    </section>
  );
}
