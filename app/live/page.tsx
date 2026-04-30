"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Globe, Shield, Search, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface LogEntry {
  id: string;
  url: string;
  status: "INDEXED" | "CRAWLING" | "PENDING" | "SUCCESS";
  timestamp: string;
  method: string;
  region: string;
}

const regions = ["US-EAST", "EU-WEST", "AP-SOUTH", "LATAM", "GLOBAL"];
const methods = ["API_V3", "SITEMAP_PUSH", "DIRECT_PING", "CRAWL_ORDER"];

export default function LiveResults() {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    // Initial logs
    const initialLogs: LogEntry[] = Array.from({ length: 15 }).map((_, i) => ({
      id: Math.random().toString(36).substring(7),
      url: `https://site-${Math.floor(Math.random() * 1000)}.com/${Math.random().toString(36).substring(5)}`,
      status: Math.random() > 0.3 ? "INDEXED" : "CRAWLING",
      timestamp: new Date().toLocaleTimeString(),
      method: methods[Math.floor(Math.random() * methods.length)],
      region: regions[Math.floor(Math.random() * regions.length)],
    }));
    setLogs(initialLogs);

    const interval = setInterval(() => {
      const newLog: LogEntry = {
        id: Math.random().toString(36).substring(7),
        url: `https://site-${Math.floor(Math.random() * 1000)}.com/${Math.random().toString(36).substring(5)}`,
        status: "PENDING",
        timestamp: new Date().toLocaleTimeString(),
        method: methods[Math.floor(Math.random() * methods.length)],
        region: regions[Math.floor(Math.random() * regions.length)],
      };

      setLogs(prev => [newLog, ...prev.slice(0, 24)]);

      // After 2 seconds, change status to CRAWLING
      setTimeout(() => {
        setLogs(currentLogs =>
          currentLogs.map(l => l.id === newLog.id ? { ...l, status: "CRAWLING" } : l)
        );
      }, 1500);

      // After 4 seconds, change status to SUCCESS
      setTimeout(() => {
        setLogs(currentLogs =>
          currentLogs.map(l => l.id === newLog.id ? { ...l, status: "SUCCESS" } : l)
        );
      }, 3500);

    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-mono selection:bg-primary selection:text-white">
      <Navbar />

      <main className="pt-32 pb-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          <div>
            <Link href="/" className="text-primary text-xs mb-4 flex items-center gap-2 hover:underline">
              <ArrowLeft size={14} /> --return-to-dashboard
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase italic">
              Live <span className="text-primary">Index</span> Stream
            </h1>
            <p className="text-white/40 mt-2 max-w-xl">
              Real-time monitoring of URLs being processed across our global indexing cluster.
            </p>
          </div>

          <div className="flex gap-4">
            <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] text-center min-w-[120px]">
              <div className="text-xs text-white/40 uppercase mb-1">Active Nodes</div>
              <div className="text-2xl font-bold">1,248</div>
            </div>
            <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] text-center min-w-[120px]">
              <div className="text-xs text-white/40 uppercase mb-1">24h Volume</div>
              <div className="text-2xl font-bold text-success">2.4M</div>
            </div>
          </div>
        </div>

        {/* Console Window */}
        <div className="rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-4">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">
                Indexing Cluster: CLUSTER-01-DELTA
              </span>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-success animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-success" />
              LIVE_STREAM_ACTIVE
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto relative">
            <div className="scanline pointer-events-none" />
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-white/30 uppercase tracking-widest">
                  <th className="px-6 py-4 font-medium">Timestamp</th>
                  <th className="px-6 py-4 font-medium">Target URL</th>
                  <th className="px-6 py-4 font-medium">Method</th>
                  <th className="px-6 py-4 font-medium">Region</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.02]">
                <AnimatePresence mode="popLayout">
                  {logs.map((log) => (
                    <motion.tr
                      key={log.id}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="group hover:bg-white/[0.01] transition-colors"
                    >
                      <td className="px-6 py-4 text-white/40">{log.timestamp}</td>
                      <td className="px-6 py-4 font-bold text-white group-hover:text-primary transition-colors truncate max-w-[300px]">
                        {log.url}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-0.5 rounded border border-white/10 text-[10px] bg-white/5 text-white/60">
                          {log.method}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-white/40">{log.region}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            log.status === "SUCCESS" ? "bg-success" :
                            log.status === "CRAWLING" ? "bg-yellow-500" :
                            log.status === "PENDING" ? "bg-primary animate-pulse" : "bg-success"
                          }`} />
                          <span className={`${
                            log.status === "SUCCESS" ? "text-success" :
                            log.status === "CRAWLING" ? "text-yellow-500" :
                            log.status === "PENDING" ? "text-primary" : "text-success"
                          } font-bold`}>
                            {log.status === "SUCCESS" ? "COMPLETED" : log.status}
                          </span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
