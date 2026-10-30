import type { Metadata } from "next";
import Link from "next/link";
import { Card, Container } from "@/components/ui";
import BeltProgression from "@/components/sections/BeltProgression";
import ScheduleGrid from "@/components/sections/ScheduleGrid";
import FaqSection from "@/components/sections/FaqSection";
import CTASection from "@/components/sections/CTASection";
import { PROGRAMS } from "@/constants/data";

export const metadata: Metadata = {
  title: "Programs & Classes",
  description:
    "Kids, teens, adult and advanced martial arts programs, with belt levels from white to black.",
};

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-primary-black py-16 text-center text-white">
        <Container>
          <h1 className="mb-4 text-white">Programs &amp; Classes</h1>
          <p className="mx-auto max-w-xl text-lg text-neutral-lightGray">
            Find the right program for your age and goals, then follow a clear path to black belt.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROGRAMS.map(({ title, description }) => (
              <Card key={title} title={title} description={description} />
            ))}
          </div>
        </Container>
      </section>

      <BeltProgression />
      <section className="pb-4 text-center">
        <Container>
          <Link href="/enroll" className="inline-flex min-h-12 items-center font-semibold text-primary-red hover:underline">
            Ready to enroll? Start the enrollment form
          </Link>
        </Container>
      </section>
      <ScheduleGrid />
      <FaqSection />
      <CTASection />
    </>
  );
}
