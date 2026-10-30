import type { Metadata } from "next";
import { Container } from "@/components/ui";
import ScheduleGrid from "@/components/sections/ScheduleGrid";
import CTASection from "@/components/sections/CTASection";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "Class Schedule",
  description: "Weekly class timings for kids, teens and adults, with batch availability.",
};

export default function SchedulePage() {
  return (
    <>
      <section className="bg-primary-black py-16 text-center text-white">
        <Container>
          <h1 className="mb-4 text-white">Class Schedule</h1>
          <p className="mx-auto max-w-xl text-lg text-neutral-lightGray">
            Pick a batch that fits your week. Availability updates are shared on WhatsApp.
          </p>
        </Container>
      </section>

      <ScheduleGrid />

      <section className="pb-16">
        <Container>
          <h2 className="mb-4 text-primary-black">Location</h2>
          <p className="text-neutral-mediumGray">{siteConfig.address}</p>
          {/* TODO: embed the Google Map (static embed) once the address is confirmed. */}
        </Container>
      </section>

      <CTASection />
    </>
  );
}
