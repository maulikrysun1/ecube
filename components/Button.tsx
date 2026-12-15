import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Button({ href, children, variant = "primary" }: { href: string; children: React.ReactNode; variant?: "primary" | "ghost" | "dark" }) {
  const styles = {
    primary: "bg-brand text-white hover:bg-brand-deep",
    ghost: "border border-white/40 text-white hover:bg-white hover:text-ink",
    dark: "bg-ink text-white hover:bg-brand",
  }[variant];
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 ${styles}`}>
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}
