"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function PageLoader({ onComplete }) {
  const overlayRef = useRef(null);
  const lineRef = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        if (onComplete) onComplete();
        window.dispatchEvent(new CustomEvent("loader-complete"));
      },
    });

    tl.set(overlayRef.current, { backgroundColor: "#0a0a0a" })
      .to(lineRef.current, {
        scaleX: 1,
        duration: 0.8,
        ease: "expo.out",
      })
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.6,
          ease: "power2.inOut",
        },
        "+=0.2"
      );

    return () => tl.kill();
  }, [onComplete]);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-ink"
    >
      <div
        ref={lineRef}
        className="h-[1px] w-[120px] origin-center bg-white/60"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
