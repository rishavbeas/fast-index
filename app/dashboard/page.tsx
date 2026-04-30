"use client";

import { motion } from "framer-motion";
import { Terminal, Shield, Zap, Layout, BarChart, Settings, LogOut } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-mono selection:bg-primary selection:text-white">
      <Navbar />

      <main className="pt-24 pb-24 container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 space-y-2">
            {[
              { icon: <Layout size={18} />, label: "Overview", active: true },
              { icon: <Zap size={18} />, label: "Index Manager" },
              { icon: <BarChart size={18} />, label: "Analytics" },
              { icon: <Shield size={18} />, label: "API Keys" },
              { icon: <Settings size={18} />, label: "Settings" },
            ].map((item) => (
              <button
                key={item.label}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${
                  item.active ? "bg-primary text-white" : "text-white/40 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
            <div className="pt-8 mt-8 border-t border-white/5">
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-red-500/50 hover:bg-red-500/5 hover:text-red-500 transition-all">
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-8 rounded-2xl border border-white/5 bg-white/[0.02]">
              <div>
                <h1 className="text-2xl font-bold uppercase italic tracking-tighter">System_Overview</h1>
                <p className="text-white/40 text-xs mt-1 uppercase tracking-widest">// Welcome_Back: SEO_Expert_01</p>
              </div>
              <div className="flex gap-4">
                <div className="text-right">
                  <div className="text-[10px] text-white/20 uppercase font-bold tracking-widest">Balance</div>
                  <div className="text-xl font-bold text-primary">12,450 Credits</div>
                </div>
                <button className="px-6 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white text-xs font-bold transition-all glow-purple">
                  + Buy Credits
                </button>
              </div>
            </div>

            {/* Grid Stats */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { label: "Successful_Indexes", value: "8,942", change: "+12.4%", color: "text-success" },
                { label: "Average_Latency", value: "1.2s", change: "-0.4s", color: "text-primary" },
                { label: "Active_Clusters", value: "12", change: "Stable", color: "text-accent" },
              ].map((stat) => (
                <div key={stat.label} className="p-6 rounded-xl border border-white/5 bg-white/[0.01]">
                  <div className="text-[10px] text-white/40 uppercase tracking-widest mb-2">{stat.label}</div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className={`text-[10px] font-bold ${stat.color}`}>{stat.change}</div>
                </div>
              ))}
            </div>

            {/* Placeholder Table */}
            <div className="rounded-2xl border border-white/10 bg-black/40 overflow-hidden relative">
              <div className="scanline pointer-events-none" />
              <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/10">
                <span className="text-xs font-bold uppercase tracking-widest text-white/30 font-mono">Recent_Tasks</span>
                <span className="text-[10px] text-white/20 uppercase font-mono">Total_Queue: 42</span>
              </div>
              <div className="p-12 text-center">
                <div className="inline-flex p-4 rounded-full bg-white/5 text-white/20 mb-4 animate-pulse">
                  <Terminal size={32} />
                </div>
                <h3 className="text-lg font-bold mb-2 uppercase tracking-widest italic text-white/40">Analyzing_Cluster_Data...</h3>
                <p className="text-sm text-white/20 max-w-xs mx-auto">Retrieving latest indexing sequences from global nodes. Please stand by.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
