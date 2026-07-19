"use client";

import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Nav() {
  const [bagCount, setBagCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBagAnimating, setIsBagAnimating] = useState(false);
  const [isSolid, setIsSolid] = useState(false);
  const navRef = useRef(null);
  const linksRef = useRef(null);
  const actionsRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const handleQuickAdd = () => {
      setBagCount((prev) => prev + 1);
      setIsBagAnimating(true);
    };

    window.addEventListener("quick-add-to-bag", handleQuickAdd);
    return () => window.removeEventListener("quick-add-to-bag", handleQuickAdd);
  }, []);

  useEffect(() => {
    if (isBagAnimating) {
      const timer = setTimeout(() => setIsBagAnimating(false), 220);
      return () => clearTimeout(timer);
    }
  }, [isBagAnimating]);

  // GSAP entrance animation
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const ctx = gsap.context(() => {
      const onLoaderComplete = () => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        // Logo
        tl.fromTo(
          logoRef.current,
          { opacity: 0, y: -40 },
          { opacity: 1, y: 0, duration: 0.8 },
          0
        );

        // Links stagger
        const links = linksRef.current?.querySelectorAll("a");
        if (links) {
          tl.fromTo(
            links,
            { opacity: 0, y: -40 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
            0.1
          );
        }

        // Actions
        const actions = actionsRef.current?.querySelectorAll("button");
        if (actions) {
          tl.fromTo(
            actions,
            { opacity: 0, y: -40 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.06 },
            0.3
          );
        }
      };

      window.addEventListener("loader-complete", onLoaderComplete);
      const fallback = setTimeout(onLoaderComplete, 2000);

      // Scroll-triggered solid background
      ScrollTrigger.create({
        start: 40,
        onUpdate: (self) => {
          setIsSolid(self.progress > 0 || window.scrollY > 40);
        },
        onToggle: (self) => {
          setIsSolid(self.isActive);
        },
      });

      // Use a scroll event for simpler solid detection
      const handleScroll = () => {
        setIsSolid(window.scrollY > 40);
      };
      window.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        window.removeEventListener("loader-complete", onLoaderComplete);
        window.removeEventListener("scroll", handleScroll);
        clearTimeout(fallback);
      };
    }, nav);

    return () => ctx.revert();
  }, []);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[clamp(20px,5vw,64px)] py-5 transition-all duration-500 ${
          isSolid
            ? "bg-paper/95 shadow-[0_1px_0_rgba(0,0,0,0.06)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <a
          ref={logoRef}
          href="#top"
          className="font-display text-[clamp(20px,2.4vw,28px)] font-black uppercase tracking-[0.06em]"
          style={{ opacity: 0 }}
          onClick={closeMobileMenu}
        >
          OVERSTATE
        </a>

        {/* Nav Links */}
        <nav
          ref={linksRef}
          className="hidden items-center gap-8 lg:flex"
        >
          {["Shop", "Collections", "About", "Journal"].map((link, i) => (
            <a
              key={link}
              href={
                link === "Shop"
                  ? "#new-arrivals"
                  : link === "Collections"
                  ? "#categories"
                  : link === "About"
                  ? "#story"
                  : "#gallery"
              }
              className="group relative font-mono text-[11px] uppercase tracking-[0.14em] text-ink/70 transition-colors duration-300 hover:text-ink"
              style={{ opacity: 0 }}
            >
              {link}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-ink transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div ref={actionsRef} className="flex items-center gap-2">
          {/* Search */}
          <button
            className="hidden h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 hover:bg-ink/5 md:flex"
            aria-label="Search"
            style={{ opacity: 0 }}
          >
            <svg
              className="h-[18px] w-[18px] stroke-current"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </button>

          {/* Account */}
          <button
            className="hidden h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 hover:bg-ink/5 md:flex"
            aria-label="Account"
            style={{ opacity: 0 }}
          >
            <svg
              className="h-[18px] w-[18px] stroke-current"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c1.6-4 5-6 8-6s6.4 2 8 6" />
            </svg>
          </button>

          {/* Bag */}
          <button
            className="relative flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300 hover:bg-ink/5"
            aria-label="Bag"
            style={{ opacity: 0 }}
          >
            <svg
              className="h-[18px] w-[18px] stroke-current"
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="1.5"
            >
              <path d="M6 8h12l-1 13H7L6 8z" />
              <path d="M9 8V6a3 3 0 016 0v2" />
            </svg>
            <span
              className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[8px] font-bold text-white transition-transform duration-200"
              style={{ transform: isBagAnimating ? "scale(1.4)" : "scale(1)" }}
            >
              {bagCount}
            </span>
          </button>

          {/* Burger */}
          <button
            className={`relative ml-2 flex h-9 w-9 flex-col items-center justify-center gap-[5px] lg:hidden`}
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            onClick={toggleMobileMenu}
          >
            <span
              className={`block h-[1.5px] w-5 bg-ink transition-all duration-300 ${
                mobileMenuOpen ? "translate-y-[6.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-ink transition-all duration-300 ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-ink transition-all duration-300 ${
                mobileMenuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Panel */}
      <div
        className={`fixed inset-0 z-[99] flex flex-col items-center justify-center gap-8 bg-paper transition-all duration-500 lg:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        {["Shop", "Collections", "The Fit", "Journal"].map((link) => (
          <a
            key={link}
            href={
              link === "Shop"
                ? "#new-arrivals"
                : link === "Collections"
                ? "#categories"
                : link === "The Fit"
                ? "#story"
                : "#gallery"
            }
            className="font-display text-3xl font-black uppercase tracking-wider transition-colors duration-300 hover:text-dark-grey"
            onClick={closeMobileMenu}
          >
            {link}
          </a>
        ))}
      </div>
    </>
  );
}
