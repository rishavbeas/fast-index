"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Copy, Check } from "lucide-react";

const codeSnippets = {
  bash: `curl -X POST https://api.fastindex.com/v1/index \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "urls": ["https://example.com/new-page"],
    "callback_url": "https://your-site.com/webhook"
  }'`,
  python: `import requests

resp = requests.post(
    "https://api.fastindex.com/v1/index",
    json={
        "urls": ["https://example.com/new-page"],
        "priority": "high"
    },
    headers={"Authorization": "Bearer YOUR_API_KEY"}
)
print(resp.json())`,
  nodejs: `const axios = require('axios');

await axios.post('https://api.fastindex.com/v1/index', {
  urls: ['https://example.com/new-page'],
}, {
  headers: { 'Authorization': 'Bearer YOUR_API_KEY' }
});`
};

export default function ApiDocs() {
  const [activeTab, setActiveTab] = useState<keyof typeof codeSnippets>("bash");
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="api-docs" className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="flex-1 max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-mono tracking-tight">
              Built for <span className="text-primary underline decoration-primary/30 underline-offset-8">Developers</span>
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Integrate our indexing engine directly into your build pipeline or CMS.
              Our RESTful API is designed for simplicity and massive scale.
            </p>

            <ul className="space-y-4 mb-10">
              {[
                "Webhooks for real-time status updates",
                "SDKs for Python, Node.js, and Go",
                "99.9% API Uptime SLA",
                "Detailed crawl diagnostic reports"
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/80 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>

            <button className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
              Read Full API Reference <span className="text-xl">→</span>
            </button>
          </div>

          <div className="flex-1 w-full max-w-2xl">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden shadow-2xl">
              {/* Terminal Header */}
              <div className="bg-white/5 px-6 py-4 flex items-center justify-between border-b border-white/10">
                <div className="flex gap-4">
                  {(["bash", "python", "nodejs"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`text-xs font-mono uppercase tracking-widest transition-colors ${
                        activeTab === tab ? "text-primary" : "text-white/40 hover:text-white"
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <button
                  onClick={copyToClipboard}
                  className="text-white/30 hover:text-white transition-colors"
                >
                  {copied ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Terminal Body */}
              <div className="p-8 font-mono text-sm leading-relaxed overflow-x-auto bg-black/60 relative">
                <div className="scanline pointer-events-none" />
                <pre className="text-white/80">
                  <code>{codeSnippets[activeTab]}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
