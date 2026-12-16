import { NextResponse } from 'next/server';
import {
  RESUME_IDENTITY,
  RESUME_SUMMARY,
  RESUME_SKILLS,
  RESUME_PROJECTS,
  RESUME_EXPERIENCE,
  RESUME_EDUCATION,
  RESUME_CERTIFICATIONS,
} from '../../../data/resume';

export const dynamic = 'force-static';

export async function GET() {
  const resumeData = {
    name: RESUME_IDENTITY.name,
    title: RESUME_IDENTITY.role,
    subtitle: RESUME_IDENTITY.headline,
    location: RESUME_IDENTITY.location,
    summary: RESUME_SUMMARY,
    contact: {
      email: RESUME_IDENTITY.email,
      website: RESUME_IDENTITY.website,
      github: RESUME_IDENTITY.github,
      linkedin: RESUME_IDENTITY.linkedin,
      twitter: RESUME_IDENTITY.twitter,
    },
    stack: RESUME_SKILLS.map(({ title, skills }) => ({ title, skills })),
    projects: RESUME_PROJECTS.map((p) => ({
      title: p.title,
      subtitle: p.subtitle,
      role: p.role,
      tech: p.tech,
      link: p.link,
      github: p.github,
      caseStudy: p.caseStudy,
      highlights: p.bullets,
    })),
    experience: RESUME_EXPERIENCE.map((e) => ({
      role: e.role,
      company: e.company,
      location: e.location,
      duration: e.duration,
      bullets: e.bullets,
    })),
    education: RESUME_EDUCATION.map((ed) => ({
      institution: ed.institution,
      degree: ed.degree,
      duration: ed.duration,
      description: ed.description,
    })),
    certifications: RESUME_CERTIFICATIONS.map(({ name, issuer, date }) => ({
      name,
      issuer,
      date,
    })),
    lastUpdated: RESUME_IDENTITY.lastUpdated,
  };

  return NextResponse.json(resumeData, {
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
