import type { Metadata } from "next";
import { Container } from "@/components/ui";
import CTASection from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "About the Instructor",
  description: "Credentials, experience and teaching philosophy of the academy's instructor.",
};

// TODO: replace the placeholders on this page with the instructor's real bio, photo and credentials.
export default function AboutPage() {
  return (
    <>
      <section className="bg-primary-black py-16 text-center text-white">
        <Container>
          <h1 className="mb-4 text-white">About the Instructor</h1>
          <p className="mx-auto max-w-xl text-lg text-neutral-lightGray">
            [INSTRUCTOR_NAME] &middot; [INSTRUCTOR_BELT_RANK]
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="mb-4 text-primary-black">Teaching Philosophy</h2>
            <p className="mb-4 text-neutral-mediumGray">
              [INSTRUCTOR_BIO: a short story about the path to black belt and how the academy trains students.]
            </p>
            <h3 className="mb-2 text-primary-black">Certifications &amp; Awards</h3>
            <ul className="list-disc pl-6 text-neutral-mediumGray">
              <li>[INSTRUCTOR_CERTIFICATIONS]</li>
            </ul>
          </div>

          <aside className="rounded-md bg-neutral-lightGray p-6 text-center">
            <p className="font-heading text-4xl font-bold text-primary-red">[YEARS_EXPERIENCE]+</p>
            <p className="mb-6 text-sm text-neutral-mediumGray">Years of experience</p>
            <p className="font-heading text-4xl font-bold text-primary-red">[TOTAL_STUDENTS]+</p>
            <p className="text-sm text-neutral-mediumGray">Students trained</p>
          </aside>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
