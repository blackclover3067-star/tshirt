"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ImageReveal from "./ImageReveal";
import TextReveal from "./TextReveal";
import SectionReveal from "./SectionReveal";

gsap.registerPlugin(ScrollTrigger);

export default function BrandStory() {
  const containerRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    const features = featuresRef.current;
    if (!features) return;

    const cols = features.querySelectorAll(".feature-col");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cols,
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: features,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }, features);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.14;
    const y = (e.clientY - r.top - r.height / 2) * 0.28;
    gsap.to(btn, { x, y, duration: 0.3, ease: "power2.out" });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.4, ease: "power2.out" });
  };

  return (
    <section ref={containerRef} className="bg-paper border-b border-line-grey" id="story">
      {/* Main split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Left Column - Large visual */}
        <div className="relative overflow-hidden aspect-square lg:aspect-auto">
          <ImageReveal
            src="/images/philosophy-hoodie.jpg"
            alt="OVERSTATE philosophy hoodie back fit"
            className="w-full h-full min-h-[400px] lg:h-full object-cover"
          />
        </div>

        {/* Right Column - Story Copy */}
        <div className="flex flex-col justify-center bg-white p-[clamp(24px,8vw,80px)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mid-grey mb-6">
            The Philosophy
          </p>

          <TextReveal as="h2" className="font-display text-[clamp(36px,5vw,64px)] font-black uppercase leading-[0.92] tracking-[-0.02em] mb-8">
            Built For
            <br />
            Everyday
            <br />
            Uniform.
          </TextReveal>

          <div className="space-y-6 text-sm leading-relaxed text-dark-grey max-w-[480px]">
            <p>
              We design with purpose. Not for trends. Not for noise. Every piece is built to be lived in, day in and day out.
            </p>
            <p>
              Premium fabrics. Timeless silhouettes. Minimal details. Maximum impact.
            </p>
            <p className="font-semibold text-ink">
              This is more than clothing. It&apos;s a uniform for the everyday.
            </p>
          </div>

          <div className="mt-12">
            <a
              href="#new-arrivals"
              className="group relative inline-flex items-center gap-3 overflow-hidden border border-ink bg-ink px-8 py-4 font-mono text-[12px] uppercase tracking-[0.1em] text-white transition-shadow duration-500 hover:shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              data-cursor="SHOP"
            >
              <span className="relative z-10">Explore Collection</span>
              <svg
                className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* 4-Column Features Bar */}
      <div ref={featuresRef} className="border-t border-line-grey bg-ink text-white py-16 px-[clamp(20px,5vw,64px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
          {/* Col 1 */}
          <div className="feature-col flex items-start gap-4" style={{ opacity: 0 }}>
            <div className="text-white/40 mt-1">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
              </svg>
            </div>
            <div>
              <h4 className="font-display text-lg font-black uppercase tracking-wider mb-2">PREMIUM FABRICS</h4>
              <p className="text-white/60 text-xs leading-relaxed">Built with heavyweight materials that last.</p>
            </div>
          </div>

          {/* Col 2 */}
          <div className="feature-col flex items-start gap-4" style={{ opacity: 0 }}>
            <div className="text-white/40 mt-1">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 12l10 10 10-10L12 2zM12 2v20M2 12h20" />
              </svg>
            </div>
            <div>
              <h4 className="font-display text-lg font-black uppercase tracking-wider mb-2">TIMELESS DESIGN</h4>
              <p className="text-white/60 text-xs leading-relaxed">Minimal silhouettes that never fade.</p>
            </div>
          </div>

          {/* Col 3 */}
          <div className="feature-col flex items-start gap-4" style={{ opacity: 0 }}>
            <div className="text-white/40 mt-1">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2h3a3 3 0 016 0h3l3 3v4h-3v11H6V9H3V5L6 2z" />
              </svg>
            </div>
            <div>
              <h4 className="font-display text-lg font-black uppercase tracking-wider mb-2">BUILT TO WEAR</h4>
              <p className="text-white/60 text-xs leading-relaxed">Made for everyday. Made to hold up.</p>
            </div>
          </div>

          {/* Col 4 */}
          <div className="feature-col flex items-start gap-4" style={{ opacity: 0 }}>
            <div className="text-white/40 mt-1">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
              </svg>
            </div>
            <div>
              <h4 className="font-display text-lg font-black uppercase tracking-wider mb-2">MADE RESPONSIBLY</h4>
              <p className="text-white/60 text-xs leading-relaxed">Thoughtful production. Better for people.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
