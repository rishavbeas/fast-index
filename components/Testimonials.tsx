"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alex Rivera",
    role: "SEO Director @ GrowthLab",
    content: "FastIndex cut our indexing time from weeks to hours. It's an essential part of our backlink strategy now.",
    avatar: "AR"
  },
  {
    name: "Sarah Chen",
    role: "Founder of NewsPulse",
    content: "The API is incredibly easy to use. We automated our entire sitemap indexing in less than an hour.",
    avatar: "SC"
  },
  {
    name: "Marcus Thorne",
    role: "Technical SEO Expert",
    content: "Finally a tool that actually works as advertised. 99% of our submitted URLs are indexed within 24 hours.",
    avatar: "MT"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white/[0.02] relative overflow-hidden">
      {/* Decorative dots */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 italic">
            Trusted by the <span className="text-primary">Best in SEO</span>
          </h2>
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="text-yellow-500 fill-yellow-500" />
            ))}
          </div>
          <p className="text-xs text-white/20 font-mono uppercase tracking-[0.2em]">
            Excellent 4.9/5 based on 2,400+ technical reviews
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl border border-white/5 bg-black/40 backdrop-blur-sm relative group hover:border-primary/30 transition-all"
            >
              <Quote className="absolute top-6 right-8 text-white/5 group-hover:text-primary/10 transition-colors" size={48} />
              <p className="text-white/70 italic mb-8 relative z-10 leading-relaxed">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center font-bold text-primary">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-white">{t.name}</div>
                  <div className="text-xs text-white/40 font-mono">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
