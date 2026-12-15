"use client";
import { motion, useReducedMotion } from "motion/react";

/** Masked word-by-word headline reveal. */
export function WordReveal({ text, className = "", as: Tag = "span", delay = 0, onMount = false }: {
  text: string; className?: string; as?: "h1" | "h2" | "h3" | "span"; delay?: number; onMount?: boolean;
}) {
  const reduce = useReducedMotion();
  const M = motion[Tag];
  return (
    <M className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={reduce ? false : { y: "110%" }}
            {...(onMount ? { animate: { y: 0 } } : { whileInView: { y: 0 }, viewport: { once: true, margin: "-10% 0px" } })}
            transition={{ duration: 0.8, delay: delay + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </M>
  );
}

/** Fade + rise for supporting content. */
export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
