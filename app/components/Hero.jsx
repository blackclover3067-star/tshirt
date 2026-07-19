"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import ScrollIndicator from "./ScrollIndicator";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const pinWrapRef = useRef(null);
  const headingRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const modelRef = useRef(null);
  const modelImgRef = useRef(null);
  const bgTextRef = useRef(null);
  const cardRef = useRef(null);
  const eyebrowRef = useRef(null);
  const subheadRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let splitInstance = null;

    const ctx = gsap.context(() => {
      // ========================
      // ENTRANCE TIMELINE
      // ========================
      const onLoaderComplete = () => {
        const heading = headingRef.current;
        if (!heading) return;

        splitInstance = new SplitType(heading, { types: "words" });
        const words = splitInstance.words;

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // Background typography
        tl.fromTo(
          bgTextRef.current,
          { scale: 1.05, opacity: 0 },
          { scale: 1, opacity: 0.08, duration: 1.4 },
          0
        );

        // Eyebrow (01)
        tl.fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.2
        );

        // Heading words
        if (words && words.length > 0) {
          tl.fromTo(
            words,
            { opacity: 0, y: 80 },
            { opacity: 1, y: 0, stagger: 0.08, duration: 1 },
            0.3
          );
        }

        // Subheading (BUILT FOR EVERYDAY UNIFORM.)
        tl.fromTo(
          subheadRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.6
        );

        // Description paragraph
        tl.fromTo(
          descRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.9 },
          0.7
        );

        // CTA
        tl.fromTo(
          ctaRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.4)" },
          0.9
        );

        // Model image
        tl.fromTo(
          modelImgRef.current,
          { x: 120, scale: 1.08, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, duration: 1.6 },
          0.4
        );

        // Floating card
        tl.fromTo(
          cardRef.current,
          { opacity: 0, scale: 0.85, y: 60 },
          { opacity: 1, scale: 1, y: 0, duration: 1, ease: "back.out(1.2)" },
          1.4
        );

        // After entrance — slow floating motion on model
        tl.to(
          modelImgRef.current,
          {
            y: "-8px",
            duration: 3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          },
          ">"
        );
      };

      // Listen for loader complete
      window.addEventListener("loader-complete", onLoaderComplete);

      // Fallback if loader already fired
      const fallbackTimer = setTimeout(onLoaderComplete, 1200);

      // ========================
      // STICKY HERO (pin for 150vh)
      // ========================
      ScrollTrigger.create({
        trigger: pinWrapRef.current,
        start: "top top",
        end: "+=150%",
        pin: true,
        pinSpacing: true,
        onUpdate: (self) => {
          const p = self.progress;

          // Heading scales down and moves up
          if (headingRef.current) {
            gsap.set(headingRef.current, {
              scale: 1 - p * 0.3,
              y: -p * 100,
            });
          }

          // Subhead & description fade
          if (subheadRef.current) gsap.set(subheadRef.current, { opacity: 1 - p * 2 });
          if (descRef.current) gsap.set(descRef.current, { opacity: 1 - p * 2 });

          // CTA fades
          if (ctaRef.current) {
            gsap.set(ctaRef.current, { opacity: 1 - p * 2 });
          }

          // Model shifts right
          if (modelRef.current) {
            gsap.set(modelRef.current, { x: p * 80 });
          }

          // Background text enlarges
          if (bgTextRef.current) {
            gsap.set(bgTextRef.current, {
              scale: 1 + p * 0.15,
              opacity: 0.08 + p * 0.04,
            });
          }
        },
      });

      // ========================
      // PARALLAX on scroll
      // ========================
      gsap.to(modelRef.current, {
        y: "-25%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(bgTextRef.current, {
        y: "-10%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(headingRef.current, {
        y: "-5%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // ========================
      // MOUSE MOVE EFFECT
      // ========================
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const xPercent = (clientX / innerWidth - 0.5) * 2;
        const yPercent = (clientY / innerHeight - 0.5) * 2;

        // Model rotation
        if (modelImgRef.current) {
          gsap.to(modelImgRef.current, {
            rotateY: xPercent * 1,
            rotateX: -yPercent * 0.5,
            duration: 0.8,
            ease: "power2.out",
          });
        }

        // Background text counter-movement
        if (bgTextRef.current) {
          gsap.to(bgTextRef.current, {
            x: -xPercent * 15,
            y: -yPercent * 8,
            duration: 1,
            ease: "power2.out",
          });
        }

        // Floating card slight movement
        if (cardRef.current) {
          gsap.to(cardRef.current, {
            x: xPercent * 6,
            y: yPercent * 4,
            duration: 0.6,
            ease: "power2.out",
          });
        }
      };

      section.addEventListener("mousemove", handleMouseMove);

      // Cleanup
      return () => {
        window.removeEventListener("loader-complete", onLoaderComplete);
        clearTimeout(fallbackTimer);
        section.removeEventListener("mousemove", handleMouseMove);
      };
    }, section);

    return () => {
      ctx.revert();
      if (splitInstance) splitInstance.revert();
    };
  }, []);

  // CTA hover handlers
  const handleCtaEnter = (e) => {
    const btn = e.currentTarget;
    const fill = btn.querySelector(".btn-fill");
    if (fill) gsap.to(fill, { scaleX: 1, duration: 0.4, ease: "power2.out" });
    const arrow = btn.querySelector(".btn-arrow");
    if (arrow) gsap.to(arrow, { x: 4, duration: 0.3 });
    const text = btn.querySelector(".btn-text");
    if (text) gsap.to(text, { x: 6, duration: 0.3 });
  };

  const handleCtaLeave = (e) => {
    const btn = e.currentTarget;
    const fill = btn.querySelector(".btn-fill");
    if (fill) gsap.to(fill, { scaleX: 0, duration: 0.4, ease: "power2.out" });
    const arrow = btn.querySelector(".btn-arrow");
    if (arrow) gsap.to(arrow, { x: 0, duration: 0.3 });
    const text = btn.querySelector(".btn-text");
    if (text) gsap.to(text, { x: 0, duration: 0.3 });
  };

  return (
    <section ref={sectionRef} className="relative">
      <div
        ref={pinWrapRef}
        className="relative min-h-screen overflow-hidden bg-paper"
      >
        {/* Background Typography */}
        <div
          ref={bgTextRef}
          className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
          style={{ opacity: 0 }}
        >
          <span
            className="whitespace-nowrap font-display text-[clamp(200px,22vw,340px)] font-black uppercase leading-none tracking-[-0.02em] text-ink"
            style={{ opacity: 0.08 }}
          >
            OVERSTATE
          </span>
        </div>

        {/* Main Grid */}
        <div className="relative z-10 mx-auto grid min-h-screen grid-cols-1 gap-0 px-[clamp(20px,5vw,64px)] lg:grid-cols-2">
          {/* Left Column */}
          <div className="flex flex-col justify-center py-24 lg:py-32">
            {/* Eyebrow */}
            <div
              ref={eyebrowRef}
              className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-mid-grey/50"
              style={{ opacity: 0 }}
            >
              01
            </div>

            {/* Main Heading */}
            <h1
              ref={headingRef}
              className="font-display text-[clamp(52px,8vw,120px)] font-black uppercase leading-[0.88] tracking-[-0.02em]"
              style={{ transformOrigin: "left top" }}
            >
              STREET
              <br />
              WEARS
            </h1>

            {/* Subheading */}
            <p
              ref={subheadRef}
              className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-ink font-bold"
              style={{ opacity: 0 }}
            >
              BUILT FOR EVERYDAY UNIFORM.
            </p>

            {/* Subhead indicator */}
            <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-mid-grey/50">
              04
            </div>

            {/* Description */}
            <div
              ref={descRef}
              className="mt-4 max-w-[380px] text-[13px] leading-relaxed text-dark-grey space-y-1"
              style={{ opacity: 0 }}
            >
              <p>Premium heavyweight essentials.</p>
              <p>Minimal design. Maximum impact.</p>
              <p>Made to be worn. Made to last.</p>
            </div>

            {/* CTA */}
            <div ref={ctaRef} className="mt-8" style={{ opacity: 0 }}>
              <a
                href="#new-arrivals"
                className="group relative inline-flex items-center gap-3 overflow-hidden border border-ink bg-ink px-7 py-4 font-mono text-[12px] uppercase tracking-[0.15em] text-white transition-shadow duration-500 hover:shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
                data-cursor="SHOP"
                onMouseEnter={handleCtaEnter}
                onMouseLeave={handleCtaLeave}
              >
                <div className="btn-fill absolute inset-0 origin-left bg-dark-grey" style={{ transform: "scaleX(0)" }} />
                <span className="btn-text relative z-10">Shop Collection</span>
                <svg
                  className="btn-arrow relative z-10 h-3.5 w-3.5"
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

          {/* Right Column — Model */}
          <div ref={modelRef} className="relative flex items-end justify-center lg:items-center">
            <div
              ref={modelImgRef}
              className="relative w-full max-w-[500px] flex justify-center items-center"
              style={{ opacity: 0, perspective: "1000px" }}
            >
              <img
                src="/images/streetwear-model.jpg"
                alt="OVERSTATE streetwear model, Drop 04"
                className="h-auto w-full object-cover max-h-[580px] rounded-sm shadow-md"
                loading="eager"
              />
            </div>

            {/* Floating Product Card */}
            <div ref={cardRef} className="absolute bottom-16 right-8 lg:right-4 z-20" style={{ opacity: 0 }}>
              <div
                className="group w-[220px] overflow-hidden rounded-sm bg-white shadow-lg transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl"
                data-cursor="SHOP"
              >
                <div className="relative aspect-square overflow-hidden bg-[#f0f0f0]">
                  <img
                    src="/images/hero-card-tee.jpg"
                    alt="Oversized Tee"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute top-2 left-2 bg-ink text-white font-mono text-[9px] px-1.5 py-0.5 uppercase tracking-widest font-bold">
                    1
                  </div>
                </div>
                <div className="px-3.5 py-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink font-bold">
                    Oversized Tee
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-mid-grey/70">
                    220GSM / BLACK
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wide">$64</span>
                    <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.15em] text-ink transition-colors group-hover:text-dark-grey">
                      View Product
                      <svg
                        className="h-2.5 w-2.5 transition-transform duration-300 group-hover:translate-x-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Rotating stamp */}
            <div className="absolute top-8 right-8 hidden h-24 w-24 animate-[spin_20s_linear_infinite] lg:block">
              <svg viewBox="0 0 128 128" className="h-full w-full">
                <defs>
                  <path
                    id="heroStampCircle"
                    d="M 64,64 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                  />
                </defs>
                <text
                  fontFamily="var(--font-mono)"
                  fontSize="6.6"
                  letterSpacing="1"
                  fill="currentColor"
                  className="text-ink/30"
                >
                  <textPath href="#heroStampCircle">
                    GARMENT DYED • 100% COTTON • EST. 2019 • MADE TO LAST •{" "}
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <ScrollIndicator />
      </div>
    </section>
  );
}
