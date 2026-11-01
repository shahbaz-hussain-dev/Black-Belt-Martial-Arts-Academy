import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import ProgramsOverview from "@/components/sections/ProgramsOverview";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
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

      {/* Warm cream background section */}
      <div className="bg-warm-cream">
        <StatsSection />
      </div>

      {/* Black background section */}
      <div className="bg-primary-black">
        <TestimonialSlider />
      </div>

      {/* Burnt orange CTA section */}
      <div className="bg-burnt-orange">
        <CTASection />
      </div>
    </>
  );
}
