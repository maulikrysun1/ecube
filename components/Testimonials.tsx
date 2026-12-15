import { testimonial } from "@/lib/content";
import { Container } from "./Container";
import { Reveal, WordReveal } from "./Reveal";
import { YouTubeEmbed } from "./YouTubeEmbed";

export function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <WordReveal as="h3" text={testimonial.title} className="font-display text-4xl font-extrabold tracking-tight md:text-6xl" />
          <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed text-ink/70">{testimonial.text}</p></Reveal>
        </div>
        <Reveal className="mx-auto mt-14 max-w-4xl"><YouTubeEmbed id={testimonial.id} title="eCube customer testimonial" /></Reveal>
      </Container>
    </section>
  );
}
