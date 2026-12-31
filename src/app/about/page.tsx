import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaBullseye, FaHeart, FaGraduationCap, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import { Container } from "@/components/ui";
import CTASection from "@/components/sections/CTASection";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "About Universal Martial Arts & Fitness Center",
  description: "Learn about the academy's approach to Taekwondo training, personal growth, and belt progression.",
};

const VALUES = [
  {
    title: "Purposeful Practice",
    description: "Build technique and fitness through steady practice, clear goals, and a structured belt pathway.",
    Icon: FaBullseye,
  },
  {
    title: "Respect & Confidence",
    description: "Martial arts training encourages focus, respect for others, and confidence that grows with effort.",
    Icon: FaHeart,
  },
  {
    title: "A Place to Begin",
    description: "Kids, teens, and adults can explore training, including people who are new to martial arts.",
    Icon: FaGraduationCap,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-primary-black text-white">
        <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-primary-gold">About the academy</p>
            <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl">Strong skills. Stronger character.</h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/75">
              Universal Martial Arts & Fitness Center helps students build Taekwondo skills through discipline, respect, and consistent progress.
            </p>
            <Link href="/programs" className="inline-flex h-12 items-center gap-3 bg-primary-gold px-6 font-semibold text-primary-black transition-colors hover:bg-primary-red hover:text-white">
              Explore our programs <FaArrowRight aria-hidden="true" />
            </Link>
          </div>
          <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-white/10 sm:min-h-[380px]">
            <Image
              src="/images/martial-arts-hero.jpg"
              alt="Taekwondo student practicing a martial arts stance"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <p className="absolute bottom-5 left-5 text-sm font-semibold uppercase tracking-widest text-white">Discipline in every step</p>
          </div>
        </Container>
      </section>

      <section className="bg-warm-cream py-20">
        <Container className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-red">Our approach</p>
            <h2 className="text-4xl font-bold leading-tight text-primary-black md:text-5xl">Training for progress on and off the mat</h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-neutral-mediumGray md:text-lg">
            <p>
              Martial arts is more than learning techniques. Regular practice gives students a way to work on fitness, focus, self-control, and resilience.
            </p>
            <p>
              Classes are organized by age and experience, with a belt progression that helps students understand what they are working toward next.
            </p>
            <p>
              Whether a student is taking a first class or continuing advanced training, the aim is to make progress through consistent effort and respect for the learning process.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-20">
        <Container>
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-red">What guides us</p>
            <h2 className="text-4xl font-bold text-primary-black md:text-5xl">A thoughtful way to train</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {VALUES.map(({ title, description, Icon }, index) => (
              <article key={title} className="rounded-xl border border-neutral-lightGray bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg md:p-8">
                <span className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-primary-gold/15 text-2xl text-primary-black">
                  <Icon aria-hidden="true" />
                </span>
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary-red">0{index + 1}</p>
                <h3 className="mb-3 text-2xl font-bold text-primary-black">{title}</h3>
                <p className="leading-relaxed text-neutral-mediumGray">{description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-primary-black py-16 text-white">
        <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-gold">Where to find us</p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">Training in your community</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {siteConfig.locations.map((location) => (
              <span key={location} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 font-semibold">
                <FaMapMarkerAlt className="text-primary-gold" aria-hidden="true" />{location}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
