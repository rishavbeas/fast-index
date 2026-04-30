import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Support | FastIndex",
  description: "Get in touch with our technical SEO support team for any indexing inquiries.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
