import type { Metadata } from "next";
import { Container } from "@/components/ui";
import EnrollmentForm from "@/components/forms/EnrollmentForm";

export const metadata: Metadata = {
  title: "Enroll Now",
  description: "Complete your enrollment for martial arts classes at the academy.",
};

export default function EnrollPage() {
  return (
    <>
      <section className="bg-primary-black py-16 text-center text-white">
        <Container>
          <h1 className="mb-4 text-white">Enroll Now</h1>
          <p className="mx-auto max-w-xl text-lg text-neutral-lightGray">
            Fill in the form and the academy will confirm your batch and payment details.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container className="max-w-2xl">
          <EnrollmentForm />
        </Container>
      </section>
    </>
  );
}
