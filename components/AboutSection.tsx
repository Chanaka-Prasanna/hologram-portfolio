import Image from "next/image";

export default function AboutSection() {
  const skills = [
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind",
    "Python",
    "PyTorch",
    "TensorFlow",
    "RAG",
    "FastAPI",
    "Node.js",
    "PostgreSQL",
    "AWS",
  ];
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center">
      <div className="relative">
        <div
          className="absolute -inset-6 rounded-full blur-2xl opacity-60 animate-spectrum"
          style={{
            background:
              "conic-gradient(from 0deg, #00e5ff, #9b5cff, #ff1f6a, #b6ff3b, #00e5ff)",
          }}
          aria-hidden
        />
        <div className="relative grid place-items-center">
          <Image
            src="/avatar.svg"
            width={180}
            height={180}
            alt="Avatar"
            className="rounded-full ring-2 ring-violet-300/40"
          />
          <div
            className="absolute -right-2 -top-2 w-3 h-3 rounded-full bg-neon-cyan animate-float"
            aria-hidden
          />
        </div>
      </div>
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">About Me</h2>
        <div className="space-y-4 text-white/80 mb-6">
          <p>
            I'm a passionate full-stack developer and AI enthusiast with over 5
            years of experience building scalable web applications and
            intelligent systems that solve real-world problems.
          </p>
          <p>
            My expertise spans modern web technologies, machine learning, and
            cloud architecture. I specialize in creating fast, reliable
            interfaces and ML-powered tools with a focus on clarity,
            performance, and delightful user experiences.
          </p>
          <p>
            When I'm not coding, you'll find me exploring the latest in AI
            research, contributing to open-source projects, or sharing knowledge
            through technical writing and mentoring.
          </p>
        </div>

        <h3 className="text-lg font-semibold mb-3 text-neon-cyan">
          Technologies I Work With
        </h3>
        <ul className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <li
              key={s}
              className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/15 hover:bg-white/10 transition-colors"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
