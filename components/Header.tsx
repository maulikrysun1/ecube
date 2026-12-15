"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { Menu, X } from "lucide-react";
import { demo, nav, site } from "@/lib/content";
import { Container } from "./Container";

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    setSolid(y > 24);
    setHidden(y > (scrollY.getPrevious() ?? 0) && y > 240 && !open);
  });
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid || open ? "bg-white/85 shadow-sm backdrop-blur-xl" : "bg-transparent"}`}
    >
      <Container className="flex h-20 items-center justify-between">
        <Link href="/" aria-label="eCube home" className="rounded-xl bg-white px-3 py-1.5">
          <Image src={site.logo} alt="eCube" width={120} height={40} priority className="h-8 w-auto" />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
          {nav.map((n) => (
            <Link key={n.label} href={n.href} className={`group relative text-sm font-medium ${solid ? "text-ink" : "text-white"}`}>
              {n.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          ))}
          <Link href={demo.href} className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-deep">{demo.label}</Link>
        </nav>
        <button className={`rounded-full p-2 xl:hidden ${solid || open ? "text-ink" : "text-white"}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-20 flex h-[calc(100svh-5rem)] flex-col gap-1 bg-white px-5 pb-10 pt-6 xl:hidden"
          >
            {[...nav, demo].map((n, i) => (
              <motion.div key={n.label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                <Link href={n.href} onClick={() => setOpen(false)} className={`block border-b border-ink/10 py-3 font-display text-2xl font-semibold ${n.label === demo.label ? "text-brand" : ""}`}>{n.label}</Link>
              </motion.div>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
