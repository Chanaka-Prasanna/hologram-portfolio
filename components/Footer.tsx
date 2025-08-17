import Image from "next/image";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="container mx-auto px-6 sm:px-8 py-10 grid md:grid-cols-2 gap-6 items-center">
        <div className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Logo" width={24} height={24} />
          <span className="text-sm text-white/70">
            © {new Date().getFullYear()} Chanaka Prasanna
          </span>
        </div>
        <div className="flex items-center justify-start md:justify-end gap-4">
          <Link
            aria-label="Email"
            href="mailto:hello@example.com"
            className="focus-outline"
          >
            <Mail />
          </Link>
          <Link
            aria-label="GitHub"
            href="https://github.com/"
            className="focus-outline"
          >
            <Github />
          </Link>
          <Link
            aria-label="LinkedIn"
            href="https://www.linkedin.com/"
            className="focus-outline"
          >
            <Linkedin />
          </Link>
        </div>
      </div>
    </footer>
  );
}
