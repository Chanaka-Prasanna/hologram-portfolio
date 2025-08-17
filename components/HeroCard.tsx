"use client";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useCallback } from "react";

export default function HeroCard() {
  const prefersReduced = useReducedMotion();

  const onPointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0 to 1
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 10; // clamp to a few degrees
    const ry = (px - 0.5) * 10;
    card.style.setProperty("--rx", `${rx}deg`);
    card.style.setProperty("--ry", `${ry}deg`);
  }, []);

  const onPointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const card = e.currentTarget;
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    },
    []
  );

  return (
    <div className="grid place-items-center">
      <motion.div
        className="tilt relative w-full max-w-3xl rounded-2xl glass holo-border scanlines px-6 sm:px-10 py-10 shadow-innerglow"
        onPointerMove={!prefersReduced ? onPointerMove : undefined}
        onPointerLeave={!prefersReduced ? onPointerLeave : undefined}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div
          className="absolute -inset-px rounded-2xl pointer-events-none"
          style={{
            boxShadow:
              "inset 0 0 40px rgba(255,255,255,0.04), 0 0 80px rgba(0,229,255,0.12)",
          }}
        />

        <div className="flex flex-col items-center text-center gap-6">
          <div className="relative">
            <div
              className="absolute inset-0 rounded-full blur-2xl opacity-60 animate-spectrum"
              style={{
                background:
                  "conic-gradient(from 90deg, #00e5ff, #9b5cff, #ff1f6a, #b6ff3b, #00e5ff)",
              }}
              aria-hidden
            />
            <Image
              src="/avatar.svg"
              alt="Avatar"
              width={128}
              height={128}
              className="relative rounded-full ring-2 ring-cyan-300/40"
              priority
            />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight mb-4">
              Chanaka Prasanna
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-4">
              Full Stack Developer & AI Engineer
            </p>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Building the future with intelligent systems, modern web
              technologies, and a passion for creating exceptional user
              experiences.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 w-full max-w-md">
            <div className="text-center">
              <div className="text-2xl font-bold text-neon-cyan">50+</div>
              <div className="text-sm text-white/60">Projects</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-neon-cyan">5+</div>
              <div className="text-sm text-white/60">Years Exp</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-neon-cyan">100K+</div>
              <div className="text-sm text-white/60">Lines of Code</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#projects"
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-400/40 hover:shadow-glow focus-outline transition-all duration-300 hover:scale-105"
            >
              View Projects
            </Link>
            <Link
              href="#contact"
              className="px-6 py-3 rounded-lg bg-white/5 border border-white/20 hover:shadow-glow focus-outline transition-all duration-300 hover:scale-105"
            >
              Get In Touch
            </Link>
            <Link
              href="/cv.pdf"
              className="px-6 py-3 rounded-lg glass holo-border hover:shadow-glow focus-outline transition-all duration-300 hover:scale-105"
            >
              Download CV
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
