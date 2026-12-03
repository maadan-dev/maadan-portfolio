import type { Project, Metric, SkillCategory } from '../types';

export const personalInfo = {
  name: "YEKEEN MAADAN",
  role: "Software Developer",
  headline: "I don't build demos. I ship products.",
  subHeadline: "Learn2Earn AI Engineering Fellow (Cohort 2), focused on backend development and LLM applications while taking on select freelance work.",
  about: "I studied Mathematics at FUNAAB, where I learned to break complex problems into structured steps. Since 2023, I've built websites and digital tools for paying clients across e-commerce, travel, nonprofit and executive work. I also served as a Mathematics and Further Mathematics teacher during NYSC. I'm now a Learn2Earn AI Engineering Fellow, focusing on backend development with Python and Go and building LLM-powered applications such as NextRole NG.",
  email: "maadan.dev@gmail.com",
  github: "https://github.com/maadan-dev",
  linkedin: "https://www.linkedin.com/in/abdulyekeenmaadan",
  twitter: "https://x.com/maadan_dev",
  resumePdf: "/resume",
  personality: "Open to select freelance and part-time remote work."
};


export const education = {
  degree: "B.Sc. Mathematics",
  institution: "Federal University of Agriculture, Abeokuta",
  duration: "2019 – 2024",
  description: "A mathematics degree taught me to break problems into structured steps before writing code. That discipline shapes how I approach data modeling, algorithms and debugging."
};

export const fellowship = {
  name: "Learn2Earn AI Engineering Fellowship",
  cohort: "Cohort 2",
  duration: "July 2026 – Present (24 months)",
  location: "Yaba, Lagos",
  status: "Active Fellow",
  description: "Learn2Earn AI Engineering Fellowship — Cohort 2. A 24-month programme focused on AI engineering and practical software development. Began in July 2026.",
  piscineTitle: "Learn2Earn Piscine",
  piscineDuration: "March 2026",
  piscineDescription: "Learn2Earn Piscine — Completed March 2026. Four-week systems programming bootcamp covering Go, algorithms and Unix shell."
};

export const testimonials = [
  {
    quote: "I'm thrilled to share my positive experience working with Yekeen on the website for the Jaytee Fayemi Foundation. The website is visually appealing, well-organized, and perfectly reflects our mission and values. The design and functionality are top-notch, making it easy for our visitors to engage with our content. He was attentive to our needs and delivered a product that exceeds our expectations. For anyone looking for a skilled professional in web design, I highly recommend Yekeen.",
    author: "Janet Fayemi",
    role: "Operations Coordinator & Nonprofit Program Leader"
  }
];

export const projects: Project[] = [
  {
    title: "NextRole NG",
    role: "Developer — AI CV Tool",
    problem: "An AI-powered CV analysis and generation tool for Nigerian job seekers.",
    execution: "Built a two-stage LLM pipeline: extracts facts from uploaded CVs, then generates tailored rewrites for Nigerian job categories. Integrated Gemini API initially, then migrated model inference to Groq, with PDF input and streamed responses.",
    result: "Launched in 2026 and tried by around 30 people. Development is currently paused while I focus on the fellowship.",
    tech: ["Go", "React", "TypeScript", "Tailwind CSS", "Groq API", "Supabase"],
    image: "/nextrole-ng.mp4",
    link: "https://nextroleng.tech",
    github: 'https://github.com/maadan-dev/nextrole-ng',
    caseStudy: "/projects/nextrole-ng",
    featured: true,
    highlights: [
      "Two-stage LLM pipeline: extracts facts from uploaded CVs, then generates tailored rewrites for Nigerian job categories.",
      "Role-specific prompt modules tailored to 10 Nigerian job categories.",
      "ATS-readable PDF output with inline editable fields."
    ]
  },
  {
    title: "Document Automation (Maadan Tools)",
    role: "Developer (Contract)",
    problem: "An in-browser document generator for a Lagos agribusiness, generating print-ready Deeds of Assignment and Farm Management Agreements from structured form inputs.",
    execution: "Built a client-side PDF generator using Next.js and @react-pdf/renderer with dynamic legal clause selection based on payment schedules and plot calculations, plus custom font handling for the naira symbol (₦).",
    result: "Generates print-ready Deeds of Assignment and Farm Management Agreements from structured form inputs in the browser.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/images/davidorlah-generator.webp",
    link: "https://tools.maadan.dev/davidorlah",
    featured: true,
    highlights: [
      "Client-side PDF generation with dynamic legal clauses based on payment schedules and plot calculations.",
      "Configured PDF font handling so the naira symbol (₦) renders correctly."
    ]
  },
  {
    title: "Executive Persona — segunalabi.me",
    role: "Frontend Developer",
    problem: "Portfolio website for the MD of Davidorlah Nigeria Limited.",
    execution: "Built and launched a responsive executive portfolio website using React, JavaScript and Tailwind CSS.",
    result: "Delivered a responsive executive portfolio website optimized for desktop and mobile viewing.",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    image: "/images/segunalabi.webp",
    link: "https://segunalabi.me"
  },
  {
    title: "ATEKER Luxury Safaris",
    role: "UI Developer (Contract)",
    problem: "Responsive website for a luxury safari brand.",
    execution: "Developed the responsive hero section and interactive horizontal scroll cards using React, TypeScript, Tailwind CSS and Framer Motion.",
    result: "Delivered a responsive landing experience built with React, TypeScript, Tailwind CSS and Framer Motion.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/images/ensii.webp",
    link: "https://ensiisafaris.ca/"
  },
  {
    title: "Jaytee Fayemi Foundation",
    role: "Web Developer (Contract)",
    problem: "WordPress website for a nonprofit foundation communicating its mission, values and programs.",
    execution: "Built a responsive WordPress website with clear information architecture and donation calls to action.",
    result: "Delivered the foundation's public-facing WordPress website. Client feedback highlighted its organization and visual clarity.",
    tech: ["WordPress", "CSS"],
    image: "/images/JTFfoundation.webp"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript (ES6+)", "TypeScript"]
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML/CSS", "Framer Motion"]
  },
  {
    title: "Backend and Data",
    skills: ["Go", "FastAPI", "Pydantic", "SQLite", "Supabase", "REST APIs"]
  },
  {
    title: "LLM Development",
    skills: ["Groq API", "Gemini API", "Prompt Design", "LLM Applications"]
  },
  {
    title: "Developer Workflow",
    skills: ["Git/GitHub", "Cursor", "Codex", "Antigravity"]
  }
];

export const resumeSkillCategories: SkillCategory[] = [
  {
    title: "Programming",
    skills: ["Python", "JavaScript (ES6+)", "TypeScript", "HTML/CSS"]
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion"]
  },
  {
    title: "Backend and Data",
    skills: ["Go", "FastAPI", "Pydantic", "SQLite", "Supabase", "REST APIs"]
  },
  {
    title: "AI and LLMs",
    skills: ["Groq API", "Gemini API", "Prompt design", "LLM chat assistant with persistent memory"]
  },
  {
    title: "Developer Workflow",
    skills: ["Git/GitHub", "Cursor", "Codex", "Antigravity"]
  },
  {
    title: "Deployment",
    skills: ["Vercel", "Render"]
  }
];
