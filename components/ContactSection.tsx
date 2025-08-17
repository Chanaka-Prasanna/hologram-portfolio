"use client";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";

const Schema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  message: z.string().min(10),
  website: z.string().optional(), // honeypot
});

export default function ContactSection() {
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message?: string;
  }>({ type: "idle" });
  const startRef = useRef<number>(0);

  useEffect(() => {
    startRef.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as any;

    // basic time gate for spam
    const took = Date.now() - startRef.current;
    if (took < 3000) {
      setStatus({
        type: "error",
        message: "Please take a moment to complete the form.",
      });
      return;
    }

    const parsed = Schema.safeParse(data);
    if (!parsed.success) {
      setStatus({
        type: "error",
        message: "Please fill all fields correctly.",
      });
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("Network error");
      setStatus({
        type: "success",
        message: "Thanks. I will get back to you soon.",
      });
      e.currentTarget.reset();
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong. Try again later.",
      });
    }
  }

  return (
    <div className="max-w-2xl">
      <h2 className="text-2xl md:text-3xl font-semibold mb-6">Contact</h2>
      <form
        onSubmit={onSubmit}
        className="space-y-4"
        aria-describedby="form-status"
      >
        <div>
          <label htmlFor="name" className="block text-sm mb-1">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 input-ripple"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm mb-1">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 input-ripple"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-sm mb-1">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            minLength={10}
            rows={5}
            className="w-full rounded-lg bg-white/5 border border-white/15 px-3 py-2 input-ripple"
          />
        </div>
        {/* Honeypot */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden
        />

        <button
          className="px-5 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/40 hover:shadow-glow focus-outline"
          type="submit"
        >
          Send
        </button>
        <div
          id="form-status"
          role="status"
          aria-live="polite"
          className="text-sm mt-2"
        >
          {status.type === "success" && (
            <span className="text-emerald-300">{status.message}</span>
          )}
          {status.type === "error" && (
            <span className="text-rose-300">{status.message}</span>
          )}
        </div>
      </form>
    </div>
  );
}
