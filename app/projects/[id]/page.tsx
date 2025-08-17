import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Calendar,
  Users,
  Star,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

const projectsData = {
  1: {
    id: 1,
    title: "GoalGuardian",
    description:
      "A comprehensive React Native application designed to help users set, track, and achieve their personal and professional goals through AI-powered insights and smart reminders.",
    longDescription:
      "GoalGuardian revolutionizes personal goal management by combining the power of artificial intelligence with intuitive mobile design. The app uses machine learning algorithms to analyze user behavior patterns and provide personalized recommendations for achieving goals more effectively.",
    tags: ["React Native", "Firebase", "AI", "TypeScript", "Expo"],
    image: "/images/p1.svg",
    demoUrl: "https://goalguardian-demo.vercel.app",
    githubUrl: "https://github.com/username/goalguardian",
    completedDate: "December 2024",
    teamSize: "Solo Project",
    duration: "3 months",
    features: [
      "AI-powered goal recommendations",
      "Smart reminder system",
      "Progress tracking with analytics",
      "Social sharing capabilities",
      "Offline-first architecture",
      "Cross-platform compatibility",
    ],
    challenges: [
      "Implementing real-time synchronization across devices",
      "Optimizing AI model performance for mobile devices",
      "Creating intuitive UX for complex goal hierarchies",
    ],
    techStack: {
      Frontend: ["React Native", "Expo", "TypeScript", "React Navigation"],
      Backend: ["Firebase Functions", "Firestore", "Firebase Auth"],
      "AI/ML": ["OpenAI GPT-3.5", "TensorFlow Lite", "Python"],
      Tools: ["Expo Dev Tools", "Firebase Console", "Figma"],
    },
    screenshots: [
      { src: "/images/p1.svg", alt: "Goal creation interface" },
      { src: "/images/p2.svg", alt: "Progress dashboard" },
      { src: "/images/p3.svg", alt: "AI insights panel" },
    ],
  },
  2: {
    id: 2,
    title: "WebVisuals",
    description:
      "A powerful one-click data visualization platform that transforms raw data into beautiful, interactive charts and provides instant statistical insights.",
    longDescription:
      "WebVisuals democratizes data visualization by making it accessible to users without technical expertise. The platform automatically detects data patterns and suggests the most appropriate visualization types while providing instant statistical analysis.",
    tags: ["Next.js", "Tailwind", "Charts", "D3.js", "TypeScript"],
    image: "/images/p2.svg",
    demoUrl: "https://webvisuals-demo.vercel.app",
    githubUrl: "https://github.com/username/webvisuals",
    completedDate: "November 2024",
    teamSize: "2 developers",
    duration: "4 months",
    features: [
      "Automatic chart type detection",
      "Real-time data processing",
      "Interactive dashboard builder",
      "Export to multiple formats",
      "Collaborative editing",
      "API integration support",
    ],
    challenges: [
      "Handling large datasets efficiently",
      "Creating responsive chart layouts",
      "Implementing real-time collaboration features",
    ],
    techStack: {
      Frontend: ["Next.js 14", "React 18", "Tailwind CSS", "Framer Motion"],
      Visualization: ["D3.js", "Chart.js", "Recharts", "Observable Plot"],
      Backend: ["Vercel Functions", "PostgreSQL", "Prisma"],
      Tools: ["Vercel", "GitHub Actions", "Figma", "Postman"],
    },
    screenshots: [
      { src: "/images/p2.svg", alt: "Data upload interface" },
      { src: "/images/p1.svg", alt: "Chart gallery" },
      { src: "/images/p3.svg", alt: "Dashboard editor" },
    ],
  },
  3: {
    id: 3,
    title: "Automata Lab",
    description:
      "ML-assisted ε-NFA and DFA tooling with Graphviz export for computer science education and research.",
    longDescription:
      "Automata Lab is an educational platform that helps students and researchers visualize and work with finite automata. The tool uses machine learning to assist in automata construction and provides advanced visualization capabilities.",
    tags: ["TensorFlow", "NLP", "Graphviz", "Python", "React"],
    image: "/images/p3.svg",
    demoUrl: "https://automata-lab-demo.vercel.app",
    githubUrl: "https://github.com/username/automata-lab",
    completedDate: "October 2024",
    teamSize: "Solo Project",
    duration: "2 months",
    features: [
      "Interactive automata construction",
      "ML-powered state minimization",
      "Graphviz visualization export",
      "Step-by-step simulation",
      "Educational tutorials",
      "LaTeX formula generation",
    ],
    challenges: [
      "Implementing complex automata algorithms",
      "Creating intuitive drag-and-drop interface",
      "Optimizing graph rendering performance",
    ],
    techStack: {
      Frontend: ["React", "TypeScript", "D3.js", "Material-UI"],
      Backend: ["Python", "FastAPI", "TensorFlow", "NetworkX"],
      ML: ["TensorFlow", "Scikit-learn", "Natural Language Processing"],
      Tools: ["Graphviz", "Docker", "pytest", "Jupyter"],
    },
    screenshots: [
      { src: "/images/p3.svg", alt: "Automata construction interface" },
      { src: "/images/p1.svg", alt: "State diagram visualization" },
      { src: "/images/p2.svg", alt: "Simulation results" },
    ],
  },
  4: {
    id: 4,
    title: "RAG Assistant",
    description:
      "Fast personal assistant using Pinecone and LangChain for intelligent document retrieval and Q&A.",
    longDescription:
      "RAG Assistant leverages Retrieval-Augmented Generation to provide accurate, context-aware responses by combining large language models with a comprehensive knowledge base stored in vector databases.",
    tags: ["RAG", "FastAPI", "Pinecone", "LangChain", "OpenAI"],
    image: "/images/p4.svg",
    demoUrl: "https://rag-assistant-demo.vercel.app",
    githubUrl: "https://github.com/username/rag-assistant",
    completedDate: "September 2024",
    teamSize: "Solo Project",
    duration: "6 weeks",
    features: [
      "Document ingestion and processing",
      "Vector similarity search",
      "Context-aware Q&A responses",
      "Multi-format document support",
      "Real-time chat interface",
      "Source citation tracking",
    ],
    challenges: [
      "Optimizing vector search performance",
      "Handling diverse document formats",
      "Implementing effective chunking strategies",
    ],
    techStack: {
      Backend: ["Python", "FastAPI", "LangChain", "Pydantic"],
      "AI/ML": ["OpenAI GPT-4", "Pinecone", "Sentence Transformers"],
      Frontend: ["Next.js", "React", "Tailwind CSS", "WebSockets"],
      Tools: ["Docker", "Redis", "PostgreSQL", "Streamlit"],
    },
    screenshots: [
      { src: "/images/p4.svg", alt: "Chat interface" },
      { src: "/images/p1.svg", alt: "Document upload" },
      { src: "/images/p2.svg", alt: "Knowledge base management" },
    ],
  },
  5: {
    id: 5,
    title: "City Boundaries",
    description:
      "Interactive map boundaries with Nominatim and Gaode translation for geographic data visualization.",
    longDescription:
      "City Boundaries provides an interactive platform for exploring geographic boundaries with multi-language support. The application combines OpenStreetMap data with translation services to create accessible geographic visualizations.",
    tags: ["Maps", "TypeScript", "API", "React", "Leaflet"],
    image: "/images/p5.svg",
    demoUrl: "https://city-boundaries-demo.vercel.app",
    githubUrl: "https://github.com/username/city-boundaries",
    completedDate: "August 2024",
    teamSize: "2 developers",
    duration: "5 weeks",
    features: [
      "Interactive map visualization",
      "Multi-language boundary names",
      "Real-time search and filtering",
      "Boundary export functionality",
      "Mobile-responsive design",
      "Offline map caching",
    ],
    challenges: [
      "Handling large geospatial datasets",
      "Implementing efficient translation caching",
      "Optimizing map rendering performance",
    ],
    techStack: {
      Frontend: ["React", "TypeScript", "Leaflet", "React Query"],
      APIs: ["Nominatim", "Gaode Maps", "OpenStreetMap"],
      Backend: ["Node.js", "Express", "Redis", "PostgreSQL"],
      Tools: ["GDAL", "PostGIS", "MapBox", "Webpack"],
    },
    screenshots: [
      { src: "/images/p5.svg", alt: "Interactive map view" },
      { src: "/images/p1.svg", alt: "Search and filter interface" },
      { src: "/images/p3.svg", alt: "Boundary details panel" },
    ],
  },
  6: {
    id: 6,
    title: "Flashcard Maker",
    description:
      "Students create notes and test themselves in game mode with spaced repetition algorithms.",
    longDescription:
      "Flashcard Maker combines effective learning techniques with gamification to help students create, organize, and review study materials. The platform uses spaced repetition algorithms to optimize learning retention.",
    tags: ["Firebase", "PWA", "UX", "React", "TypeScript"],
    image: "/images/p6.svg",
    demoUrl: "https://flashcard-maker-demo.vercel.app",
    githubUrl: "https://github.com/username/flashcard-maker",
    completedDate: "July 2024",
    teamSize: "Solo Project",
    duration: "8 weeks",
    features: [
      "Spaced repetition algorithm",
      "Game-mode learning sessions",
      "Collaborative study decks",
      "Progress tracking analytics",
      "Offline PWA functionality",
      "Export to Anki format",
    ],
    challenges: [
      "Implementing effective spaced repetition",
      "Creating engaging gamification elements",
      "Ensuring offline-first functionality",
    ],
    techStack: {
      Frontend: ["React", "TypeScript", "PWA", "Service Workers"],
      Backend: ["Firebase", "Firestore", "Cloud Functions"],
      Analytics: ["Firebase Analytics", "Custom Metrics"],
      Tools: ["Workbox", "Webpack", "Firebase Console", "Lighthouse"],
    },
    screenshots: [
      { src: "/images/p6.svg", alt: "Flashcard creation interface" },
      { src: "/images/p2.svg", alt: "Game mode session" },
      { src: "/images/p4.svg", alt: "Progress analytics" },
    ],
  },
  7: {
    id: 7,
    title: "AI Code Reviewer",
    description:
      "Automated code review system using GPT-4 and static analysis for improved code quality.",
    longDescription:
      "AI Code Reviewer streamlines the code review process by combining artificial intelligence with traditional static analysis tools. The system provides intelligent feedback, identifies potential issues, and suggests improvements.",
    tags: ["OpenAI", "Node.js", "GitHub API", "TypeScript", "AI"],
    image: "/images/p1.svg",
    demoUrl: "https://ai-code-reviewer-demo.vercel.app",
    githubUrl: "https://github.com/username/ai-code-reviewer",
    completedDate: "June 2024",
    teamSize: "3 developers",
    duration: "10 weeks",
    features: [
      "AI-powered code analysis",
      "GitHub integration",
      "Custom rule configuration",
      "Performance metrics tracking",
      "Team collaboration tools",
      "Automated fix suggestions",
    ],
    challenges: [
      "Integrating AI insights with static analysis",
      "Handling large codebases efficiently",
      "Creating meaningful developer feedback",
    ],
    techStack: {
      Backend: ["Node.js", "TypeScript", "Express", "Bull Queue"],
      AI: ["OpenAI GPT-4", "CodeBERT", "AST Parsing"],
      Integrations: ["GitHub API", "GitLab API", "Slack", "Discord"],
      Tools: ["ESLint", "SonarQube", "Docker", "PostgreSQL"],
    },
    screenshots: [
      { src: "/images/p1.svg", alt: "Code review dashboard" },
      { src: "/images/p3.svg", alt: "AI analysis results" },
      { src: "/images/p5.svg", alt: "Team metrics view" },
    ],
  },
  8: {
    id: 8,
    title: "RealTime Analytics",
    description:
      "Live dashboard for tracking user behavior and system metrics with WebSocket connections.",
    longDescription:
      "RealTime Analytics provides instant insights into user behavior and system performance through live dashboards. The platform processes millions of events per minute and presents actionable data visualizations.",
    tags: ["WebSockets", "D3.js", "Redis", "React", "Node.js"],
    image: "/images/p2.svg",
    demoUrl: "https://realtime-analytics-demo.vercel.app",
    githubUrl: "https://github.com/username/realtime-analytics",
    completedDate: "May 2024",
    teamSize: "4 developers",
    duration: "12 weeks",
    features: [
      "Real-time data streaming",
      "Interactive dashboard builder",
      "Custom metric definitions",
      "Alert system configuration",
      "Historical data analysis",
      "Multi-tenant architecture",
    ],
    challenges: [
      "Scaling WebSocket connections",
      "Optimizing real-time data processing",
      "Creating responsive visualizations",
    ],
    techStack: {
      Frontend: ["React", "D3.js", "TypeScript", "WebSockets"],
      Backend: ["Node.js", "Socket.IO", "Redis", "ClickHouse"],
      Infrastructure: ["Docker", "Kubernetes", "NGINX", "Prometheus"],
      Tools: ["Grafana", "ELK Stack", "Apache Kafka", "MongoDB"],
    },
    screenshots: [
      { src: "/images/p2.svg", alt: "Live analytics dashboard" },
      { src: "/images/p4.svg", alt: "Custom metric builder" },
      { src: "/images/p6.svg", alt: "Alert configuration panel" },
    ],
  },
  9: {
    id: 9,
    title: "Smart Form Builder",
    description:
      "Drag-and-drop form builder with conditional logic and validation using modern React patterns.",
    longDescription:
      "Smart Form Builder empowers users to create complex, interactive forms without coding. The platform features advanced conditional logic, custom validation rules, and seamless integration capabilities.",
    tags: ["React", "TypeScript", "Zod", "DnD", "Forms"],
    image: "/images/p3.svg",
    demoUrl: "https://smart-form-builder-demo.vercel.app",
    githubUrl: "https://github.com/username/smart-form-builder",
    completedDate: "April 2024",
    teamSize: "2 developers",
    duration: "6 weeks",
    features: [
      "Drag-and-drop form designer",
      "Conditional logic engine",
      "Custom validation rules",
      "Multi-step form support",
      "Integration webhooks",
      "Form analytics and insights",
    ],
    challenges: [
      "Implementing complex conditional logic",
      "Creating intuitive drag-and-drop UX",
      "Ensuring form accessibility compliance",
    ],
    techStack: {
      Frontend: ["React", "TypeScript", "React Hook Form", "Zod"],
      UI: ["Tailwind CSS", "Headless UI", "React DnD", "Framer Motion"],
      Backend: ["Next.js API", "Prisma", "PostgreSQL", "Vercel"],
      Tools: ["Storybook", "Jest", "Cypress", "Figma"],
    },
    screenshots: [
      { src: "/images/p3.svg", alt: "Form builder interface" },
      { src: "/images/p1.svg", alt: "Conditional logic editor" },
      { src: "/images/p5.svg", alt: "Form preview and testing" },
    ],
  },
};

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { id } = await params;
  const project = projectsData[parseInt(id) as keyof typeof projectsData];

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-dvh">
      <Header />

      <article className="container mx-auto px-6 sm:px-8 pt-28 pb-20 max-w-6xl">
        <div className="mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-neon-cyan hover:text-cyan-300 transition-colors focus-outline mb-6"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                {project.title}
              </h1>

              <p className="text-xl text-white/80 mb-6 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm px-3 py-1 rounded-md bg-white/5 border border-white/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 mb-8">
                <Link
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-cyan-500/20 border border-cyan-400/40 hover:shadow-glow focus-outline"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </Link>

                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md glass holo-border hover:shadow-glow focus-outline"
                >
                  <Github size={16} />
                  Source Code
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              <div className="glass holo-border rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 text-neon-cyan">
                  Project Details
                </h3>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-white/60" />
                    <span className="text-white/60">Completed:</span>
                    <span>{project.completedDate}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-white/60" />
                    <span className="text-white/60">Team:</span>
                    <span>{project.teamSize}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-white/60" />
                    <span className="text-white/60">Duration:</span>
                    <span>{project.duration}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative aspect-video mb-12 rounded-xl overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
                Overview
              </h2>
              <p className="text-white/80 leading-relaxed">
                {project.longDescription}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
                Key Features
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {project.features.map((feature, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 mt-2 flex-shrink-0" />
                    <span className="text-white/80">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
                Technical Challenges
              </h2>
              <div className="space-y-3">
                {project.challenges.map((challenge, index) => (
                  <div key={index} className="glass holo-border rounded-lg p-4">
                    <p className="text-white/80">{challenge}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-neon-cyan mb-4">
                Screenshots
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {project.screenshots.map((screenshot, index) => (
                  <div
                    key={index}
                    className="relative aspect-video rounded-lg overflow-hidden glass holo-border"
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <div className="glass holo-border rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 text-neon-cyan">
                Tech Stack
              </h3>

              <div className="space-y-4">
                {Object.entries(project.techStack).map(
                  ([category, technologies]) => (
                    <div key={category}>
                      <h4 className="text-sm font-medium text-violet-300 mb-2">
                        {category}
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2 py-1 rounded bg-white/5 border border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="glass holo-border rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 text-neon-cyan">
                Links
              </h3>

              <div className="space-y-3">
                <Link
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-neon-cyan transition-colors focus-outline"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </Link>

                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:text-neon-cyan transition-colors focus-outline"
                >
                  <Github size={14} />
                  Source Code
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-neon-cyan hover:text-cyan-300 transition-colors focus-outline"
            >
              <ArrowLeft size={16} />
              Back to all projects
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-cyan-500/20 border border-cyan-400/40 hover:shadow-glow focus-outline text-sm"
            >
              Discuss this project
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
