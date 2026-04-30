"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, MessageSquare, MapPin, Send, Check, Loader2 } from "lucide-react";
import { submitContact } from "@/app/actions";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    try {
      const result = await submitContact(data);
      if (result.success) {
        setSubmitted(true);
      } else {
        setError(result.error || "Submission failed");
      }
    } catch (err) {
      setError("Network error: Transmission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Navbar />
      <main className="pt-32 pb-24 container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 font-mono uppercase tracking-tighter italic">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-white/40 max-w-xl mx-auto font-mono text-xs uppercase tracking-widest">
              // Connection_Established // Awaiting_Input
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info (Same as before) */}
            <div className="space-y-8">
              <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 uppercase tracking-tighter italic">Email Support</h3>
                    <p className="text-white/50 mb-4 text-sm">Our technical team responds to all inquiries within 12 hours.</p>
                    <a href="mailto:support@fastindex.com" className="text-primary font-bold hover:underline">
                      support@fastindex.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-xl bg-accent/10 text-accent group-hover:scale-110 transition-transform">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 uppercase tracking-tighter italic">Live Chat</h3>
                    <p className="text-white/50 mb-4 text-sm">Available 24/7 for priority customers and agency partners.</p>
                    <button className="text-accent font-bold hover:underline">
                      Launch Console Chat
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors group">
                <div className="flex items-start gap-6">
                  <div className="p-4 rounded-xl bg-success/10 text-success group-hover:scale-110 transition-transform">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2 uppercase tracking-tighter italic">Global Cluster</h3>
                    <p className="text-white/50 mb-2 text-sm">Distributed Indexing Nodes:</p>
                    <div className="flex flex-wrap gap-2">
                      {["Silicon Valley", "Dublin", "Singapore", "Tokyo"].map(node => (
                        <span key={node} className="px-2 py-1 rounded bg-white/5 text-[10px] text-white/40 border border-white/5 uppercase">
                          {node}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-2xl border border-white/10 bg-black/60 backdrop-blur-xl p-8 relative overflow-hidden">
              <div className="scanline pointer-events-none" />
              {!submitted ? (
                <>
                  <div className="flex items-center gap-2 mb-8 text-white/20 font-mono text-[10px] uppercase tracking-widest">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Outgoing_Message_Buffer
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] text-primary uppercase font-bold tracking-widest font-mono">Full_Name</label>
                      <input
                        required
                        name="name"
                        type="text"
                        placeholder="Enter your name..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-primary transition-colors font-mono"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] text-primary uppercase font-bold tracking-widest font-mono">Email_Address</label>
                      <input
                        required
                        name="email"
                        type="email"
                        placeholder="Enter your email..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-primary transition-colors font-mono"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] text-primary uppercase font-bold tracking-widest font-mono">Payload_Content</label>
                      <textarea
                        required
                        name="message"
                        rows={4}
                        placeholder="Enter your message here..."
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/10 focus:outline-none focus:border-primary transition-colors font-mono"
                      />
                    </div>

                    {error && (
                      <div className="text-xs text-red-500 font-mono">
                        [ERROR] {error}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold flex items-center justify-center gap-2 transition-all hover:scale-[1.02] glow-purple disabled:opacity-50"
                    >
                      {loading ? (
                        <>TRANSMITTING... <Loader2 className="animate-spin" size={18} /></>
                      ) : (
                        <>TRANSMIT_DATA <Send size={18} /></>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-24 text-center">
                  <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="text-success" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-2 uppercase tracking-tighter italic">Message Sent</h3>
                  <p className="text-white/40 mb-8">Transmission successful. Our team will contact you shortly.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-primary hover:underline font-mono"
                  >
                    --new-transmission
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
