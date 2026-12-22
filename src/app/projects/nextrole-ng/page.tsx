import type { Metadata } from "next";
import { NextRoleCaseStudyView } from "@/views/NextRoleCaseStudyView";
import { nextRoleCaseStudy } from "@/data/case-studies/nextrole-ng";

const TITLE = "NextRole NG — Engineering Case Study · Yekeen Maadan";
const DESCRIPTION =
  "Engineering case study of NextRole NG: a Go, React/TypeScript, Supabase, and Groq two-stage LLM pipeline for Nigerian CV optimization, with ~87% Go test coverage and GitHub Actions CI.";

export const metadata: Metadata = {
  title: "NextRole NG — Engineering Case Study",
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.maadan.dev/projects/nextrole-ng",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    url: "https://www.maadan.dev/projects/nextrole-ng",
    siteName: "Maadan Dev",
    images: [
      {
        url: "/og/og-image.jpg?v=3",
        width: 1200,
        height: 630,
        alt: "NextRole NG Engineering Case Study — Yekeen Maadan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og/og-image.jpg?v=3"],
    site: "@maadan_dev",
    creator: "@maadan_dev",
  },
};

export default function NextRoleCaseStudyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TechArticle",
            headline: "NextRole NG — Engineering Case Study",
            description: DESCRIPTION,
            url: "https://www.maadan.dev/projects/nextrole-ng",
            author: {
              "@type": "Person",
              name: "Yekeen Maadan",
              url: "https://www.maadan.dev",
            },
            about: {
              "@type": "SoftwareApplication",
              name: nextRoleCaseStudy.title,
              url: nextRoleCaseStudy.liveUrl,
              applicationCategory: "BusinessApplication",
            },
          }),
        }}
      />

      {/* SEO-visible summary for crawlers */}
      <div className="sr-only">
        <h1>NextRole NG — Engineering Case Study</h1>
        <p>{DESCRIPTION}</p>
      </div>

      <div data-nosnippet>
        <NextRoleCaseStudyView />
      </div>
    </>
  );
}
