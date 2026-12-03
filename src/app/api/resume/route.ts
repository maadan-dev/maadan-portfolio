import { NextResponse } from 'next/server';
import { personalInfo, projects, education, fellowship, resumeSkillCategories } from '../../../data/content';

export const dynamic = 'force-static';

export async function GET() {
  const resumeData = {
    name: personalInfo.name,
    title: personalInfo.role,
    subtitle: "Python · Go · React · Next.js · TypeScript · LLM Applications",
    summary:
      "Software developer with a Mathematics background and 2+ years building and shipping client websites and digital tools. Strongest in Python and algorithmic problem solving, with client-facing experience in React, Next.js and TypeScript. Currently a Learn2Earn AI Engineering Fellow (Cohort 2), working on backend and LLM applications with Python, Go, Gemini and Groq.",
    contact: {
      email: personalInfo.email,
      github: personalInfo.github,
      linkedin: personalInfo.linkedin,
      twitter: personalInfo.twitter,
    },
    stack: resumeSkillCategories,
    experience: [
      {
        role: "Freelance Web and E-commerce Developer",
        company: "Self-Employed",
        duration: "2023 – Present",
        tags: ["nextjs", "react", "typescript", "javascript", "tailwind-css", "framer-motion", "wordpress"],
        bullets: [
          "Built and shipped client websites using React and Next.js, including ATEKER Luxury Safaris and the segunalabi.me executive platform.",
          "Delivered Shopify, Etsy and print-on-demand store setups, plus a WordPress website for Jaytee Fayemi Foundation.",
          "Worked on client delivery and SEO across e-commerce, travel, nonprofit and executive projects."
        ]
      },
      {
        role: "Client Service Executive",
        company: "Davidorlah Nigeria Limited",
        duration: "February 2026",
        tags: ["react", "javascript", "tailwind-css"],
        bullets: [
          "Handled IT support and client queries, supported domain registration and executive digital setup, and independently built the CEO's portfolio website."
        ]
      },
      {
        role: "Mathematics and Further Mathematics Teacher (NYSC)",
        company: "Royal Brook High School",
        duration: "January 2025 – December 2025",
        tags: ["mathematics"],
        bullets: [
          "Delivered Mathematics and Further Mathematics lessons and coordinated classroom learning."
        ]
      }
    ],
    projects: projects.map(p => ({
      title: p.title,
      role: p.role,
      tech: p.tech,
      link: p.link,
      github: p.github,
      highlights: p.highlights || [p.execution, p.result]
    })),
    education: [
      {
        institution: "Learn2Earn (Yaba, Lagos)",
        degree: "Learn2Earn AI Engineering Fellowship — Cohort 2",
        duration: "July 2026 – Present",
        description: "24-month programme focused on AI engineering and practical software development. Yaba, Lagos."
      },
      {
        institution: "Learn2Earn",
        degree: "Learn2Earn Piscine",
        duration: "March 2026",
        description: "Four-week systems programming bootcamp covering Go, algorithms and Unix shell."
      },
      {
        institution: education.institution,
        degree: education.degree,
        duration: education.duration,
        description: education.description
      }
    ],
    certifications: [
      { name: "Python Developer Certification", issuer: "freeCodeCamp", date: "August 2026" },
      { name: "Responsive Web Design", issuer: "freeCodeCamp", date: "June 2022" },
      { name: "NYSC Discharge Certificate", issuer: "National Youth Service Corps", date: "2025" }
    ],
    lastUpdated: "December 2026"
  };

  return NextResponse.json(resumeData, {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    }
  });
}
