"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "$29",
    features: ["1,000 URLs / month", "24h Indexing Guarantee", "Standard Support", "API Access"],
    accent: "white/5",
  },
  {
    name: "Professional",
    price: "$99",
    features: ["10,000 URLs / month", "Priority Processing", "24/7 Priority Support", "Advanced API Hooks", "White-label Reports"],
    accent: "primary/20",
    popular: true,
  },
  {
    name: "Agency",
    price: "$249",
    features: ["50,000 URLs / month", "Instant Indexing Engine", "Dedicated Account Manager", "Custom API Limits", "Bulk Sitemap Imports"],
    accent: "white/5",
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Transparent Pricing</h2>
          <p className="text-white/50 max-w-xl mx-auto mb-10">Scalable solutions for every SEO strategy. No hidden fees.</p>

          {/* Pricing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <span className={`text-sm ${!isYearly ? "text-white" : "text-white/40"}`}>Monthly</span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-7 rounded-full bg-white/10 p-1 relative transition-colors"
            >
              <motion.div
                animate={{ x: isYearly ? 28 : 0 }}
                className="w-5 h-5 rounded-full bg-primary shadow-glow"
              />
            </button>
            <span className={`text-sm ${isYearly ? "text-white" : "text-white/40"}`}>
              Yearly <span className="text-success text-[10px] font-bold ml-1">SAVE 20%</span>
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => {
            const price = parseInt(plan.price.replace("$", ""));
            const displayPrice = isYearly ? `$${Math.floor(price * 12 * 0.8)}` : plan.price;
            const period = isYearly ? "/year" : "/month";

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 rounded-2xl border ${
                  plan.popular ? "border-primary/50" : "border-white/5"
                } bg-white/[0.02] relative overflow-hidden group hover:border-primary/30 transition-all`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-white">{displayPrice}</span>
                  <span className="text-white/40 text-sm">{period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-white/60">
                      <Check size={16} className="text-success" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#lead-form"
                  className={`w-full py-3 rounded-xl font-bold transition-all text-center block ${
                    plan.popular
                      ? "bg-primary text-white glow-purple hover:scale-105"
                      : "bg-white/5 hover:bg-white/10 text-white"
                  }`}
                >
                  Choose {plan.name}
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
