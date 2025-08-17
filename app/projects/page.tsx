import Header from "@/components/Header";
import ProjectCard from "@/components/ProjectCard";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "GoalGuardian",
    description:
      "A React Native app for goal tracking with AI prompts and reminders.",
    tags: ["React Native", "Firebase", "AI"],
    image: "/images/p1.svg",
  },
  {
    id: 2,
    title: "WebVisuals",
    description: "One click data visualizer with charts and quick stats.",
    tags: ["Next.js", "Tailwind", "Charts"],
    image: "/images/p2.svg",
  },
  {
    id: 3,
    title: "Automata Lab",
    description: "ML assisted ε-NFA and DFA tooling with Graphviz export.",
    tags: ["TensorFlow", "NLP", "Graphviz"],
    image: "/images/p3.svg",
  },
  {
    id: 4,
    title: "RAG Assistant",
    description: "Fast personal assistant using Pinecone and LangChain.",
    tags: ["RAG", "FastAPI", "Pinecone"],
    image: "/images/p4.svg",
  },
  {
    id: 5,
    title: "City Boundaries",
    description:
      "Interactive map boundaries with Nominatim and Gaode translation.",
    tags: ["Maps", "TypeScript", "API"],
    image: "/images/p5.svg",
  },
  {
    id: 6,
    title: "Flashcard Maker",
    description: "Students create notes and test themselves in game mode.",
    tags: ["Firebase", "PWA", "UX"],
    image: "/images/p6.svg",
  },
  {
    id: 7,
    title: "AI Code Reviewer",
    description:
      "Automated code review system using GPT-4 and static analysis.",
    tags: ["OpenAI", "Node.js", "GitHub API"],
    image: "/images/p1.svg",
  },
  {
    id: 8,
    title: "RealTime Analytics",
    description:
      "Live dashboard for tracking user behavior and system metrics.",
    tags: ["WebSockets", "D3.js", "Redis"],
    image: "/images/p2.svg",
  },
  {
    id: 9,
    title: "Smart Form Builder",
    description:
      "Drag-and-drop form builder with conditional logic and validation.",
    tags: ["React", "TypeScript", "Zod"],
    image: "/images/p3.svg",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-dvh">
      <Header />

      <div className="container mx-auto px-6 sm:px-8 pt-28 pb-20">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-neon-cyan hover:text-cyan-300 transition-colors focus-outline mb-6"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">All Projects</h1>
          <p className="text-white/75 text-lg">
            A collection of applications I've built using modern technologies
            and frameworks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
