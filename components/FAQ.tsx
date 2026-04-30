"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "How does the indexing process work?",
    answer: "We use high-speed search engine API pings combined with rotating clean proxies to notify search engines about your new URLs instantly. This forces a crawl sequence within minutes of submission.",
  },
  {
    question: "Is it safe for my website's SEO?",
    answer: "Absolutely. We use legitimate indexing methods that follow search engine guidelines. We don't use 'spammy' techniques or link farms, ensuring your domain authority remains protected.",
  },
  {
    question: "Can I index backlinks and guest posts?",
    answer: "Yes, our tool is optimized for indexing second-tier backlinks, guest posts, and press releases that often struggle to be discovered by Google naturally.",
  },
  {
    question: "What is the typical success rate?",
    answer: "We maintain a 99.2% success rate for high-quality content. For newer domains or lower-quality backlinks, indexing typically occurs within 12-24 hours.",
  },
  {
    question: "Do you offer an API for developers?",
    answer: "Yes, all our plans include full API access. You can integrate our indexing engine directly into your CMS or SEO dashboard using our RESTful endpoints.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Frequently Asked</h2>
            <p className="text-white/50 italic font-mono uppercase tracking-widest text-xs">// Troubleshooting & System Specs</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-white/5 rounded-xl bg-white/[0.02] overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full p-6 flex items-center justify-between text-left hover:bg-white/[0.03] transition-colors"
                >
                  <span className="font-bold text-white/80">{faq.question}</span>
                  {openIndex === i ? <ChevronUp size={20} className="text-primary" /> : <ChevronDown size={20} className="text-white/20" />}
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-sm text-white/50 leading-relaxed border-t border-white/5 pt-4">
                        <span className="text-primary mr-2 italic font-mono">&gt;</span>
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
