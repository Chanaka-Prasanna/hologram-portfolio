import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
];

export default function ProjectsSection() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold">
          Featured Projects
        </h2>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-neon-cyan hover:text-cyan-300 transition-colors focus-outline"
        >
          View all projects
          <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.slice(0, 6).map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  );
}
