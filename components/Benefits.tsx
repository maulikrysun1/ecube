"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { benefits } from "@/lib/content";
import { Container } from "./Container";
import { Reveal, WordReveal } from "./Reveal";

export function Benefits() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="max-w-3xl">
          <WordReveal as="h3" text={benefits.title} className="font-display text-4xl font-extrabold tracking-tight md:text-6xl" />
          <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed text-ink/70">{benefits.text}</p></Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.items.map((b, i) => (
            <motion.article
              key={b.title}
              initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-8% 0px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-3xl bg-white p-7 ring-1 ring-ink/5 transition-shadow duration-500 hover:shadow-2xl hover:shadow-brand/10"
            >
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
              <div className="relative h-20 w-20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Image src={b.icon} alt="" fill sizes="80px" className="object-contain object-left" />
              </div>
              <h5 className="mt-8 font-display text-xl font-bold leading-snug">{b.title}</h5>
              <p className="mt-3 leading-relaxed text-ink/70">{b.text}</p>
            </motion.article>
          ))}
        </div>
        <Reveal className="mt-10">
          <Link href={benefits.cta.href} title="View All Benefits" className="group inline-flex items-center gap-2 font-semibold text-brand">
            {benefits.cta.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
