import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GitCommit, Tag, Clock } from "lucide-react";

const changes = [
  {
    version: "v4.2.0",
    date: "April 2026",
    title: "The Multi-Cluster Update",
    items: [
      "Added support for 14 new global indexing clusters.",
      "Improved proxy rotation speed by 40%.",
      "New RESTful API v3 with webhook support.",
      "Added multi-language documentation portal."
    ]
  },
  {
    version: "v4.1.5",
    date: "March 2026",
    title: "Security & Stability",
    items: [
      "Upgraded all transmission protocols to AES-256-GCM.",
      "Implemented advanced rate limiting for agency partners.",
      "Fixed a bug where some sitemaps were partially indexed.",
      "Added automated failover for indexing nodes."
    ]
  },
  {
    version: "v4.0.0",
    date: "January 2026",
    title: "FastIndex 4.0 Launch",
    items: [
      "Complete rewrite of the core indexing engine in Rust.",
      "New CLI-style dashboard for developer accounts.",
      "Introduced real-time indexing stream.",
      "Added WhatsApp support widget integration."
    ]
  }
];

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Navbar />
      <main className="pt-32 pb-24 container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter uppercase italic">
              System <span className="text-primary">Changelog</span>
            </h1>
            <p className="text-white/40 font-mono text-xs uppercase tracking-widest">
              // Version_History // Evolution_Registry
            </p>
          </div>

          <div className="space-y-16">
            {changes.map((release) => (
              <div key={release.version} className="relative pl-8 md:pl-12">
                {/* Timeline Line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-white/5">
                  <div className="absolute top-0 left-0 w-px h-12 bg-primary shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                </div>

                {/* Release Content */}
                <div className="relative">
                  <div className="absolute -left-10 md:-left-14 top-0 p-1.5 rounded-full bg-black border border-primary text-primary">
                    <Tag size={12} />
                  </div>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-2xl font-bold italic tracking-tight">{release.title}</h2>
                      <div className="text-xs font-mono text-white/30 uppercase mt-1">Version {release.version}</div>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full w-fit">
                      <Clock size={12} /> {release.date}
                    </div>
                  </div>

                  <ul className="space-y-4">
                    {release.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-white/60 text-sm leading-relaxed">
                        <GitCommit className="mt-1 text-primary/40 shrink-0" size={14} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 p-8 rounded-2xl border border-white/5 bg-white/[0.01] text-center">
            <p className="text-white/40 text-xs font-mono uppercase tracking-[0.2em]">
              End of Log // More updates arriving via satellite soon.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
