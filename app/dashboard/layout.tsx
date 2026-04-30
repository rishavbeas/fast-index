import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developer Dashboard | FastIndex",
  description: "Manage your indexing tasks, API keys, and monitor system performance.",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
