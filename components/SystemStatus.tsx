"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Globe, ShieldCheck } from "lucide-react";

const mockLogs = [
  { id: 1, action: "CRAWL_REQUEST", url: "https://blog.tech/new-post", status: "PENDING" },
  { id: 2, action: "API_PING", url: "https://shop.io/products/12", status: "SUCCESS" },
  { id: 3, action: "PROXY_ROTATION", url: "SYS_LOG", status: "OK" },
  { id: 4, action: "INDEX_SEQUENCE", url: "https://news.com/today", status: "ACTIVE" },
  { id: 5, action: "CRAWL_COMPLETE", url: "https://blog.tech/old-post", status: "INDEXED" },
];

export default function SystemStatus() {
  const [logs, setLogs] = useState(mockLogs);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogs((prev) => {
        const newLog = {
          id: Date.now(),
          action: mockLogs[Math.floor(Math.random() * mockLogs.length)].action,
          url: `https://site-${Math.floor(Math.random() * 1000)}.com/${Math.random().toString(36).substring(7)}`,
          status: ["SUCCESS", "OK", "ACTIVE", "INDEXED", "PONG"][Math.floor(Math.random() * 5)]
        };
        return [newLog, ...prev.slice(0, 4)];
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-12 bg-black border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Status Metrics */}
          <div className="flex gap-12">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <div>
                <div className="text-xs text-white/40 font-mono uppercase tracking-widest">Core Engine</div>
                <div className="text-sm font-bold text-white uppercase">Operational</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Activity className="text-primary" size={18} />
              <div>
                <div className="text-xs text-white/40 font-mono uppercase tracking-widest">Latency</div>
                <div className="text-sm font-bold text-white uppercase">142ms</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-accent" size={18} />
              <div>
                <div className="text-xs text-white/40 font-mono uppercase tracking-widest">Proxy Health</div>
                <div className="text-sm font-bold text-white uppercase">99.9%</div>
              </div>
            </div>
          </div>

          {/* Live Mini Log */}
          <div className="w-full md:w-96 bg-white/[0.02] border border-white/10 rounded-lg p-4 font-mono text-[10px] overflow-hidden relative">
            <div className="scanline pointer-events-none" />
            <div className="flex items-center justify-between mb-2 text-white/20 uppercase tracking-tighter">
              <span>Live Deployment Logs</span>
              <span className="flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
              </span>
            </div>
            <div className="space-y-1">
              <AnimatePresence mode="popLayout">
                {logs.map((log) => (
                  <motion.div
                    key={log.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex justify-between items-center"
                  >
                    <span className="text-primary">[{log.action}]</span>
                    <span className="text-white/40 truncate flex-1 mx-2">{log.url}</span>
                    <span className="text-success">{log.status}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
