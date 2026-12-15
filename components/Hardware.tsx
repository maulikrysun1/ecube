"use client";
import Image from "next/image";
import { motion } from "motion/react";
import { hardware } from "@/lib/content";
import { Container } from "./Container";
import { Reveal, WordReveal } from "./Reveal";

export function Hardware() {
  return (
    <section className="bg-ink py-24 text-white md:py-32">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <WordReveal as="h3" text={hardware.title} className="font-display text-4xl font-extrabold tracking-tight md:text-6xl" />
          <Reveal><p className="max-w-xl text-lg leading-relaxed text-white/70">{hardware.text}</p></Reveal>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {hardware.items.map((it, i) => (
            <motion.li
              key={it.name}
              initial={{ opacity: 0, y: 40, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl bg-white p-6 text-ink md:p-8"
            >
              <div className="relative mx-auto aspect-square w-full max-w-[160px] transition-transform duration-500 group-hover:scale-110">
                <Image src={it.icon} alt={it.alt} fill sizes="160px" className="object-contain" />
              </div>
              <h4 className="mt-6 text-center font-display text-lg font-bold md:text-xl">{it.name}</h4>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
