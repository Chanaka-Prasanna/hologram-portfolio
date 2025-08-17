import BlogCard from "@/components/BlogCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "Building Scalable AI Applications with RAG Architecture",
    excerpt:
      "Explore how Retrieval-Augmented Generation (RAG) is revolutionizing AI applications by combining the power of large language models with real-time data retrieval for more accurate and contextual responses.",
    date: "Jan 15, 2025",
    readTime: "8 min read",
    tags: ["AI", "RAG", "LangChain", "Vector DB"],
    image: "/images/blog1.svg",
    slug: "scalable-ai-rag-architecture",
  },
  {
    id: 2,
    title: "Modern React Patterns: Server Components and Concurrent Features",
    excerpt:
      "Dive deep into React 18's concurrent features and Next.js 13+ server components. Learn how to build faster, more efficient web applications with the latest React patterns.",
    date: "Jan 10, 2025",
    readTime: "12 min read",
    tags: ["React", "Next.js", "Server Components", "Performance"],
    image: "/images/blog2.svg",
    slug: "modern-react-patterns-server-components",
  },
  {
    id: 3,
    title: "TypeScript Advanced Patterns for Better DX",
    excerpt:
      "Master advanced TypeScript patterns including conditional types, mapped types, and template literal types to create better developer experiences and catch bugs at compile time.",
    date: "Jan 5, 2025",
    readTime: "10 min read",
    tags: ["TypeScript", "Developer Experience", "Type Safety"],
    image: "/images/blog3.svg",
    slug: "typescript-advanced-patterns-dx",
  },
  {
    id: 4,
    title: "The Future of Web Development: WebAssembly and Edge Computing",
    excerpt:
      "Discover how WebAssembly is changing web development and how edge computing is bringing applications closer to users for unprecedented performance improvements.",
    date: "Dec 28, 2024",
    readTime: "6 min read",
    tags: ["WebAssembly", "Edge Computing", "Performance", "Web"],
    image: "/images/blog4.svg",
    slug: "future-web-development-wasm-edge",
  },
  {
    id: 5,
    title: "Building Accessible React Components with ARIA",
    excerpt:
      "Learn how to create truly accessible React components using ARIA attributes, semantic HTML, and modern accessibility patterns for inclusive web experiences.",
    date: "Dec 20, 2024",
    readTime: "9 min read",
    tags: ["Accessibility", "React", "ARIA", "UX"],
    image: "/images/blog1.svg",
    slug: "accessible-react-components-aria",
  },
  {
    id: 6,
    title: "Optimizing Next.js Performance with Advanced Techniques",
    excerpt:
      "Explore advanced Next.js optimization techniques including ISR, edge functions, and image optimization to create lightning-fast web applications.",
    date: "Dec 15, 2024",
    readTime: "11 min read",
    tags: ["Next.js", "Performance", "Optimization", "SSR"],
    image: "/images/blog2.svg",
    slug: "nextjs-performance-optimization",
  },
];

export default function BlogSection() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold">
          Latest Blog Posts
        </h2>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-neon-cyan hover:text-cyan-300 transition-colors focus-outline"
        >
          View all posts
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.slice(0, 6).map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
