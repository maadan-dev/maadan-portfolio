export interface PostMeta {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  lastUpdated?: string;
  readTime: string;
  category: string;
  ogImage?: string;
  closingQuote?: string;
}

export const posts: PostMeta[] = [
  {
    slug: "where-hybrid-search-lost",
    title: "I Benchmarked Dense, BM25, Hybrid (RRF), and Cross-Encoder Re-Ranking on a CPU Laptop. Here’s Where Hybrid Lost",
    subtitle: "Hybrid search is supposed to be the upgrade. On my test set, it made paraphrased questions worse — dropping semantic MRR@5 from 0.950 to 0.675.",
    date: "December 30, 2026",
    readTime: "4 min read",
    category: "Engineering Deep Dive",
    ogImage: "/og/blog/where-hybrid-search-lost.jpg?v=2",
    closingQuote: "Assumptions tell you what should win. Benchmarks tell you what actually broke."
  },
  {
    slug: "the-bug-wasnt-where-i-was-looking",
    title: "The Bug Wasn't Where I Was Looking",
    subtitle: "Math isn't just the collection of theorems you remember. It's a mental operating system.",
    date: "September 21, 2026",
    readTime: "4 min read",
    category: "Engineering Deep Dive",
    ogImage: "/og/blog/the-bug-wasnt-where-i-was-looking.jpg"
  },
  {
    slug: "client-side-pdf-generator",
    title: "How I Built a Client-Side Legal Document Generator",
    subtitle: "A Lagos agribusiness needed land contracts automated. Here's how I did it entirely in the browser — no backend, no server costs.",
    date: "June 29, 2026",
    readTime: "7 min read",
    category: "Engineering Deep Dive",
    ogImage: "/og/blog/client-side-pdf-generator.jpg"
  },
  {
    slug: "motivation-is-a-bug",
    title: "Motivation Is a Bug. Peer Pressure Is the Fix.",
    subtitle: "Why you don't build serious systems on top of something as unstable as 'feeling like it'.",
    date: "April 27, 2026",
    readTime: "4 min read",
    category: "Philosophy",
    ogImage: "/og/blog/motivation-is-a-bug.jpg"
  },
  {
    slug: "hallucination-architecture",
    title: "How I Stopped My CV Tool From Lying to Users",
    subtitle: "The hallucination problem in AI CV tools isn't a prompt problem. It's an architecture problem.",
    date: "April 20, 2026",
    lastUpdated: "May 19, 2026",
    readTime: "6 min read",
    category: "Engineering Deep Dive",
    ogImage: "/og/blog/hallucination-architecture.jpg"
  }
];
