import type { Metadata } from "next";
import "./globals.css";

// Absolute production URL — deliberately hardcoded rather than reading
// NEXT_PUBLIC_SITE_URL (see src/lib/stripe.ts's getSiteUrl()), which
// defaults to http://localhost:3000 in every non-production env. Social
// crawlers need a real, working absolute URL for the OG/Twitter image
// regardless of what environment this was built in.
const SITE_URL = "https://shenova-one.vercel.app";

const SITE_TITLE = "SHENOVA | Professional Websites for Businesses";
const SITE_DESCRIPTION =
  "Custom professional websites for businesses starting at $199. Simple pricing, custom design, and direct support.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "SHENOVA",
    type: "website",
    // opengraph-image.png in this route segment is auto-detected by
    // Next.js and already produces the correct absolute og:image,
    // og:image:type, og:image:width, and og:image:height tags (see
    // node_modules/next/dist/docs/.../opengraph-image.md) — no images[]
    // override needed here.
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    // Same auto-detection as above, via twitter-image.png.
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
