import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-white">
      <Navbar />
      <main className="pt-32 pb-24 container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-12 font-mono uppercase tracking-tighter italic">
          Privacy <span className="text-primary">Policy</span>
        </h1>

        <div className="space-y-12 text-white/70 leading-relaxed font-sans">
          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 1. Data Collection</h2>
            <p>
              FastIndex collects minimal information required to provide our indexing services. This includes your name, email address, and the URLs you submit for indexing. We do not crawl your website content or store any sensitive business data beyond the URLs provided.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 2. Data Usage</h2>
            <p>
              Your data is used exclusively to:
            </p>
            <ul className="list-disc ml-6 mt-4 space-y-2">
              <li>Process and queue your URLs for indexing via search engine APIs.</li>
              <li>Send you status updates and technical reports regarding your indexing tasks.</li>
              <li>Improve our proxy rotation and crawl frequency algorithms.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 3. Third-Party Sharing</h2>
            <p>
              We do not sell your personal information. We share your submitted URLs with search engine indexing APIs (such as Google Search Console API) solely for the purpose of requesting a crawl. These third parties are bound by their own privacy policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 4. Security Protocols</h2>
            <p>
              We implement industry-standard encryption (AES-256) to protect your data in transit and at rest. Access to our database is restricted to authorized personnel only and is audited regularly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4 uppercase tracking-widest font-mono">// 5. Contact</h2>
            <p>
              For any privacy-related inquiries, please contact our security team via the WhatsApp support widget or email us at security@fastindex.com.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
