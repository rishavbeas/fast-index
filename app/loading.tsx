"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center font-mono">
      <div className="w-full max-w-md px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-primary mb-4"
        >
          &gt; SYSTEM_INITIALIZE...
        </motion.div>

        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden mb-4">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="h-full bg-primary"
          />
        </div>

        <div className="space-y-2">
          {[
            "LOADING_CORE_ENGINE",
            "CONNECTING_PROXIES",
            "SYNC_SEARCH_API",
            "BOOT_COMPLETE"
          ].map((text, i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.3 }}
              className="text-[10px] text-white/40"
            >
              [OK] {text}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
