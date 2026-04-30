"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Terminal, Cpu } from "lucide-react";

export default function TerminalChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    { role: "bot", text: "CONNECTION_ESTABLISHED. SYSTEM_READY." },
    { role: "bot", text: "How can I help you accelerate your indexing sequence today?" }
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: "user", text: input }]);
    const userMsg = input;
    setInput("");

    // Simple bot response simulation
    setTimeout(() => {
      let botResponse = "QUERY_RECEIVED. PROCESSING...";
      if (userMsg.toLowerCase().includes("pricing")) {
        botResponse = "PRICING_MODEL: Starter ($29), Pro ($99), Agency ($249). Use #pricing for details.";
      } else if (userMsg.toLowerCase().includes("index")) {
        botResponse = "INDEX_ENGINE: Active. 99.2% success rate detected across all nodes.";
      } else if (userMsg.toLowerCase().includes("hello") || userMsg.toLowerCase().includes("hi")) {
        botResponse = "GREETINGS_USER. FastIndex Support Engine v4.0 online.";
      }
      setMessages(prev => [...prev, { role: "bot", text: botResponse }]);
    }, 1000);
  };

  return (
    <>
      {/* Trigger Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 left-6 z-[65] p-4 rounded-full bg-primary text-white shadow-glow transition-opacity ${isOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}
      >
        <MessageSquare size={24} />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 100, opacity: 0, scale: 0.9 }}
            className="fixed bottom-6 left-6 w-80 md:w-96 z-[65] rounded-2xl border border-white/10 bg-black/90 backdrop-blur-xl shadow-2xl overflow-hidden shadow-glow"
          >
            {/* Header */}
            <div className="bg-white/5 px-4 py-3 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono text-primary font-bold">
                <Terminal size={14} />
                <span>SUPPORT_CONSOLE</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/20 hover:text-white transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content */}
            <div
              ref={scrollRef}
              className="h-80 p-4 font-mono text-[11px] overflow-y-auto space-y-4 relative"
            >
              <div className="scanline pointer-events-none" />
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-2 rounded-lg ${msg.role === "user" ? "bg-primary/20 text-primary border border-primary/20" : "bg-white/5 text-white/60 border border-white/5"}`}>
                    <span className="text-[9px] block opacity-50 mb-1">{msg.role === "user" ? "YOU" : "SYS"}</span>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 border-t border-white/5 bg-white/[0.02] flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type command..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-white/10 focus:outline-none focus:border-primary font-mono"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
