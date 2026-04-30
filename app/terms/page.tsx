import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Navbar />
      <main className="pt-32 pb-24 container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-12 font-mono uppercase tracking-tighter italic">
          Terms of <span className="text-primary">Service</span>
        </h1>

        <div className="space-y-12 text-white/70 leading-relaxed font-sans">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 1. Acceptable Use</h2>
            <p>
              By using FastIndex, you agree to submit only URLs that you own or have explicit permission to index. Use of our service for spamming, black-hat SEO tactics that violate search engine guidelines, or indexing illegal content is strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 2. Service Guarantee</h2>
            <p>
              While we guarantee the submission of your URLs to search engine APIs within the specified timeframe (e.g., 24 hours), the final indexing and ranking of your content are at the sole discretion of the search engines. FastIndex is not responsible for search engine penalties or refusal to index low-quality content.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 3. Credits & Refunds</h2>
            <p>
              Indexing credits are non-transferable. Refunds are only issued in the event of a documented system failure where crawl requests were not successfully transmitted to our API partners.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 4. API Limits</h2>
            <p>
              Users must adhere to the rate limits associated with their chosen plan. Attempts to bypass API restrictions or use automated scripts to scrape our portal may result in account suspension.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 5. Liability</h2>
            <p>
              FastIndex and its parent company shall not be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our indexing services.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
