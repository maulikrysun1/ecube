export function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <a href="#top" aria-label="eCube home" className="inline-flex items-center gap-2 text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime font-display text-sm font-bold text-forest">e</span>
          <span className="font-display text-lg font-bold tracking-[-0.06em]">Cube</span>
        </a>
        <p>Club operations, brought together.</p>
        <p>© {new Date().getFullYear()} eCube. All rights reserved.</p>
      </div>
    </footer>
  );
}
