import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, CheckCircle, BarChart3, Clock, Zap } from "lucide-react";
import { notFound } from "next/navigation";

const caseStudies = {
  "retail-giant-indexing": {
    company: "Global Retail Co.",
    title: "How a Retail Giant Scaled to 50k URLs/Day",
    metric: "22% Revenue Increase",
    duration: "30 Day Trial",
    content: `
      <p>Global Retail Co. faced a significant challenge: their new product launches were taking up to two weeks to appear in search results, leading to lost sales during the critical first days of a product release.</p>

      <h3>The Challenge</h3>
      <p>With over 5,000 new SKUs added weekly across multiple regions, their traditional sitemap-based indexing approach was hitting a ceiling. Crawl budgets were being exhausted on old pages, leaving new, high-value products in the dark.</p>

      <h3>The Solution</h3>
      <p>We implemented a high-concurrency indexing bridge using the FastIndex API. By prioritizing new product URLs and utilizing our rotating proxy network, we bypassed the sitemap queue entirely.</p>
    `,
    results: [
      "90% of URLs indexed within 6 hours",
      "45% reduction in crawl budget waste",
      "Significant boost in Day-1 organic traffic"
    ]
  }
};

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies[params.slug as keyof typeof caseStudies];

  if (!study) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white font-mono">
      <Navbar />
      <main className="pt-32 pb-24 container mx-auto px-4 max-w-4xl">
        <Link href="/blog" className="text-primary text-xs mb-8 flex items-center gap-2 hover:underline">
          <ArrowLeft size={14} /> --return-to-insights
        </Link>

        <div className="mb-16">
          <div className="text-xs font-bold text-accent uppercase tracking-[0.3em] mb-4">
            Case Study // {study.company}
          </div>
          <h1 className="text-4xl md:text-7xl font-bold mb-8 tracking-tighter italic leading-none">
            {study.title}
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="text-[10px] text-white/20 uppercase mb-2">Core Metric</div>
              <div className="text-2xl font-bold text-success">{study.metric}</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="text-[10px] text-white/20 uppercase mb-2">Processing Time</div>
              <div className="text-2xl font-bold text-primary">&lt; 6 Hours</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 col-span-2 md:col-span-1">
              <div className="text-[10px] text-white/20 uppercase mb-2">System Load</div>
              <div className="text-2xl font-bold text-accent">STABLE</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-8 text-white/60 leading-relaxed font-sans" dangerouslySetInnerHTML={{ __html: study.content }} />

          <aside className="space-y-8">
            <div className="p-8 rounded-2xl border border-primary/20 bg-primary/5 relative overflow-hidden">
              <div className="scanline pointer-events-none" />
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2 uppercase tracking-tighter italic">
                <BarChart3 size={20} className="text-primary" /> Key Results
              </h3>
              <ul className="space-y-4">
                {study.results.map((result, i) => (
                  <li key={i} className="flex items-start gap-3 text-xs text-white/80">
                    <CheckCircle size={14} className="text-success shrink-0 mt-0.5" />
                    {result}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-2xl border border-white/5 bg-white/[0.01] text-center">
              <h4 className="text-sm font-bold mb-4 italic">Ready for these results?</h4>
              <Link
                href="/#lead-form"
                className="inline-block w-full py-3 rounded-xl bg-primary text-white font-bold text-xs uppercase tracking-widest glow-purple"
              >
                Execute Setup
              </Link>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
