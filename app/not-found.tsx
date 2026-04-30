import Link from "next/link";
import { Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center font-mono p-4">
      <div className="w-full max-w-lg border border-red-500/20 bg-red-500/5 rounded-xl p-8 shadow-2xl">
        <div className="flex items-center gap-3 text-red-500 mb-6">
          <Terminal size={32} />
          <h1 className="text-4xl font-bold">404_NOT_FOUND</h1>
        </div>

        <div className="space-y-4 text-white/60 mb-8">
          <p>&gt; Requesting resource: PATH_NAME</p>
          <p className="text-red-400">&gt; ERROR: Segment not found in indexing registry.</p>
          <p>&gt; SUGGESTION: Return to origin or check connectivity.</p>
        </div>

        <Link
          href="/"
          className="inline-block px-8 py-3 rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold transition-all"
        >
          --return-to-origin
        </Link>
      </div>

      <div className="mt-8 text-white/10 text-xs uppercase tracking-widest">
        FastIndex Indexing Sequence Interrupted
      </div>
    </div>
  );
}
