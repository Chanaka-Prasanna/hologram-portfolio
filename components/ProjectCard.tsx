"use client";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import { Info } from "lucide-react";

type P = {
  id: number;
  title: string;
  description: string;
  tags: string[];
  image: string;
};
export default function ProjectCard({ project }: { project: P }) {
  const prefersReduced = useReducedMotion();
  const [open, setOpen] = useState(false);

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const rx = (0.5 - y) * 6;
    const ry = (x - 0.5) * 6;
    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
  }, []);

  const reset = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
  }, []);

  return (
    <div className="group">
      <motion.div
        className="tilt relative rounded-xl overflow-hidden glass holo-border hover:shadow-glow transition-shadow"
        onPointerMove={!prefersReduced ? onPointerMove : undefined}
        onPointerLeave={!prefersReduced ? reset : undefined}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 0.35 }}
      >
        <div className="relative aspect-[16/10] scanlines">
          <Image
            src={project.image}
            alt="Project thumbnail"
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover"
          />
          <button
            aria-label="Open quick view"
            onClick={() => setOpen(true)}
            className="absolute top-2 right-2 p-2 rounded-md bg-black/40 border border-white/20 hover:bg-black/60 focus-outline z-20"
          >
            <Info size={18} />
          </button>
          <Link
            href={`/projects/${project.id}`}
            className="absolute inset-0 z-10"
            aria-label={`View ${project.title} details`}
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium mb-1">{project.title}</h3>
          <p className="text-sm text-white/75 mb-3">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/15"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {open && (
        <div
          role="dialog"
          aria-modal
          className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-w-lg w-full rounded-xl glass holo-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 space-y-3">
              <h4 className="text-lg font-semibold">{project.title}</h4>
              <p className="text-sm text-white/80">{project.description}</p>
              <button
                className="mt-2 px-4 py-2 rounded-md bg-cyan-500/20 border border-cyan-400/40 hover:shadow-glow focus-outline"
                onClick={() => setOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
