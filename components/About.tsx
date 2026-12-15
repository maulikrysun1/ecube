"use client";
import { useRef } from "react";
import { MotionValue, motion, useScroll, useTransform } from "motion/react";
import { about } from "@/lib/content";
import { Container } from "./Container";

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.15, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{w}</motion.span>;
}

/** Paragraph that "lights up" word by word as it scrolls into view. */
export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = about.text.split(" ");
  return (
    <section id="about" className="py-24 md:py-36">
      <Container>
        <h2 className="mb-8 font-display text-xl font-bold text-brand">{about.heading}</h2>
        <p ref={ref} className="max-w-5xl font-display text-3xl font-semibold leading-[1.2] tracking-tight md:text-5xl">
          {words.map((w, i) => <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}
        </p>
      </Container>
    </section>
  );
}
