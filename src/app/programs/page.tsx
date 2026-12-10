import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui";
import FreeTrialButton from "@/components/forms/FreeTrialButton";
import ProgramCards from "@/components/sections/ProgramCards";
import BeltProgression from "@/components/sections/BeltProgression";
import ScheduleGrid from "@/components/sections/ScheduleGrid";
import FaqSection from "@/components/sections/FaqSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Programs & Classes",
  description:
    "Explore kids, teen, adult and advanced martial arts programs, with a clear belt progression from white to black.",
};

export default function ProgramsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary-black text-white">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/images/martial-arts-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
        </div>
        <Container className="grid min-h-[390px] items-center gap-8 py-20 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-primary-gold">Train for your next step</p>
            <h1 className="mb-5 text-4xl font-bold leading-tight text-white md:text-6xl">Programs &amp; Classes</h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/80">
              Find a class that fits your age and goals, then build skills one belt at a time.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <FreeTrialButton className="w-full sm:w-auto" />
              <Link href="/schedule" className="inline-flex h-12 items-center justify-center border border-white/60 px-6 font-semibold text-white transition-colors hover:border-primary-gold hover:text-primary-gold">
                View class schedule
              </Link>
            </div>
          </div>
          <div className="hidden justify-self-end rounded-xl border border-white/15 bg-black/45 p-7 backdrop-blur-sm md:block">
            <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-primary-gold">Training for every stage</p>
            <ul className="space-y-4 text-white/90">
              {["Kids", "Teens", "Adults", "Advanced students"].map((group, index) => (
                <li key={group} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-gold text-xs font-bold text-primary-black">0{index + 1}</span>
                  {group}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-warm-cream py-20">
        <Container>
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-primary-red">Choose your program</p>
            <h2 className="mb-4 text-4xl font-bold text-primary-black md:text-5xl">A class for your goals</h2>
            <p className="mx-auto max-w-2xl text-neutral-mediumGray">
              Start with the right group and grow through consistent practice, guidance, and belt progression.
            </p>
          </div>

          <ProgramCards />
        </Container>
      </section>

      <div className="bg-white py-8">
        <BeltProgression />
      </div>

      <div className="bg-warm-cream" id="schedule">
        <ScheduleGrid />
      </div>

      <FaqSection />
      <CTASection />
    </>
  );
}
