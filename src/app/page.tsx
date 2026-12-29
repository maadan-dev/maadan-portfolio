import type { Metadata } from 'next';
import { ClientHomeWrapper } from '../views/ClientHomeWrapper';
import { HeroSection } from '../components/sections/HeroSection';
import { MetricsBar } from '../components/sections/MetricsBar';
import { CaseStudies } from '../components/sections/CaseStudies';
import { MethodSection } from '../components/sections/MethodSection';
import { EducationSection } from '../components/sections/EducationSection';
import { WritingPreviewSection } from '../components/sections/WritingPreviewSection';
import { ContactSection } from '../components/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Yekeen Maadan | AI & Backend Engineer — Lagos, Nigeria',
  description:
    'AI & Backend Engineer with a B.Sc. in Mathematics, building reliable Python backends, LLM pipelines, and retrieval systems — backed by real commercial shipping.',
  alternates: {
    canonical: 'https://www.maadan.dev/',
  },
  openGraph: {
    title: 'Yekeen Maadan — AI & Backend Engineer',
    description:
      'AI & Backend Engineer with a B.Sc. in Mathematics, building reliable Python backends, LLM pipelines, and retrieval systems — backed by real commercial shipping.',
    type: 'website',
    url: 'https://www.maadan.dev/',
    siteName: 'Maadan Dev',
    images: [
      {
        url: '/og/og-image.jpg?v=3',
        width: 1200,
        height: 630,
        alt: 'Portfolio preview of Yekeen Maadan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yekeen Maadan | AI & Backend Engineer',
    description:
      'AI & Backend Engineer with a B.Sc. in Mathematics, building reliable Python backends, LLM pipelines, and retrieval systems.',
    images: ['/og/og-image.jpg?v=3'],
    site: '@maadan_dev',
    creator: '@maadan_dev',
  },
};

export default function HomeRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": "https://www.maadan.dev/#website",
                "url": "https://www.maadan.dev",
                "name": "Maadan Dev",
                "alternateName": ["Abdulyekeen Maadan", "Yaqeen Maadan", "Maadan", "Yekeen Maadan", "Yekeen"],
                "publisher": {
                  "@id": "https://www.maadan.dev/#person"
                }
              },
              {
                "@type": "Person",
                "@id": "https://www.maadan.dev/#person",
                "name": "Yekeen Maadan",
                "description": "AI & Backend Engineer with a B.Sc. in Mathematics, building reliable Python backends, LLM pipelines, and retrieval systems — backed by real commercial shipping.",
                "jobTitle": "AI & Backend Engineer",
                "url": "https://www.maadan.dev",
                "image": "https://maadan.dev/images/profile.webp?v=2",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Lagos",
                  "addressCountry": "NG"
                },
                "alternateName": ["Maadan Dev", "Maadan", "Yekeen", "Abdulyekeen Maadan", "Yaqeen Maadan"],
                "sameAs": [
                  "https://www.linkedin.com/in/abdulyekeenmaadan",
                  "https://github.com/maadan-dev",
                  "https://x.com/maadan_dev"
                ],
                "alumniOf": {
                  "@type": "CollegeOrUniversity",
                  "name": "Federal University of Agriculture, Abeokuta"
                },
                "knowsAbout": [
                  "Python",
                  "NumPy",
                  "FastAPI",
                  "SQLite",
                  "Pydantic",
                  "Pytest",
                  "Hybrid RAG",
                  "FAISS",
                  "BM25",
                  "Retrieval Evaluation",
                  "Tool-Calling Agents",
                  "Structured LLM Outputs",
                  "Groq API",
                  "Gemini API",
                  "Go",
                  "Shopify Admin GraphQL"
                ]
              }
            ]
          })
        }}
      />
      {/* Server-rendered content for crawlers — matches meta description */}
      <div className="sr-only">
        <h1>Yekeen Maadan — AI &amp; Backend Engineer, Lagos, Nigeria</h1>
        <p>
          AI &amp; Backend Engineer with a B.Sc. in Mathematics, building
          reliable Python backends, LLM pipelines, and retrieval systems —
          backed by real commercial shipping.
        </p>
      </div>
      <div data-nosnippet>
        <ClientHomeWrapper 
          contentSections={
            <>
              <MetricsBar />
              <CaseStudies />
              <MethodSection />
              <EducationSection />
              <WritingPreviewSection />
              <ContactSection />
            </>
          }
        />
      </div>
    </>
  );
}
