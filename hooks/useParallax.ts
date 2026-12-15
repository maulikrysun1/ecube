"use client";
import { RefObject, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Scroll-scrubbed vertical parallax powered by GSAP ScrollTrigger. */
export function useParallax(ref: RefObject<HTMLElement | null>, distance = 80) {
  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { yPercent: -distance / 10 },
        { yPercent: distance / 10, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } }
      );
    });
    return () => ctx.revert();
  }, [ref, distance]);
}
