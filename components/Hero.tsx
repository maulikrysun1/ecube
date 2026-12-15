"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion } from "motion/react";
import { hero } from "@/lib/content";
import { useParallax } from "@/hooks/useParallax";
import { Container } from "./Container";
import { Button } from "./Button";
import { WordReveal } from "./Reveal";

export function Hero() {
  const bg = useRef<HTMLDivElement>(null);
  useParallax(bg, 60);
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink pb-16 pt-32 md:items-center md:pb-0">
      <motion.div ref={bg} className="absolute -inset-y-[8%] inset-x-0 -z-20" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}>
        <Image src={hero.desktop} alt="" fill priority sizes="100vw" className="hidden object-cover md:block" />
        <Image src={hero.mobile} alt="" fill priority sizes="100vw" className="object-cover md:hidden" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/30 md:bg-gradient-to-r md:from-ink/85 md:via-ink/50 md:to-transparent" />
      <Container>
        <div className="max-w-3xl">
          <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }} className="mb-5 text-base font-medium text-white/85 md:text-xl">
            {hero.kicker}
          </motion.h2>
          <WordReveal as="h1" onMount delay={0.35} text={hero.title} className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }} className="mt-9 flex flex-wrap gap-3">
            <Button href={hero.cta[0].href}>{hero.cta[0].label}</Button>
            <Button href={hero.cta[1].href} variant="ghost">{hero.cta[1].label}</Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
