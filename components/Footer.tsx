import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import { footer, site } from "@/lib/content";
import { Container } from "./Container";

const icons: Record<string, React.ComponentType<{ className?: string }>> = { Facebook, Twitter, linkedIn: Linkedin, Instagram, Youtube };
const h = "mb-5 font-display text-lg font-bold text-white";
const a = "text-white/70 transition-colors hover:text-brand";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <Container className="py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <Link href="/" aria-label="eCube home" className="inline-block rounded-xl bg-white px-4 py-2">
              <Image src={site.logo} alt="eCube" width={140} height={48} className="h-10 w-auto" />
            </Link>
            <ul className="mt-8 space-y-3">
              {footer.links.map((l) => <li key={l.label}><Link href={l.href} className={`font-semibold ${a}`}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h5 className={h}>{footer.location.title}</h5>
            <address className="space-y-3 text-sm not-italic leading-relaxed text-white/70">
              <p className="font-semibold text-white">{footer.location.name}</p>
              <p className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden />{footer.location.address}</p>
              <p><a href={footer.location.tel} className={`flex gap-3 ${a}`}><Phone className="h-4 w-4 text-brand" aria-hidden />{footer.location.phone}</a></p>
              <p><a href={`mailto:${footer.location.email}`} className={`flex gap-3 ${a}`}><Mail className="h-4 w-4 text-brand" aria-hidden />{footer.location.email}</a></p>
            </address>
          </div>
          <nav aria-label="Footer">
            <h5 className={h}>Main Links</h5>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              {footer.main.map((l) => <li key={l.label}><Link href={l.href} className={a}>{l.label}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h5 className={h}>Follow On</h5>
            <ul className="space-y-3 text-sm">
              {footer.social.map((s) => {
                const Icon = icons[s.label];
                return <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-3 ${a}`}><Icon className="h-4 w-4 text-brand" aria-hidden />{s.label}</a></li>;
              })}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/60 md:flex-row">
          <p>{footer.copyright} <a href="https://www.rysun.com/" className="text-white hover:text-brand">Rysun</a></p>
          <ul className="flex flex-wrap gap-6">
            {footer.legal.map((l) => <li key={l.label}><Link href={l.href} className="hover:text-brand">{l.label}</Link></li>)}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
