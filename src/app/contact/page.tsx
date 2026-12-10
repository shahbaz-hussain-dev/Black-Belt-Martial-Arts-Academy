import type { Metadata } from "next";
import { Container } from "@/components/ui";
import ContactForm from "@/components/forms/ContactForm";
import { siteConfig } from "@/config/site.config";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send us a message or call to ask about classes, timings and free trials.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary-black py-16 text-center text-white">
        <Container>
          <h1 className="mb-4 text-white">Contact Us</h1>
          <p className="mx-auto max-w-xl text-lg text-neutral-lightGray">
            Call {siteConfig.phoneDisplay} or send a message below.
          </p>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-8 md:grid-cols-2">
          <ContactForm />
          <div className="text-neutral-mediumGray">
            <h2 className="mb-4 text-primary-black">Visit Us</h2>
            <p>{siteConfig.address}</p>
            <p className="mt-2">Hours: {siteConfig.operatingHours}</p>
            <p className="mt-2">Email: {siteConfig.email}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
