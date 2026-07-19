"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function TextReveal({
  children,
  as: Tag = "h2",
  className = "",
  splitBy = "words",
  stagger = 0.06,
  delay = 0,
  duration = 1,
  y = 60,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const split = new SplitType(el, { types: splitBy });
    const targets = splitBy === "words" ? split.words : splitBy === "lines" ? split.lines : split.chars;

    if (!targets || targets.length === 0) return;

    // Set initial state
    gsap.set(targets, { opacity: 0, y });

    const ctx = gsap.context(() => {
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        delay,
        ease: "power4.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });
    }, el);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [splitBy, stagger, delay, duration, y]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
