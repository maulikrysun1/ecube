import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blog } from "@/lib/content";
import { Container } from "./Container";
import { Reveal, WordReveal } from "./Reveal";

export function Blog() {
  return (
    <section className="bg-white py-24 md:py-32">
      <Container>
        <div className="max-w-3xl">
          <WordReveal as="h3" text={blog.title} className="font-display text-4xl font-extrabold tracking-tight md:text-6xl" />
          <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed text-ink/70">{blog.text}</p></Reveal>
        </div>
        <ul className="mt-14 border-t border-ink/10">
          {blog.posts.map((p, i) => (
            <Reveal key={p.href} delay={i * 0.08}>
              <li className="border-b border-ink/10">
                <Link href={p.href} title={p.title} className="group relative flex items-center justify-between gap-6 overflow-hidden py-8 md:py-10">
                  <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-brand-soft transition-transform duration-500 ease-out group-hover:scale-y-100" />
                  <span className="font-display text-xl font-bold leading-snug transition-transform duration-500 group-hover:translate-x-3 md:text-3xl">{p.title}</span>
                  <ArrowUpRight className="h-7 w-7 shrink-0 text-brand transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 md:h-9 md:w-9" aria-hidden />
                </Link>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
