import type { ReactNode } from "react";
import Link from "next/link";
import { FaFacebookF, FaXTwitter, FaInstagram, FaEnvelope } from "react-icons/fa6";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  UsersRound,
  Building2,
  MapPinned,
  CalendarDays,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { RevealGroup } from "@/components/reveal-group";
import { MobileNav } from "@/components/mobile-nav";
import { SiteHeader } from "@/components/site-header";
import { HeroSlideshow } from "@/components/hero-slideshow";
import { cn } from "@/lib/utils";

const LOGO = "/logo/HIS_New+Logo.svg";
const CANVAS = "bg-neutral-100";

const aboutLinks = [
  "Our Identity",
  "Education Philosophy",
  "Strategic Anchors",
  "Culture Principles",
  "Student Profile",
  "Staff",
  "Fees Structure",
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
  { label: "Webmail", href: "#webmail" },
  { label: "Log In", href: "#login" },
];

const welcomeStats = [
  { value: "15,000", label: "Leaders" },
  { value: "30", label: "Campuses" },
  { value: "10", label: "Cities in Uganda" },
];

const visionStats = [
  { value: "15,000", label: "Leaders", icon: UsersRound },
  { value: "30", label: "Campuses", icon: Building2 },
  { value: "10", label: "Cities in Uganda", icon: MapPinned },
  { value: "2040", label: "Target year", icon: CalendarDays },
];

const team = [
  {
    name: "Brenda Akankwatsa Etolu",
    role: "Principal",
    image: "/images/team/Brenda Akankwatsa Etolu.jpeg",
  },
  {
    name: "John Kisakye Mugalu",
    role: "Team Leader, Learning & Instruction",
    image: "/images/team/John Kisakye Mugalu.jpeg",
  },
  {
    name: "Eva Kisakye",
    role: "Human Resource",
    image: "/images/team/Eva Kisakye.jpeg",
  },
];

const facilities = [
  { label: "Life-giving moments", image: "/images/gallery/gallery-1.jpeg" },
  { label: "On campus", image: "/images/gallery/gallery-5.jpeg" },
  { label: "In the classroom", image: "/images/gallery/gallery-2.jpeg" },
  { label: "Community", image: "/images/gallery/gallery-3.jpeg" },
  { label: "Student life", image: "/images/gallery/gallery-4.jpeg" },
];

function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-semibold uppercase tracking-wider text-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}

const socials = [
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaXTwitter, label: "Twitter" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaEnvelope, label: "Email" },
];

export default function Home() {
  const greenPill = cn(buttonVariants({ size: "lg" }), "rounded-full px-[15px]");
  const goldPill = cn(
    buttonVariants({ size: "lg" }),
    "rounded-full px-[15px] border-transparent bg-accent text-primary hover:bg-accent/90",
  );
  const outlineWhitePill = cn(
    buttonVariants({ size: "lg", variant: "outline" }),
    "rounded-full px-[15px] border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white",
  );

  return (
    <div className={cn("min-h-screen", CANVAS)}>
      {/* Floating pill nav */}
      <SiteHeader>
        <div className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between gap-4 rounded-full bg-primary p-4 text-primary-foreground shadow-lg">
          <Link href="/" className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Harvest International School" className="h-8 w-auto" />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
            <Link href="/" className="text-white transition-colors hover:text-accent">
              Home
            </Link>
            <div className="group relative">
              <button className="inline-flex items-center gap-1 text-white/80 transition-colors hover:text-accent">
                About Us
                <ChevronDown className="size-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-4 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
                <ul className="overflow-hidden rounded-2xl border bg-popover p-2 text-popover-foreground shadow-lg">
                  {aboutLinks.map((item) => (
                    <li key={item}>
                      <Link
                        href="#about"
                        className="block rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted hover:text-primary"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {navLinks.slice(1).map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-white/80 transition-colors hover:text-accent"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="#enrol" className={cn(goldPill, "hidden sm:inline-flex")}>
              Enrol Your Child
            </Link>
            <MobileNav navLinks={navLinks} aboutLinks={aboutLinks} />
          </div>
        </div>
      </SiteHeader>

      <main className="px-4 py-5 sm:px-6">
       <RevealGroup className="mx-auto w-full max-w-[1400px] space-y-5" immediate={2} staggerMs={250}>
        {/* Hero image card */}
        <section id="hero" className="relative overflow-hidden rounded-[2rem]">
          <HeroSlideshow
            images={[
              "/images/gallery/gallery-5.jpeg",
              "/images/gallery/gallery-4.jpeg",
              "/images/gallery/gallery-3.jpeg",
            ]}
            alt="Harvest International School campus life"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/70 to-primary/40" />
          <div className="absolute inset-0 bg-black/25" />

          <div className="relative flex min-h-[38rem] flex-col justify-end p-6 text-primary-foreground sm:min-h-[38rem] sm:p-10">
            <div className="max-w-2xl">
              <Eyebrow className="text-accent">Nursery to Secondary</Eyebrow>
              <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                Harnessing Greatness, <span className="text-accent">Raising Leaders</span>
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-white/85">
                We are a Life-Giving Nursery to Secondary International Christian
                School dedicated to harnessing greatness and raising leaders.
              </p>
              {/* Cambridge badge: in flow below the subtitle on mobile, bottom-right on sm+ */}
              <div className="mt-6 w-fit rounded-xl bg-white p-2.5 shadow-md sm:absolute sm:bottom-5 sm:right-5 sm:mt-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo/cambridge-assessment-international-education-logo.webp"
                  alt="Cambridge Assessment International Education"
                  className="h-9 w-auto sm:h-10"
                />
              </div>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
                <Link href="#enrol" className={goldPill}>
                  Enrol Your Child
                  <ArrowRight className="size-4" />
                </Link>
                <Link href="#about" className={outlineWhitePill}>
                  Learn More
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* Welcome */}
        <section id="about" className="grid gap-5 lg:grid-cols-2">
          <img
            src="/images/gallery/gallery-2.jpeg"
            alt="A Harvest International School student"
            className="h-full min-h-72 w-full rounded-[2rem] object-cover"
          />
          <div className="rounded-[2rem] bg-white p-8 sm:p-10">
            <Eyebrow>About Us</Eyebrow>
            <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              We are committed to Harnessing the Greatness and Leadership in Every
              Child.
            </h2>
            <p className="mt-4 text-muted-foreground">
              We believe every child is uniquely gifted by design, fearfully and
              wonderfully made by God. We are dedicated to identifying each
              child&apos;s inborn genius and partnering with parents to raise a
              generation of confident, powerful and godly leaders.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {welcomeStats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-muted/60 p-4 text-center">
                  <div className="text-2xl font-semibold tracking-tight text-primary">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
            <Link href="#enrol" className={cn(greenPill, "mt-8")}>
              Learn More
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>

        {/* Discover / philosophy — image + dark card */}
        <section className="grid items-stretch gap-5 lg:grid-cols-2">
          <div className="flex flex-col justify-center rounded-[2rem] bg-primary p-8 text-primary-foreground sm:p-10">
            <Eyebrow className="text-accent">Education Philosophy</Eyebrow>
            <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              Harnessing the Greatness and Leadership in Every Child.
            </h2>
            <p className="mt-4 text-white/80">
              We are a Life-Giving Nursery to Secondary International Christian
              School dedicated to harnessing greatness and raising leaders.
            </p>
            <Link href="#enrol" className={cn(goldPill, "mt-8 self-start")}>
              Enrol Your Child
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <img
            src="/images/gallery/gallery-3.jpeg"
            alt="On campus at Harvest International School"
            className="min-h-80 w-full rounded-[2rem] object-cover"
          />
        </section>

        {/* Gallery scroll */}
        <section id="gallery" className="rounded-[2rem] bg-white p-8 sm:p-10">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Eyebrow>Gallery</Eyebrow>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Harnessing Greatness, Raising Leaders
              </h2>
            </div>
            <Link
              href="#gallery"
              className="hidden shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:underline sm:inline-flex"
            >
              View Gallery <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <RevealGroup className="mt-8 flex snap-x gap-5 overflow-x-auto pb-2">
            {facilities.map((item) => (
              <div key={item.label} className="group w-64 shrink-0 snap-start">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src={encodeURI(item.image)}
                    alt={item.label}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-sm font-medium">{item.label}</p>
              </div>
            ))}
          </RevealGroup>
        </section>

        {/* Vision / empower */}
        <section className="rounded-[2rem] bg-white p-8 sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Our Vision</Eyebrow>
            <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              Our Vision is to have 15,000 Leaders in 30 campuses in 10 cities in
              Uganda by 2040.
            </h2>
          </div>

          <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-2">
            <img
              src="/images/gallery/gallery-4.jpeg"
              alt="The Harvest International School community"
              className="h-full min-h-72 w-full rounded-[2rem] object-cover"
            />

            <div className="flex flex-col items-center gap-8">
              {/* Progress ring */}
              <div className="relative grid size-44 place-items-center">
                <svg className="size-44 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" fill="none" strokeWidth="8" className="stroke-primary/10" />
                  <circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="276"
                    strokeDashoffset="62"
                    className="stroke-accent"
                  />
                </svg>
                <div className="absolute text-center">
                  <div className="text-3xl font-semibold tracking-tight text-primary">2040</div>
                  <div className="text-xs text-muted-foreground">target year</div>
                </div>
              </div>

              <div className="grid w-full grid-cols-2 gap-4">
                {visionStats.map((s) => (
                  <div key={s.label} className="flex items-center gap-3 rounded-2xl bg-muted/60 p-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                      <s.icon className="size-5" />
                    </span>
                    <div>
                      <div className="text-lg font-semibold leading-none text-primary">{s.value}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="rounded-[2rem] bg-white p-8 sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow>Our Team</Eyebrow>
            <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              Raising a generation of confident, powerful and godly leaders.
            </h2>
          </div>
          <RevealGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => (
              <div
                key={member.name}
                className="group overflow-hidden rounded-[2rem] border transition-shadow duration-300 hover:shadow-xl"
              >
                <img
                  src={encodeURI(member.image)}
                  alt={member.name}
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="p-5">
                  <h3 className="text-base font-semibold">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
            {/* View entire team card */}
            <Link
              href="#team"
              className="group/card flex flex-col items-start justify-between rounded-[2rem] bg-primary p-6 text-primary-foreground transition-shadow duration-300 hover:shadow-xl"
            >
              <span className="grid size-12 place-items-center rounded-full bg-accent text-accent-foreground transition-transform duration-300 group-hover/card:translate-x-1 group-hover/card:-translate-y-1">
                <ArrowUpRight className="size-6" />
              </span>
              <span className="mt-8 text-lg font-semibold leading-snug">
                View Entire Team
              </span>
            </Link>
          </RevealGroup>
        </section>

        {/* CTA */}
        <section
          id="enrol"
          className="relative overflow-hidden rounded-[2rem] text-center text-primary-foreground"
        >
          <img
            src="/images/gallery/gallery-5.jpeg"
            alt="Harvest International School"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/85" />
          <div className="relative p-10 sm:p-20">
            <Eyebrow className="text-accent">Enrol Your Child</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Harnessing Greatness, Raising Leaders.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/80">
              A Life-Giving Nursery to Secondary International Christian School
              dedicated to harnessing greatness and raising leaders.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="#enrol" className={goldPill}>
                Enrol Your Child
                <ArrowRight className="size-4" />
              </Link>
              <Link href="mailto:admissions@his.ac.ug" className={outlineWhitePill}>
                Apply Now
              </Link>
            </div>
          </div>
        </section>
       </RevealGroup>
      </main>

      {/* Footer */}
      <footer id="contact" className="px-4 pb-5 sm:px-6">
        <div className="mx-auto w-full max-w-[1400px] rounded-[2rem] bg-primary text-primary-foreground">
          <div className="grid gap-10 p-8 text-center sm:grid-cols-2 sm:p-10 sm:text-left lg:grid-cols-4">
            <div className="sm:col-span-2 lg:col-span-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={LOGO} alt="Harvest International School" className="h-11 w-auto" />
              <p className="mt-5 text-sm text-white/75">
                A Life-Giving Nursery to Secondary International Christian School
                dedicated to harnessing greatness and raising leaders.
              </p>
              <div className="mt-5 flex justify-center gap-3 sm:justify-start">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="grid size-9 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-accent hover:text-primary"
                  >
                    <s.icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent">About Us</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {aboutLinks.map((item) => (
                  <li key={item}>
                    <Link href="#about" className="transition-colors hover:text-white">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent">Quick Links</h3>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {navLinks.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-accent">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm text-white/75">
                <li className="flex items-start justify-center gap-2 sm:justify-start">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>
                    Plot 2101, Block 221, Naalya, Kampala, Uganda
                    <br />
                    P.O. Box 70851
                  </span>
                </li>
                <li className="flex items-start justify-center gap-2 sm:justify-start">
                  <Phone className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>
                    +256 200 932 654
                    <br />
                    +256 392 177 871
                  </span>
                </li>
                <li className="flex items-start justify-center gap-2 sm:justify-start">
                  <Mail className="mt-0.5 size-4 shrink-0 text-accent" />
                  <span>
                    info@his.ac.ug
                    <br />
                    admissions@his.ac.ug
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10">
            <div className="flex flex-col items-center justify-between gap-2 px-8 py-6 text-sm text-white/70 sm:flex-row sm:px-10">
              <span>
                © {new Date().getFullYear()} Harvest International School. All rights
                reserved.
              </span>
              <span>
                Website design by{" "}
                <a
                  href="https://www.ferventcreatives.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent transition-colors hover:text-white"
                >
                  Fervent Creative Studios
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
