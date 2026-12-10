import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaMapMarkerAlt, FaRegClock, FaChild, FaUserFriends, FaDumbbell } from "react-icons/fa";
import { Container } from "@/components/ui";
import ScheduleGrid from "@/components/sections/ScheduleGrid";
import CTASection from "@/components/sections/CTASection";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "Class Schedule",
  description: "Explore weekly martial arts class timings for kids, teens, and adults.",
};

const GROUPS = [
  { label: "Kids", Icon: FaChild },
  { label: "Teens", Icon: FaUserFriends },
  { label: "Adults", Icon: FaDumbbell },
];

export default function SchedulePage() {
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
            className="object-cover object-center opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/45" />
        </div>
        <Container className="grid min-h-[330px] items-center gap-8 py-16 md:grid-cols-[1fr_auto] md:py-20">
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-primary-gold">Plan your training</p>
            <h1 className="mb-5 text-4xl font-bold leading-tight text-white md:text-6xl">Class Schedule</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-white/80">
              Browse the weekly batches and filter by age group. Ask us to confirm current availability before you visit.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:max-w-[240px]">
            {GROUPS.map(({ label, Icon }) => (
              <span key={label} className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-2 text-sm font-semibold text-white">
                <Icon aria-hidden="true" className="text-primary-gold" />{label}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <div className="bg-warm-cream">
        <ScheduleGrid />
      </div>

      <section className="bg-white py-16">
        <Container className="grid gap-6 md:grid-cols-2">
          <article className="flex gap-5 rounded-xl border border-neutral-lightGray bg-white p-7 shadow-sm md:p-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-gold/15 text-xl text-primary-black">
              <FaMapMarkerAlt aria-hidden="true" />
            </span>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-primary-black">Training locations</h2>
              <div className="mb-3 flex flex-wrap gap-2">
                {siteConfig.locations.map((location) => (
                  <span key={location} className="rounded-full bg-warm-cream px-3 py-1 text-sm font-semibold text-primary-black">{location}</span>
                ))}
              </div>
              <p className="text-sm leading-relaxed text-neutral-mediumGray">Contact us to confirm the current venue and get directions before your first class.</p>
            </div>
          </article>

          <article className="flex gap-5 rounded-xl border border-neutral-lightGray bg-white p-7 shadow-sm md:p-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-gold/15 text-xl text-primary-black">
              <FaRegClock aria-hidden="true" />
            </span>
            <div>
              <h2 className="mb-2 text-2xl font-bold text-primary-black">Before you visit</h2>
              <p className="mb-4 text-sm leading-relaxed text-neutral-mediumGray">Batch times and open places can change. Check the schedule with the academy so we can help you choose a suitable class.</p>
              <Link href="/contact" className="font-semibold text-primary-red transition-colors hover:text-primary-black">Contact the academy →</Link>
            </div>
          </article>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
