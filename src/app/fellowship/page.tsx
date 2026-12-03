import type { Metadata } from "next";
import { FellowshipView } from "@/views/FellowshipView";
import { fellowshipIntro } from "@/data/fellowship";

export const metadata: Metadata = {
  title: "Fellowship",
  description: fellowshipIntro,
  alternates: {
    canonical: "https://www.maadan.dev/fellowship",
  },
  openGraph: {
    title: "Learn2Earn AI Engineering Fellowship — Python Project Series | Yekeen Maadan",
    description: fellowshipIntro,
    url: "https://www.maadan.dev/fellowship",
    siteName: "Maadan Dev",
    images: [
      {
        url: "/og/fellowship.jpg",
        width: 1200,
        height: 630,
        alt: "Learn2Earn AI Engineering Fellowship — Python Project Series",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn2Earn AI Engineering Fellowship — Python Project Series | Yekeen Maadan",
    description: fellowshipIntro,
    images: ["/og/fellowship.jpg"],
    site: "@maadan_dev",
    creator: "@maadan_dev",
  },
};

export default function FellowshipPage() {
  return (
    <>
      {/* SEO-visible server-rendered summary for search crawlers */}
      <div className="sr-only">
        <h1>Learn2Earn AI Engineering Fellowship — Python Project Series</h1>
        <p>{fellowshipIntro}</p>
      </div>

      {/* Main client view with detailed project cards */}
      <div data-nosnippet>
        <FellowshipView />
      </div>
    </>
  );
}
