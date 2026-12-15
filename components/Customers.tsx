import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { customers } from "@/lib/content";
import { Container } from "./Container";
import { Reveal, WordReveal } from "./Reveal";

const half = Math.ceil(customers.logos.length / 2);
const rows = [customers.logos.slice(0, half), customers.logos.slice(half)];

function Row({ logos, reverse }: { logos: typeof customers.logos; reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <ul className={`marquee-track gap-4 ${reverse ? "reverse" : ""}`}>
        {[...logos, ...logos].map((l, i) => (
          <li key={i} aria-hidden={i >= logos.length} className="relative mr-4 h-28 w-48 shrink-0 rounded-2xl bg-white p-4 ring-1 ring-ink/5 transition-transform duration-300 hover:scale-105 md:h-32 md:w-56">
            <Image src={l.src} alt={i < logos.length ? l.name : ""} fill sizes="224px" className="object-contain p-4" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Customers() {
  return (
    <section className="overflow-hidden bg-white py-24 md:py-32">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <WordReveal as="h3" text={customers.title} className="font-display text-4xl font-extrabold tracking-tight md:text-6xl" />
          <Reveal delay={0.1}><p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">{customers.text}</p></Reveal>
          <Reveal delay={0.2}>
            <Link href={customers.cta.href} title="View All Clientele" className="group mt-8 inline-flex items-center gap-2 font-semibold text-brand">
              {customers.cta.label} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </Reveal>
        </div>
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={customers.image} alt="clientele" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </Container>
      <div className="mt-16 space-y-2" role="region" aria-label="Customer logos">
        <Row logos={rows[0]} />
        <Row logos={rows[1]} reverse />
      </div>
    </section>
  );
}
