"use client";
import { motion } from "framer-motion";
import { Code2, Database, Globe, Smartphone, Cpu, Cloud } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Frontend Development",
    skills: [
      { name: "React/Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 88 },
      { name: "Framer Motion", level: 85 },
    ],
  },
  {
    icon: Database,
    title: "Backend & Databases",
    skills: [
      { name: "Node.js/Express", level: 87 },
      { name: "Python/FastAPI", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "MongoDB", level: 78 },
    ],
  },
  {
    icon: Cpu,
    title: "AI & Machine Learning",
    skills: [
      { name: "LangChain/RAG", level: 88 },
      { name: "TensorFlow", level: 82 },
      { name: "PyTorch", level: 80 },
      { name: "Vector Databases", level: 85 },
    ],
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    skills: [
      { name: "AWS/Vercel", level: 83 },
      { name: "Docker", level: 80 },
      { name: "CI/CD", level: 78 },
      { name: "Monitoring", level: 75 },
    ],
  },
];

export default function SkillsShowcase() {
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-semibold mb-8">
        Skills & Expertise
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {skillCategories.map((category, categoryIndex) => {
          const IconComponent = category.icon;

          return (
            <motion.div
              key={category.title}
              className="glass holo-border rounded-xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg glass holo-border flex items-center justify-center">
                  <IconComponent className="w-5 h-5 text-neon-cyan" />
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-xs text-white/60">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-neon-cyan to-violet-400 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: categoryIndex * 0.1 + skillIndex * 0.1,
                          ease: "easeOut",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
