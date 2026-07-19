"use client";

import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [noteText, setNoteText] = useState("No spam. One email per drop, at most.");
  const containerRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setNoteText("You're on the list — watch for Drop 05.");
    }, 350);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const items = el.querySelectorAll(".news-anim");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-32 px-[clamp(20px,5vw,64px)] border-b border-line-grey bg-paper flex flex-col items-center text-center"
      id="newsletter"
    >
      <p className="news-anim font-mono text-[11px] uppercase tracking-[0.2em] text-mid-grey mb-6" style={{ opacity: 0 }}>
        Stay In Rotation
      </p>

      <TextReveal
        as="h2"
        className="news-anim font-display text-[clamp(44px,7vw,90px)] font-black uppercase leading-[0.88] tracking-[-0.02em] mb-6"
      >
        Join The
        <br />
        Uniform.
      </TextReveal>

      <p className="news-anim text-sm leading-relaxed text-dark-grey max-w-[420px] mb-12" style={{ opacity: 0 }}>
        Early drop access, restock alerts, nothing else. Unsubscribe anytime.
      </p>

      {!isSubmitted && (
        <form
          className="news-anim w-full max-w-[480px] flex border-b border-ink/30 focus-within:border-ink transition-colors duration-300 pb-2"
          id="newsForm"
          onSubmit={handleSubmit}
          style={{ opacity: 0 }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            required
            aria-label="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 bg-transparent py-2 px-1 text-sm outline-none text-ink placeholder-mid-grey/60 border-none cursor-none"
          />
          <button
            type="submit"
            className="px-6 py-2 font-mono text-xs uppercase tracking-widest text-ink flex items-center gap-2 hover:opacity-75 transition-opacity"
            data-cursor="JOIN"
          >
            Join
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </form>
      )}

      {isSubmitted && (
        <div
          className="news-anim text-sm font-semibold text-ink"
          style={{ opacity: 0, animation: "fadeIn 0.5s ease forwards" }}
        >
          {noteText}
        </div>
      )}

      {!isSubmitted && (
        <p className="news-anim font-mono text-[9px] uppercase tracking-widest text-mid-grey/60 mt-4" style={{ opacity: 0 }} id="newsNote">
          {noteText}
        </p>
      )}
    </section>
  );
}
