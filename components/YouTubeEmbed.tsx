"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { Play } from "lucide-react";

/** Click-to-load facade keeps the page fast: the iframe loads only on demand. */
export function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl bg-ink shadow-2xl shadow-ink/20">
      {on ? (
        <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button onClick={() => setOn(true)} aria-label={`Play video: ${title}`} className="group absolute inset-0">
          <Image src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width:1024px) 60vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute inset-0 bg-ink/30 transition-colors group-hover:bg-ink/10" />
          <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-xl">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand/40 motion-reduce:hidden" />
            <Play className="relative h-8 w-8 translate-x-0.5 fill-current" aria-hidden />
          </motion.span>
        </button>
      )}
    </div>
  );
}
