"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, X } from "lucide-react";

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "true");
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-96 z-[70]"
        >
          <div className="p-6 rounded-2xl bg-black/80 backdrop-blur-2xl border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="scanline pointer-events-none" />
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Shield size={20} />
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-tighter italic">Privacy_Protocol</h3>
                <p className="text-xs text-white/50 leading-relaxed mb-4">
                  We use encrypted cookies to enhance your indexing experience and analyze system traffic.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={accept}
                    className="flex-1 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white text-[10px] font-bold uppercase tracking-widest transition-all"
                  >
                    Accept_All
                  </button>
                  <button
                    onClick={() => setIsVisible(false)}
                    className="flex-1 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 text-[10px] font-bold uppercase tracking-widest transition-all"
                  >
                    Decline
                  </button>
                </div>
              </div>
              <button
                onClick={() => setIsVisible(false)}
                className="text-white/20 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
