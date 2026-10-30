import type { Metadata } from "next";
import { Container } from "@/components/ui";
import FaqSection from "@/components/sections/FaqSection";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about safety, cost, schedule, learning and commitment at the academy.",
};

export default function FaqPage() {
  return (
    <>
      <section className="bg-primary-black py-16 text-center text-white">
        <Container>
          <h1 className="mb-4 text-white">Frequently Asked Questions</h1>
          <p className="mx-auto max-w-xl text-lg text-neutral-lightGray">
            Still have a question? Message us on WhatsApp and we will reply.
          </p>
        </Container>
      </section>

      <FaqSection />
      <CTASection />
    </>
  );
}
