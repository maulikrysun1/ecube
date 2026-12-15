import { video } from "@/lib/content";
import { Container } from "./Container";
import { Reveal, WordReveal } from "./Reveal";
import { YouTubeEmbed } from "./YouTubeEmbed";

export function VideoSection() {
  return (
    <section className="py-24 md:py-32">
      <Container className="grid items-center gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Reveal><h4 className="font-display text-lg font-bold text-brand">{video.kicker}</h4></Reveal>
          <WordReveal as="h3" text={video.title} className="mt-3 block font-display text-4xl font-extrabold tracking-tight md:text-6xl" />
          <Reveal delay={0.2}><p className="mt-6 text-lg leading-relaxed text-ink/70">{video.text}</p></Reveal>
        </div>
        <Reveal className="lg:col-span-3"><YouTubeEmbed id={video.id} title={`${video.kicker} – ${video.title}`} /></Reveal>
      </Container>
    </section>
  );
}
