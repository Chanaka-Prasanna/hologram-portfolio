"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FileDown, Github, Linkedin, Mail } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? "glass holo-border" : ""
      }`}
    >
      <div className="container mx-auto px-6 sm:px-8 py-3 flex items-center justify-between">
        <Link
          href="#hero"
          className="flex items-center gap-2 focus-outline"
          aria-label="Go to top"
        >
          <Image src="/logo.svg" alt="Logo" width={28} height={28} priority />
          <span className="font-semibold tracking-wide">
            Hologram Portfolio
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a className="hover:text-neon-cyan focus-outline" href="#about">
            About
          </a>
          <a className="hover:text-neon-cyan focus-outline" href="#projects">
            Projects
          </a>
          <a className="hover:text-neon-cyan focus-outline" href="#experience">
            Experience
          </a>
          <a className="hover:text-neon-cyan focus-outline" href="#blog">
            Blog
          </a>
          <a className="hover:text-neon-cyan focus-outline" href="#contact">
            Contact
          </a>
          <Link
            href="/cv.pdf"
            className="px-3 py-1 rounded-md border border-cyan-400/40 hover:shadow-glow focus-outline flex items-center gap-2"
            prefetch={false}
          >
            <FileDown size={16} /> Download CV
          </Link>
        </nav>
        <div className="md:hidden">
          <a href="#contact" aria-label="Contact" className="focus-outline">
            <Mail />
          </a>
        </div>
      </div>
    </header>
  );
}
