"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

const experiences = [
  {
    id: 1,
    company: "TechFlow Solutions",
    position: "Senior Full Stack Developer",
    period: "2023 - Present",
    description:
      "Leading development of AI-powered SaaS applications using Next.js, TypeScript, and Python. Built scalable RAG systems processing 100k+ daily queries.",
    technologies: ["Next.js", "TypeScript", "Python", "AWS", "RAG"],
    logo: "/experience-icon.svg",
  },
  {
    id: 2,
    company: "DataVision Labs",
    position: "Frontend Architect",
    period: "2022 - 2023",
    description:
      "Architected and implemented modern React applications with advanced state management and real-time data visualization capabilities.",
    technologies: ["React", "Redux", "D3.js", "WebSockets", "Tailwind"],
    logo: "/experience-icon.svg",
  },
  {
    id: 3,
    company: "StartupCo",
    position: "Full Stack Engineer",
    period: "2021 - 2022",
    description:
      "Built MVP from scratch using modern web technologies. Implemented CI/CD pipelines and established development best practices.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Docker", "AWS"],
    logo: "/experience-icon.svg",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    position: "Product Manager at TechFlow",
    content:
      "Working with this developer has been exceptional. They delivered our AI-powered dashboard ahead of schedule with remarkable attention to detail and performance optimization.",
    avatar: "/testimonial-icon.svg",
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    position: "CTO at DataVision Labs",
    content:
      "Their expertise in React architecture and TypeScript helped us scale our application to handle millions of data points with smooth user experience.",
    avatar: "/testimonial-icon.svg",
  },
  {
    id: 3,
    name: "Emily Johnson",
    position: "Founder at StartupCo",
    content:
      "Instrumental in building our MVP and establishing solid development practices. Their full-stack expertise was exactly what our startup needed.",
    avatar: "/testimonial-icon.svg",
  },
];

export default function ExperienceSection() {
  return (
    <div className="space-y-16">
      {/* Experience Timeline */}
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold mb-8">Experience</h2>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="glass holo-border rounded-xl p-6 relative"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full glass holo-border flex items-center justify-center">
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  </div>
                </div>

                <div className="flex-grow">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-lg font-semibold text-neon-cyan">
                      {exp.position}
                    </h3>
                    <span className="text-sm text-white/60">{exp.period}</span>
                  </div>

                  <h4 className="text-white/80 font-medium mb-3">
                    {exp.company}
                  </h4>

                  <p className="text-sm text-white/75 mb-4">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/15"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold mb-8">
          What People Say
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="glass holo-border rounded-xl p-6 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Quote className="absolute top-4 right-4 w-6 h-6 text-neon-cyan opacity-30" />

              <p className="text-sm text-white/80 mb-4 leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full glass holo-border flex items-center justify-center">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-neon-cyan">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-white/60">
                    {testimonial.position}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
