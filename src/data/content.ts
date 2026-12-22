import type { Project, SkillCategory } from '../types';

export const personalInfo = {
  name: "YEKEEN MAADAN",
  role: "AI & Backend Engineer",
  headline: "Mathematics graduate building reliable LLM pipelines, retrieval systems, and production software.",
  subHeadline: "Learn2Earn AI Engineering Fellow (Cohort 2) · Python, LLM Systems, and Backend Engineering.",
  about: "I hold a B.Sc. in Mathematics from FUNAAB, which shapes how I decompose systems before writing code — from implementing linear algebra and scalar autograd in pure NumPy to designing anti-hallucination LLM pipelines and REST APIs. I'm currently a Learn2Earn AI Engineering Fellow (Cohort 2, Ikeja, Lagos) focused on Python backend systems and applied AI. Since 2023, I've also shipped commercial storefronts, automated Shopify GraphQL catalog pipelines, and client-side document tools for paying clients in Nigeria and Canada.",
  email: "maadan.dev@gmail.com",
  github: "https://github.com/maadan-dev",
  linkedin: "https://www.linkedin.com/in/abdulyekeenmaadan",
  twitter: "https://x.com/maadan_dev",
  resumePdf: "/resume",
  personality: "Open to AI & backend engineering roles, remote contracts, and select client work."
};

export const education = {
  degree: "B.Sc. Mathematics",
  institution: "Federal University of Agriculture, Abeokuta (FUNAAB)",
  duration: "2019 – 2024",
  description: "A mathematics degree trained me to break complex systems into provable steps before writing code. That foundation directly informs how I build linear algebra primitives, autograd graphs, retrieval pipelines, and deterministic backend APIs."
};

export const fellowship = {
  name: "Learn2Earn AI Engineering Fellowship",
  cohort: "Cohort 2",
  duration: "July 2026 – Present (24 months)",
  location: "Ikeja, Lagos",
  status: "Active Fellow",
  description: "Learn2Earn AI Engineering Fellowship — Cohort 2 (Ikeja, Lagos). A 24-month programme focused on AI engineering and practical software development. Selected from ~50,000 applicants; began July 2026.",
  piscineTitle: "Learn2Earn Piscine",
  piscineDuration: "March 2026",
  piscineDescription: "Learn2Earn Piscine — Completed March 2026 (100% quest completion, 85% final checkpoint). Four-week peer-only systems programming bootcamp covering Go, algorithms, and Unix shell."
};

export const testimonials = [
  {
    quote: "I'm thrilled to share my positive experience working with Yekeen on the website for the Jaytee Fayemi Foundation. The website is visually appealing, well-organized, and perfectly reflects our mission and values. The design and functionality are top-notch, making it easy for our visitors to engage with our content. He was attentive to our needs and delivered a product that exceeds our expectations. For anyone looking for a skilled professional in web design, I highly recommend Yekeen.",
    author: "Janet Fayemi",
    role: "Operations Coordinator · Jaytee Fayemi Foundation (Nonprofit Web Delivery)"
  }
];

export const projects: Project[] = [
  // ── Tier 1: Core AI & Backend Engineering (Primary) ──
  {
    title: "AI Engineering Lab & Math Playground",
    role: "Core AI, Agents & Math From Scratch",
    problem: "First-principles AI engineering labs (30/30 pytest): pure-NumPy math, zero-framework ReAct agent, and an interactive Math Playground.",
    execution: "Built Lab 01 (NumPy cosine similarity, stable softmax, Log-Sum-Exp, scalar autograd DAG + XOR MLP, 20/20 pytest, interactive playground.html) and Lab 02 (zero-framework pure-Python ReAct tool-calling agent with Pydantic schemas, AST-safe calculator blocking prompt-injection code execution, JSON execution tracing, 10/10 mock-LLM pytest, live Groq openai/gpt-oss-120b CLI run, plus 8 offline HTTP/LLM drills), paired with a 6-lab curriculum, 68-problem DSA gym, and private GitHub Gist auto-sync tracker.",
    result: "30/30 offline pytest across Lab 01 (NumPy cosine, stable softmax, Log-Sum-Exp, scalar autograd XOR MLP + live Math Playground) and Lab 02 (zero-framework Python ReAct tool-calling agent with Pydantic schemas, AST-safe calculator, JSON tracing & live Groq CLI run) — plus a 6-lab curriculum, 68-problem DSA gym, 8 HTTP/LLM drills, and Gist auto-sync tracker.",
    tech: ["Python", "NumPy", "Pydantic", "Pytest", "Tool-Calling Agents", "Groq API"],
    image: "/images/ai-engineering-lab.webp",
    link: "https://maadan-dev.github.io/ai-engineering-lab/playground.html",
    linkLabel: "Math Playground",
    secondaryLink: {
      label: "Curriculum Lab",
      href: "https://maadan-dev.github.io/ai-engineering-lab/",
    },
    github: "https://github.com/maadan-dev/ai-engineering-lab",
    featured: true,
    highlights: [
      "Lab 01 (20/20 pytest): Pure NumPy cosine similarity, stable softmax, Log-Sum-Exp, and scalar autograd DAG + XOR MLP with live in-browser Math Playground.",
      "Lab 02 (10/10 pytest): Zero-framework Python ReAct agent with Pydantic validation, AST-whitelisted safe calculator, structured JSON tracing, 8 HTTP/LLM drills, and live Groq CLI run."
    ]
  },
  {
    title: "Company Policy RAG",
    role: "Applied RAG & Evaluation · FastAPI",
    problem: "Source-grounded company policy Q&A REST API with verifiable citations, two-layer refusal enforcement, and a 15-question evaluation harness.",
    execution: "Built a FastAPI RAG service (POST /ask) with section-based Markdown chunking (48 doc_id#section units), local ONNX BAAI/bge-small-en-v1.5 asymmetric embeddings via FastEmbed, exact NumPy cosine retrieval (top_k = 5 -> 8 recall ablation), strict JSON schema generation (Groq, temperature = 0), and post-generation verbatim quote verification in app/validation.py.",
    result: "Achieved 14/15 (93.3%) fully correct across answerable and refusal benchmarks in results.csv with 0 hallucinated answers, 3/3 exact refusals, and documented cross-document failure analysis.",
    tech: ["Python", "FastAPI", "FastEmbed", "NumPy", "Pydantic", "Groq API"],
    image: "/images/company-policy-rag.webp",
    link: "https://github.com/maadan-dev/company-policy-rag",
    linkLabel: "Source & Eval Report",
    github: "https://github.com/maadan-dev/company-policy-rag",
    featured: true,
    highlights: [
      "Section-based Markdown chunking + local ONNX BAAI/bge-small-en-v1.5 asymmetric embeddings with top_k = 5 -> 8 recall ablation reaching 100% section recall across answerable queries.",
      "Two-layer refusal guardrail + verbatim quote verification (app/validation.py) scoring 14/15 (93.3%) in results.csv with 0 hallucinations and HTTP 500 error transparency."
    ]
  },
  {
    title: "NextRole NG",
    role: "LLM Pipeline & Go Backend",
    problem: "Two-stage anti-hallucination LLM pipeline for CV analysis and optimization in the Nigerian job market.",
    execution: "Built a deterministic two-stage Groq inference pipeline (strict JSON fact extraction -> role-constrained rewrites across 10 Nigerian job modules) on a Go net/http backend with native PDF/DOCX parsing, SSE streaming, 24h SHA-256 Supabase caching, ~87% test coverage, and GitHub Actions CI.",
    result: "Launched in 2026 and tried by ~30 users with ~15s streamed analyses, ~87% Go test coverage, and Linux GitHub Actions CI with -race detection. Active feature work is paused during the fellowship.",
    tech: ["Go", "Groq API", "SSE Streaming", "Supabase", "GitHub Actions", "React"],
    image: "/nextrole-ng.mp4",
    link: "https://nextroleng.tech",
    github: "https://github.com/maadan-dev/nextrole-ng",
    caseStudy: "/projects/nextrole-ng",
    featured: true,
    highlights: [
      "Two-stage LLM architecture (Stage 1 CVFacts extraction -> Stage 2 role-constrained rewrites) eliminating fabricated skills across 10 Nigerian hiring modules.",
      "Native Go PDF/DOCX extraction, SSE streaming, 24h SHA-256 caching, ~87% backend test coverage, and automated -race CI."
    ]
  },
  {
    title: "Invoice REST API",
    role: "Backend Engineer · FastAPI",
    problem: "Production invoice management REST API with relational SQLite integrity and on-demand PDF streaming.",
    execution: "Built with FastAPI, Pydantic schema validation, relational SQLite enforcing PRAGMA foreign_keys = ON and CHECK constraints, and in-memory ReportLab PDF streaming.",
    result: "Deployed FastAPI backend supporting validated invoice creation, relational line-item persistence (PRAGMA foreign_keys = ON), retrieval, and on-demand ReportLab PDF streaming with live OpenAPI docs.",
    tech: ["Python", "FastAPI", "Pydantic", "SQLite", "ReportLab", "REST API"],
    image: "/images/invoice-api.webp",
    link: "https://invoice-api.maadan.dev/docs",
    linkLabel: "Live API Docs",
    github: "https://github.com/maadan-dev/python-project-series/tree/HEAD/05-invoice-api",
    featured: true,
    highlights: [
      "Strict Pydantic validation and relational SQLite schema enforcing PRAGMA foreign_keys = ON and CHECK constraints.",
      "On-demand ReportLab PDF generation streamed directly from in-memory buffers via interactive Swagger docs."
    ]
  },

  // ── Tier 2: Selected Commercial & Client Delivery (Compact Secondary Strip) ──
  {
    title: "TESO Fashion House",
    role: "Shopify & GraphQL Pipeline (Contract)",
    problem: "Storefront redesign and automated SKU catalog pipeline for a live Canadian fashion boutique.",
    execution: "Redesigned the live Shopify Dawn 16.1.1 storefront (custom Liquid editorial sections, PDP vertical thumbnail gallery, Quick View/Quick Add) and built automated Python + Shopify CLI Admin GraphQL pipelines to clean, group, and publish 120+ SKUs.",
    result: "Redesigned live Canadian boutique on Shopify Dawn 16.1.1 (custom Liquid sections, vertical PDP gallery, Quick View/Add) + automated Python/Shopify Admin GraphQL pipelines for 120+ SKUs.",
    tech: ["Python", "Shopify Admin GraphQL", "Shopify Liquid", "Dawn 16.1.1"],
    image: "/images/teso-fashion-house.webp",
    link: "https://tesofashionhouse.com",
    featured: false,
    highlights: [
      "Redesigned live Canadian boutique on Shopify Dawn 16.1.1 with custom Liquid editorial sections, PDP vertical thumbnail gallery, and Quick View/Quick Add.",
      "Automated Python + Shopify CLI Admin GraphQL pipelines to clean, group, and publish 120+ SKUs."
    ]
  },
  {
    title: "Maadan Tools — Legal Document Automation",
    role: "Client Tooling (Contract)",
    problem: "Client-side PDF legal document generator for a Lagos agribusiness (Davidorlah Nigeria Limited).",
    execution: "Built an in-browser PDF generator using Next.js and @react-pdf/renderer with dynamic legal clause logic and custom fontkit configuration solving Naira (₦) glyph and ligature bugs.",
    result: "Client-side PDF legal document generator producing print-ready Deeds of Assignment & Farm Agreements in-browser, solving production Naira (₦) glyph & ligature bugs.",
    tech: ["Next.js", "TypeScript", "@react-pdf/renderer", "Tailwind CSS"],
    image: "/images/davidorlah-generator.webp",
    link: "https://tools.maadan.dev/davidorlah",
    featured: false,
    highlights: [
      "Client-side PDF generation with dynamic legal clauses based on payment schedules and plot calculations.",
      "Solved @react-pdf/renderer fontkit issues causing broken Naira (₦) glyphs and ligature rendering."
    ]
  },
  {
    title: "ATEKER Luxury Safaris",
    role: "Client Web Delivery (Contract)",
    problem: "Responsive marketing website for a Canadian luxury safari brand.",
    execution: "Delivered a responsive landing experience with interactive horizontal scroll cards using React, TypeScript, Tailwind CSS, and Framer Motion.",
    result: "Responsive client web delivery for a Canadian luxury safari brand with interactive editorial sections and smooth motion.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/images/ensii.webp",
    link: "https://ensiisafaris.ca/",
    featured: false,
    highlights: [
      "Responsive hero and interactive horizontal scroll sections delivered for a Canadian hospitality client."
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Core Engineering",
    skills: ["Python", "NumPy", "FastAPI", "SQL / SQLite", "Pydantic", "Pytest", "Git & GitHub Actions"]
  },
  {
    title: "AI & LLM Systems",
    skills: ["Tool-Calling Agents", "Structured Outputs", "Embeddings & Cosine Retrieval", "RAG Architecture", "Prompt Engineering", "LLM Evaluation", "Groq / Gemini APIs"]
  },
  {
    title: "Working Familiarity / Delivery",
    skills: ["Go (net/http & testing)", "JavaScript / TypeScript", "React / Next.js", "Shopify Liquid & Admin GraphQL", "Supabase"]
  }
];

export const resumeSkillCategories: SkillCategory[] = skillCategories;
