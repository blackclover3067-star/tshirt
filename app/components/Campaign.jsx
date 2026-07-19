"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "./TextReveal";

gsap.registerPlugin(ScrollTrigger);

export default function Campaign() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    const ctx = gsap.context(() => {
      // Parallax effect on scroll
      gsap.fromTo(
        bg,
        { yPercent: -15 },
        {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Entrance animation for content overlay
      const content = contentRef.current;
      if (content) {
        gsap.fromTo(
          content.querySelectorAll(".anim-item"),
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.15,
            ease: "power4.out",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[80vh] min-h-[500px] w-full overflow-hidden bg-ink"
    >
      {/* Parallax Background Image */}
      <div className="absolute inset-0 h-[130%] w-full origin-center">
        <img
          ref={bgRef}
          className="h-full w-full object-cover opacity-60 brightness-[0.7]"
          src="/images/image-06.jpg"
          alt="Campaign — Not Made For Everyone"
        />
      </div>

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/35" />

      {/* Content overlay */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col justify-center items-start px-[clamp(20px,5vw,64px)] text-white z-10"
      >
        <p className="anim-item font-mono text-[11px] uppercase tracking-[0.2em] text-white/50 mb-4" style={{ opacity: 0 }}>
          The Manifesto
        </p>

        <h2 className="anim-item font-display text-[clamp(44px,8vw,100px)] font-black uppercase leading-[0.85] tracking-[-0.03em] mb-10" style={{ opacity: 0 }}>
          Not Made
          <br />
          For Everyone.
        </h2>

        <div className="anim-item" style={{ opacity: 0 }}>
          <a
            href="#story"
            className="group relative inline-flex items-center gap-3 border border-white bg-transparent px-8 py-4 font-mono text-[11px] uppercase tracking-[0.15em] text-white transition-all duration-500 hover:bg-white hover:text-ink"
            data-cursor="EXPLORE"
          >
            <span>Read The Manifesto</span>
            <svg
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
