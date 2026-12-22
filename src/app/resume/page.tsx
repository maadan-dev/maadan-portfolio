import type { Metadata } from 'next';
import { ResumeClient } from './ResumeClient';
import {
  RESUME_IDENTITY,
  RESUME_SUMMARY,
  RESUME_SKILLS,
  RESUME_PROJECTS,
  RESUME_EXPERIENCE,
  RESUME_EDUCATION,
  RESUME_CERTIFICATIONS,
} from '../../data/resume';

export const metadata: Metadata = {
  title: 'Resume · AI & Backend Engineer',
  description: RESUME_SUMMARY,
  alternates: {
    canonical: 'https://www.maadan.dev/resume',
  },
  openGraph: {
    title: 'Yekeen Maadan · AI & Backend Engineer — Resume',
    description: RESUME_SUMMARY,
    type: 'website',
    url: 'https://www.maadan.dev/resume',
    siteName: 'Maadan Dev',
    images: [
      {
        url: '/og/og-image.jpg?v=3',
        width: 1200,
        height: 630,
        alt: 'Resume preview of Yekeen Maadan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yekeen Maadan · AI & Backend Engineer — Resume',
    description: RESUME_SUMMARY,
    images: ['/og/og-image.jpg?v=3'],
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
                "name": RESUME_IDENTITY.name,
                "jobTitle": RESUME_IDENTITY.role,
                "url": "https://www.maadan.dev/resume",
                "email": RESUME_IDENTITY.email,
                "sameAs": [
                  RESUME_IDENTITY.linkedin,
                  RESUME_IDENTITY.github,
                  RESUME_IDENTITY.twitter,
                ],
              },
              {
                "@type": "ItemList",
                "name": "Work Experience",
                "itemListElement": RESUME_EXPERIENCE.map((exp, idx) => ({
                  "@type": "ListItem",
                  "position": idx + 1,
                  "item": {
                    "@type": "Role",
                    "roleName": exp.role,
                    "description": exp.bullets.join(' '),
                  },
                })),
              },
              {
                "@type": "ItemList",
                "name": "Projects",
                "itemListElement": RESUME_PROJECTS.map((project, idx) => ({
                  "@type": "ListItem",
                  "position": idx + 1,
                  "item": {
                    "@type": "CreativeWork",
                    "name": project.title,
                    "description": project.subtitle,
                    "url": project.link || project.github,
                    "author": { "@id": "https://www.maadan.dev/#person" },
                  },
                })),
              },
            ],
          }),
        }}
      />

      {/* Server-rendered content for crawlers — 100% aligned with PDF resume */}
      <div className="sr-only">
        <h1>{RESUME_IDENTITY.name} — {RESUME_IDENTITY.role} Resume</h1>
        <p>{RESUME_IDENTITY.headline}</p>
        <p>{RESUME_SUMMARY}</p>

        <h2>Contact</h2>
        <ul>
          <li>Location: {RESUME_IDENTITY.location}</li>
          <li>Email: {RESUME_IDENTITY.email}</li>
          <li>Website: {RESUME_IDENTITY.website}</li>
          <li>GitHub: {RESUME_IDENTITY.github}</li>
          <li>LinkedIn: {RESUME_IDENTITY.linkedin}</li>
        </ul>

        <h2>Technical Skills</h2>
        {RESUME_SKILLS.map((cat) => (
          <div key={cat.title}>
            <h3>{cat.title}</h3>
            <p>{cat.skills.join(', ')}</p>
          </div>
        ))}

        <h2>Projects</h2>
        {RESUME_PROJECTS.map((project) => (
          <div key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.subtitle}</p>
            <p>Tech: {project.tech.join(', ')}</p>
            <ul>
              {project.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>Experience</h2>
        {RESUME_EXPERIENCE.map((exp) => (
          <div key={exp.role}>
            <h3>
              {exp.role} — {exp.company}
              {exp.location ? ` (${exp.location})` : ''} ({exp.duration})
            </h3>
            <ul>
              {exp.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        ))}

        <h2>Education</h2>
        {RESUME_EDUCATION.map((ed) => (
          <div key={ed.degree}>
            <h3>{ed.degree} — {ed.institution}</h3>
            <p>{ed.duration}</p>
            <p>{ed.description}</p>
          </div>
        ))}

        <h2>Certifications</h2>
        <ul>
          {RESUME_CERTIFICATIONS.map((cert) => (
            <li key={cert.name}>
              {cert.name} — {cert.issuer} ({cert.date})
            </li>
          ))}
        </ul>
      </div>

      <div data-nosnippet>
        <ResumeClient />
      </div>
    </>
  );
}
