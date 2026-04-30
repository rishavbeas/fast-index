import { Metadata } from "next";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  return {
    title: `${params.slug.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')} | FastIndex Blog`,
    description: "Expert insights and technical guides for high-speed SEO indexing.",
  };
}

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
