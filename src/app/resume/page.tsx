import type { Metadata } from 'next';
import { ResumeClient } from './ResumeClient';
import { personalInfo, projects, resumeSkillCategories, education, fellowship } from '../../data/content';

const RESUME_SUMMARY =
  'Software developer with a Mathematics background and 2+ years building and shipping client websites and digital tools. Strongest in Python and algorithmic problem solving, with client-facing experience in React, Next.js and TypeScript. Currently a Learn2Earn AI Engineering Fellow (Cohort 2), working on backend and LLM applications with Python, Go, Gemini and Groq.';

export const metadata: Metadata = {
  title: 'Resume · Software Developer',
  description: RESUME_SUMMARY,
  alternates: {
    canonical: 'https://www.maadan.dev/resume',
  },
  openGraph: {
    title: 'Yekeen Maadan · Software Developer — Resume',
    description: RESUME_SUMMARY,
    type: 'website',
    url: 'https://www.maadan.dev/resume',
    siteName: 'Maadan Dev',
    images: [
      {
        url: '/og/og-image.jpg?v=2',
        width: 1200,
        height: 630,
        alt: 'Resume preview of Yekeen Maadan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yekeen Maadan · Software Developer — Resume',
    description: RESUME_SUMMARY,
    images: ['/og/og-image.jpg?v=2'],
    site: '@maadan_dev',
    creator: '@maadan_dev',
  },
};

export default function ResumePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": "https://www.maadan.dev/#person",
                "name": "Yekeen Maadan",
                "jobTitle": "Software Developer",
                "url": "https://www.maadan.dev/resume",
                "email": personalInfo.email,
                "sameAs": [
                  personalInfo.linkedin,
                  personalInfo.github,
                  personalInfo.twitter
                ]
              },
              {
                "@type": "ItemList",
                "name": "Work Experience",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "item": {
                      "@type": "Role",
                      "roleName": "Freelance Web and E-commerce Developer",
                      "startDate": "2023",
                      "description": "Built and shipped client websites using React and Next.js, delivered Shopify, Etsy and print-on-demand store setups, built a WordPress website for Jaytee Fayemi Foundation, and worked on SEO."
                    }
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "item": {
                      "@type": "Role",
                      "roleName": "Client Service Executive",
                      "startDate": "2026-02",
                      "description": "Handled IT support and client queries, supported domain registration and executive digital setup, and independently built the CEO's portfolio website."
                    }
                  },
                  {
                    "@type": "ListItem",
                    "position": 3,
                    "item": {
                      "@type": "Role",
                      "roleName": "Mathematics and Further Mathematics Teacher (NYSC)",
                      "startDate": "2025-01",
                      "endDate": "2025-12",
                      "description": "Delivered Mathematics and Further Mathematics lessons and coordinated classroom learning."
                    }
                  }
                ]
              },
              {
                "@type": "ItemList",
                "name": "Projects",
                "itemListElement": projects.map((project, idx) => ({
                  "@type": "ListItem",
                  "position": idx + 1,
                  "item": {
                    "@type": "CreativeWork",
                    "name": project.title,
                    "description": project.problem,
                    "url": project.link,
                    "author": { "@id": "https://www.maadan.dev/#person" }
                  }
                }))
              }
            ]
          })
        }}
      />
      {/* Server-rendered content for crawlers — full resume data */}
      <div className="sr-only">
        <h1>Yekeen Maadan — Software Developer Resume</h1>
        <p>Python · Go · React · Next.js · TypeScript · LLM Applications</p>
        <p>{RESUME_SUMMARY}</p>

        <h2>Contact</h2>
        <ul>
          <li>Email: {personalInfo.email}</li>
          <li>GitHub: {personalInfo.github}</li>
          <li>LinkedIn: {personalInfo.linkedin}</li>
          <li>Twitter: {personalInfo.twitter}</li>
        </ul>

        <h2>Experience</h2>
        <h3>Freelance Web and E-commerce Developer — Self-Employed (2023 – Present)</h3>
        <ul>
          <li>
            Built and shipped client websites using React and Next.js, including
            ATEKER Luxury Safaris and the segunalabi.me executive platform.
          </li>
          <li>
            Delivered Shopify, Etsy and print-on-demand store setups, plus a
            WordPress website for Jaytee Fayemi Foundation.
          </li>
          <li>
            Worked on client delivery and SEO across e-commerce, travel,
            nonprofit and executive projects.
          </li>
        </ul>

        <h3>Client Service Executive — Davidorlah Nigeria Limited (February 2026)</h3>
        <ul>
          <li>
            Handled IT support and client queries, supported domain registration
            and executive digital setup, and independently built the CEO&apos;s
            portfolio website.
          </li>
        </ul>

        <h3>Mathematics and Further Mathematics Teacher (NYSC) — Royal Brook High School (January 2025 – December 2025)</h3>
        <ul>
          <li>
            Delivered Mathematics and Further Mathematics lessons and
            coordinated classroom learning.
          </li>
        </ul>

        <h2>Projects</h2>
        {projects.map((project) => (
          <div key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.role}</p>
            <p>{project.problem}</p>
            <p>Tech: {project.tech.join(', ')}</p>
            {project.highlights && (
              <ul>
                {project.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <h2>Skills</h2>
        {resumeSkillCategories.map((cat) => (
          <div key={cat.title}>
            <h3>{cat.title}</h3>
            <p>{cat.skills.join(', ')}</p>
          </div>
        ))}

        <h2>Education</h2>
        <h3>{fellowship.name} — {fellowship.cohort}</h3>
        <p>July 2026 – Present</p>
        <p>24-month programme focused on AI engineering and practical software development. Yaba, Lagos.</p>

        <h3>{fellowship.piscineTitle}</h3>
        <p>{fellowship.piscineDuration}</p>
        <p>Four-week systems programming bootcamp covering Go, algorithms and Unix shell.</p>

        <h3>{education.degree} — {education.institution}</h3>
        <p>{education.duration}</p>

        <h2>Certifications</h2>
        <ul>
          <li>Python Developer Certification — freeCodeCamp (August 2026)</li>
          <li>Responsive Web Design — freeCodeCamp (June 2022)</li>
          <li>NYSC Discharge Certificate — National Youth Service Corps (2025)</li>
        </ul>
      </div>
      <div data-nosnippet>
        <ResumeClient />
      </div>
    </>
  );
}
