import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import EventsSection from "@/components/sections/EventsSection";
import ProgramsOverview from "@/components/sections/ProgramsOverview";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import StudentStoriesSection from "@/components/sections/StudentStoriesSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Martial Arts Academy in Islamabad & Rawalpindi",
  description:
    "Train from white belt to black belt with a trained instructor. Kids, teens and adult classes in Islamabad and Rawalpindi. Book a free trial.",
};

export default function Home() {
  return (
    <>
      {/* Full-screen hero */}
      <HeroSection />

      {/* Warm cream background sections */}
      <div className="bg-warm-cream">
        <ProgramsOverview />
      </div>

      {/* Black background section */}
      <div className="bg-primary-black">
        <WhyChooseUs />
      </div>

      {/* Events section */}
      <EventsSection />

      {/* Black background section */}
      <div className="bg-primary-black">
        <StudentStoriesSection />
      </div>

      {/* Black CTA section */}
      <CTASection />
    </>
  );
}
