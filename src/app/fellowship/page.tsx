import type { Metadata } from "next";
import { FellowshipView } from "@/views/FellowshipView";
import { fellowshipIntro } from "@/data/fellowship";

export const metadata: Metadata = {
  title: "Independent Python & AI Builds",
  description: fellowshipIntro,
  alternates: {
    canonical: "https://www.maadan.dev/fellowship",
  },
  openGraph: {
    title: "Independent Python & AI Builds — Project Series | Yekeen Maadan",
    description: fellowshipIntro,
    url: "https://www.maadan.dev/fellowship",
    siteName: "Maadan Dev",
    images: [
      {
        url: "/og/fellowship.jpg?v=2",
        width: 1200,
        height: 630,
        alt: "Independent Python & AI Builds — Yekeen Maadan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Independent Python & AI Builds — Project Series | Yekeen Maadan",
    description: fellowshipIntro,
    images: ["/og/fellowship.jpg?v=2"],
    site: "@maadan_dev",
    creator: "@maadan_dev",
  },
};

export default function FellowshipPage() {
  return (
    <>
      {/* SEO-visible server-rendered summary for search crawlers */}
      <div className="sr-only">
        <h1>Independent Python &amp; AI Builds — Project Series</h1>
        <p>{fellowshipIntro}</p>
      </div>

      {/* Main client view with detailed project cards */}
      <div data-nosnippet>
        <FellowshipView />
      </div>
    </>
  );
}
