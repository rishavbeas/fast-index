import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Indexing Stream | FastIndex",
  description: "Monitor real-time URL indexing requests and crawl sequences across our global cluster.",
};

export default function LiveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
