"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Platform", href: "#platform" },
    { label: "Solutions", href: "#solutions" },
    { label: "Customers", href: "#customers" },
  ];

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-forest/10 bg-paper/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 md:px-8">
        <a href="#top" aria-label="eCube home" className="inline-flex items-center gap-2 text-forest">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-forest font-display text-sm font-bold text-lime">e</span>
          <span className="font-display text-xl font-bold tracking-[-0.06em]">Cube</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((link) => <a key={link.href} href={link.href} className="text-sm font-semibold text-forest/70 transition-colors hover:text-forest">{link.label}</a>)}
          <a href="#contact" className="rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-moss">Talk to our team</a>
        </nav>
        <button
          type="button"
          className="rounded-full p-2 text-forest hover:bg-forest/5 md:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" aria-label="Mobile" className="border-t border-forest/10 bg-paper px-5 py-4 md:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col">
            {[...links, { label: "Talk to our team", href: "#contact" }].map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block border-b border-forest/10 py-3 font-semibold text-forest">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
