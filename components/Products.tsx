"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/content";
import { useParallax } from "@/hooks/useParallax";
import { Container } from "./Container";
import { Reveal, WordReveal } from "./Reveal";

function Product({ p, flip, dark }: { p: (typeof products)[number]; flip: boolean; dark: boolean }) {
  const img = useRef<HTMLDivElement>(null);
  useParallax(img, 40);
  return (
    <section className={dark ? "bg-ink text-white" : "bg-white"}>
      <Container className={`grid items-center gap-12 py-24 lg:grid-cols-2 lg:gap-20 lg:py-32 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div>
          <WordReveal as="h2" text={p.name} className="font-display text-5xl font-extrabold tracking-tight md:text-7xl" />
          <Reveal delay={0.1}><h3 className="mt-4 text-xl font-semibold text-brand md:text-2xl">{p.tagline}</h3></Reveal>
          <Reveal delay={0.2}><p className={`mt-6 max-w-xl text-lg leading-relaxed ${dark ? "text-white/75" : "text-ink/70"}`}>{p.text}</p></Reveal>
          <Reveal delay={0.3}>
            <Link href={p.href} title={`Read More ${p.name}`} className="group mt-9 inline-flex items-center gap-3 rounded-full bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-deep">
              Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <div ref={img} className="absolute -inset-y-[6%] inset-x-0">
              <Image src={p.image} alt={p.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function Products() {
  return <>{products.map((p, i) => <Product key={p.name} p={p} flip={i % 2 === 1} dark={i % 2 === 1} />)}</>;
}
