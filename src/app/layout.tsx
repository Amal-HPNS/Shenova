import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SHENOVA — Your Website. Ready to Go.",
  description:
    "Professional websites starting at $150, delivered in as little as 24 hours. Modern, mobile-friendly design for restaurants, contractors, real estate, startups, and almost any industry.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
