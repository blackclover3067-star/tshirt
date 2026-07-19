"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const sections = footer.querySelectorAll(".foot-sec");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        sections,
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
            trigger: footer,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-ink text-white py-24 px-[clamp(20px,5vw,64px)] border-t border-line-grey">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-20">
        {/* Brand details */}
        <div className="foot-sec lg:col-span-2 flex flex-col gap-6" style={{ opacity: 0 }}>
          <div className="font-display text-4xl font-black uppercase tracking-wider text-white">
            OVERSTATE
          </div>
          <p className="text-white/60 text-sm max-w-[320px] leading-relaxed">
            Heavyweight essentials, cut oversized and built to outlast the season they were made for.
          </p>

          {/* Rotating stamp inside footer */}
          <div className="h-20 w-20 animate-[spin_20s_linear_infinite] mt-4">
            <svg viewBox="0 0 128 128" className="h-full w-full text-white/30">
              <defs>
                <path
                  id="footStampCircle"
                  d="M 64,64 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                />
              </defs>
              <circle
                cx="64"
                cy="64"
                r="63"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <text
                fontFamily="var(--font-mono)"
                fontSize="6.6"
                letterSpacing="1"
                fill="currentColor"
              >
                <textPath href="#footStampCircle">
                  GARMENT DYED • 100% COTTON • EST. 2019 •{" "}
                </textPath>
              </text>
              <path
                d="M64 46l6 14 15 1.5-11.4 10 3.4 15L64 78.5 51.6 86.5l3.4-15L43.6 61.5 58.6 60z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
          </div>
        </div>

        {/* Links Column 1 */}
        <div className="foot-sec" style={{ opacity: 0 }}>
          <h4 className="font-display text-lg font-black uppercase tracking-wider text-white mb-6">
            Shop
          </h4>
          <ul className="flex flex-col gap-4 text-white/60 text-xs font-mono uppercase tracking-wider">
            <li>
              <a href="#categories" className="hover:text-white transition-colors">Oversized Tees</a>
            </li>
            <li>
              <a href="#categories" className="hover:text-white transition-colors">Hoodies</a>
            </li>
            <li>
              <a href="#categories" className="hover:text-white transition-colors">Graphic Collection</a>
            </li>
            <li>
              <a href="#new-arrivals" className="hover:text-white transition-colors">New Arrivals</a>
            </li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="foot-sec" style={{ opacity: 0 }}>
          <h4 className="font-display text-lg font-black uppercase tracking-wider text-white mb-6">
            Help Centre
          </h4>
          <ul className="flex flex-col gap-4 text-white/60 text-xs font-mono uppercase tracking-wider">
            <li>
              <a href="#" className="hover:text-white transition-colors">Shipping</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Returns &amp; Exchanges</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Size Guide</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Links Column 3 */}
        <div className="foot-sec" style={{ opacity: 0 }}>
          <h4 className="font-display text-lg font-black uppercase tracking-wider text-white mb-6">
            About
          </h4>
          <ul className="flex flex-col gap-4 text-white/60 text-xs font-mono uppercase tracking-wider">
            <li>
              <a href="#story" className="hover:text-white transition-colors">The Fit</a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-white transition-colors">Journal</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Stockists</a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">Careers</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/10 text-white/40 text-[10px] font-mono uppercase tracking-widest">
        <span>© 2026 OVERSTATE. All rights reserved.</span>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
}
