import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  CircleDollarSign,
  Clock3,
  Fingerprint,
  Layers3,
  Mail,
  Phone,
  UsersRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const metrics = [
  { value: "One view", label: "for your whole operation" },
  { value: "Less admin", label: "more time with members" },
  { value: "Always in sync", label: "from front desk to finance" },
];

const capabilities: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: UsersRound, title: "Membership, made simple", text: "Keep member profiles, communication and club activity together in one clear place." },
  { icon: CalendarDays, title: "Spaces that stay in sync", text: "Manage bookings, facilities and schedules without the back-and-forth." },
  { icon: CircleDollarSign, title: "Billing without the busywork", text: "Bring billing, payments and account visibility into your everyday workflow." },
  { icon: BarChart3, title: "A clearer view of the club", text: "Turn day-to-day activity into useful information for your team." },
];

const customerNames = [
  "Karnavati Club",
  "The Fern",
  "NSCI",
  "Club O7",
  "Radisson",
  "Ekana Club",
  "Sardar Club",
  "MGM Sports & Health Club",
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-moss">
      <span className="h-2 w-2 rounded-full bg-lime" />
      {children}
    </p>
  );
}

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} className="group inline-flex items-center gap-2 text-sm font-bold text-forest transition-colors hover:text-moss">
      {children}
      <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden />
    </a>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden bg-paper pb-16 pt-12 md:pb-24 md:pt-16">
          <div className="pointer-events-none absolute -right-36 -top-40 h-[34rem] w-[34rem] rounded-full bg-lime/25 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16">
            <div className="relative z-10">
              <SectionLabel>Club management, reimagined</SectionLabel>
              <h1 className="max-w-3xl font-display text-5xl font-bold leading-[0.98] tracking-[-0.055em] text-forest sm:text-6xl lg:text-[4.5rem]">
                Make room for the <span className="text-moss">moments</span> that matter.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-forest/70">
                Less time coordinating the moving parts. More time creating a club people love to belong to.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#contact" className="inline-flex items-center gap-3 rounded-full bg-forest px-6 py-4 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 hover:bg-moss">
                  Let’s talk about your club
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
                <a href="#platform" className="px-3 py-3 text-sm font-bold text-forest transition-colors hover:text-moss">
                  Explore the platform
                </a>
              </div>
              <div className="mt-12 flex items-center gap-3 text-sm text-forest/65">
                <span className="flex -space-x-2" aria-hidden>
                  <span className="h-8 w-8 rounded-full border-2 border-paper bg-lime" />
                  <span className="h-8 w-8 rounded-full border-2 border-paper bg-moss/35" />
                  <span className="h-8 w-8 rounded-full border-2 border-paper bg-forest/15" />
                </span>
                Built around the people who make clubs thrive
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-2xl lg:ml-auto">
              <div className="absolute -left-5 top-12 z-10 hidden rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl shadow-forest/10 backdrop-blur md:block">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime/50 text-forest">
                    <Zap className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-medium text-forest/55">Today’s activity</p>
                    <p className="mt-0.5 text-sm font-bold text-forest">Everything in rhythm</p>
                  </div>
                </div>
              </div>
              <div className="relative aspect-[1.07/1] overflow-hidden rounded-[2rem] bg-forest shadow-2xl shadow-forest/15 sm:aspect-[1.2/1]">
                <Image
                  src="/club-banner.jpg"
                  alt="A welcoming club entrance and member lounge"
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-paper/95 p-4 shadow-xl backdrop-blur-sm sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest text-lime">
                        <CalendarDays className="h-5 w-5" aria-hidden />
                      </span>
                      <div>
                        <p className="text-xs font-medium text-forest/55">Club dashboard</p>
                        <p className="mt-0.5 text-sm font-bold text-forest">Your day, at a glance</p>
                      </div>
                    </div>
                    <span className="hidden items-center gap-1.5 rounded-full bg-lime/45 px-3 py-1.5 text-xs font-bold text-forest sm:inline-flex">
                      Platform preview
                    </span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-forest/10 pt-4">
                    <div><p className="font-display text-sm font-bold text-forest">Organized</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-forest/50">Members</p></div>
                    <div><p className="font-display text-sm font-bold text-forest">Scheduled</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-forest/50">Facilities</p></div>
                    <div><p className="font-display text-sm font-bold text-forest">Up to date</p><p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-forest/50">Accounts</p></div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-lime text-forest shadow-lg shadow-forest/10 sm:-right-6 sm:h-20 sm:w-20">
                <ArrowDownRight className="h-8 w-8" aria-hidden />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-forest py-7 text-white md:py-9" aria-label="Platform highlights">
          <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-3 sm:gap-0 md:px-8">
            {metrics.map((metric, index) => (
              <div key={metric.value} className={`flex items-center gap-4 ${index > 0 ? "sm:border-l sm:border-white/15 sm:pl-8 lg:pl-14" : ""}`}>
                <span className="font-display text-xl font-bold tracking-tight text-lime md:text-2xl">{metric.value}</span>
                <span className="text-sm text-white/65">{metric.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="platform" className="scroll-mt-24 bg-white py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
              <div>
                <SectionLabel>One connected platform</SectionLabel>
                <h2 className="max-w-xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.045em] text-forest md:text-6xl">
                  The details handled. The experience elevated.
                </h2>
              </div>
              <p className="max-w-xl text-lg leading-8 text-forest/65 md:justify-self-end">
                Bring your people, places and everyday processes together with tools designed for the way clubs actually work.
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {capabilities.map(({ icon: Icon, title, text }, index) => (
                <article key={title} className={`rounded-3xl p-6 md:p-7 ${index === 0 ? "bg-lime/35" : "bg-paper"}`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-lime">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-8 font-display text-xl font-bold leading-snug text-forest">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-forest/65">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions" className="scroll-mt-24 bg-paper py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <SectionLabel>Made for your kind of club</SectionLabel>
                <h2 className="font-display text-4xl font-bold tracking-[-0.045em] text-forest md:text-6xl">One vision. Two ways to fit.</h2>
              </div>
              <p className="max-w-md text-base leading-7 text-forest/65">From full-service leisure destinations to neighbourhood communities, start with the solution that fits.</p>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-2">
              <article id="enterprise" className="scroll-mt-28 relative overflow-hidden rounded-[2rem] bg-forest p-7 text-white md:p-10">
                <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10" />
                <div className="absolute -right-5 -top-5 h-44 w-44 rounded-full border border-white/10" />
                <div className="relative">
                  <span className="inline-flex rounded-full border border-white/20 px-3 py-1.5 text-xs font-semibold text-lime">For leisure & hospitality</span>
                  <h3 className="mt-8 font-display text-3xl font-bold tracking-tight md:text-4xl">eCube Enterprise</h3>
                  <p className="mt-4 max-w-lg leading-7 text-white/70">A flexible command centre for clubs, resorts and hotels — from memberships and amenities to billing, bookings and reporting.</p>
                  <ul className="mt-7 grid gap-3 text-sm text-white/80 sm:grid-cols-2">
                    {["Centralized operations", "Member lifecycle", "Facility & activity booking", "Billing and reporting"].map((item) => (
                      <li key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-lime" aria-hidden />{item}</li>
                    ))}
                  </ul>
                  <div className="mt-9"><ArrowLink href="#contact"><span className="text-lime">Explore Enterprise</span></ArrowLink></div>
                </div>
              </article>
              <article id="lite" className="scroll-mt-28 relative overflow-hidden rounded-[2rem] bg-[#e8eddb] p-7 text-forest md:p-10">
                <div className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-lime/60" />
                <div className="relative">
                  <span className="inline-flex rounded-full border border-forest/15 px-3 py-1.5 text-xs font-semibold text-moss">For residential communities</span>
                  <h3 className="mt-8 font-display text-3xl font-bold tracking-tight md:text-4xl">eCube Lite</h3>
                  <p className="mt-4 max-w-lg leading-7 text-forest/70">Make your community’s clubhouse easier to run, with simple tools for members, operations, accounts and payments.</p>
                  <ul className="mt-7 grid gap-3 text-sm text-forest/75 sm:grid-cols-2">
                    {["Community member records", "Clubhouse operations", "Accounts & payments", "A simpler daily workflow"].map((item) => (
                      <li key={item} className="flex items-center gap-2"><Check className="h-4 w-4 text-moss" aria-hidden />{item}</li>
                    ))}
                  </ul>
                  <div className="mt-9"><ArrowLink href="#contact">Explore Lite</ArrowLink></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionLabel>Thoughtful by design</SectionLabel>
              <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.045em] text-forest md:text-6xl">A smoother day, for every team.</h2>
              <p className="mt-6 max-w-lg text-lg leading-8 text-forest/65">Give staff the clarity to do their best work, and give members a club experience that feels effortless.</p>
              <a href="#contact" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-moss hover:text-forest">
                Let’s find your fit <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Layers3, title: "One connected view", text: "Keep teams and club operations on the same page." },
                { icon: Clock3, title: "Time back in your day", text: "Automate repetitive tasks and cut down the follow-ups." },
                { icon: Fingerprint, title: "A more personal welcome", text: "Make member information easy to access and act on." },
                { icon: BarChart3, title: "Confidence to move forward", text: "See what’s happening and make more informed decisions." },
              ].map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-3xl border border-forest/10 p-6 transition-colors hover:bg-paper">
                  <Icon className="h-5 w-5 text-moss" aria-hidden />
                  <h3 className="mt-5 font-display text-lg font-bold text-forest">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-forest/65">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="customers" className="scroll-mt-24 bg-paper py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
              <div>
                <SectionLabel>Trusted across communities</SectionLabel>
                <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.045em] text-forest md:text-6xl">Good things happen when clubs run better.</h2>
              </div>
              <p className="max-w-xl text-lg leading-8 text-forest/65 md:justify-self-end">A few of the clubs and communities that have made eCube part of their day-to-day.</p>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {customerNames.map((name) => (
                <li key={name} className="flex min-h-20 items-center justify-center rounded-2xl border border-forest/10 bg-white px-4 py-5 text-center font-display text-sm font-bold text-forest/80 sm:text-base">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 bg-forest px-5 py-20 text-white md:px-8 md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-lime">
                <span className="h-2 w-2 rounded-full bg-lime" />
                Let’s make your club work better
              </p>
              <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.045em] md:text-6xl">Ready for a more connected club?</h2>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/65">Tell us what your club needs. We’ll help you explore a better way to bring it all together.</p>
            </div>
            <div className="rounded-2xl bg-lime p-5 text-forest md:min-w-64">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-forest/60">Start a conversation</p>
              <p className="mt-2 font-display text-xl font-bold">Your club, your next step.</p>
              <p className="mt-3 text-sm text-forest/70">Reach out to the eCube team to talk through your requirements.</p>
              <div className="mt-4 space-y-2 border-t border-forest/15 pt-4 text-sm font-semibold text-forest">
                <p className="flex items-center gap-2"><Phone className="h-4 w-4" aria-hidden />+91 9374552354</p>
                <p className="flex items-center gap-2"><Mail className="h-4 w-4" aria-hidden />info@ecube.club</p>
              </div>
              <a href="#top" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest">
                Back to top <ArrowRight className="h-4 w-4 -rotate-45" aria-hidden />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
