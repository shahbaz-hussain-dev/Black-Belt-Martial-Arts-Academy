import { Container } from "@/components/ui";
import { siteConfig } from "@/config/site.config";
import FreeTrialButton from "@/components/forms/FreeTrialButton";

export default function CTASection() {
  return (
    <section className="bg-warm-cream py-20 text-white">
      <Container className="text-center">
        <h2 className="mb-4 text-5xl font-bold">Start Your Journey to Black Belt</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg font-semibold text-primary-gold">
          Book a free trial class and see whether our academy is the right fit for you.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <FreeTrialButton variant="primary" className="w-full sm:w-auto" />
          <a
            href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, "")}`}
            className="inline-flex h-12 w-full items-center justify-center rounded-none bg-primary-gold px-6 font-semibold text-primary-black transition-colors duration-200 hover:bg-primary-red hover:text-white sm:w-auto"
          >
            Call {siteConfig.phoneDisplay}
          </a>
        </div>
      </Container>
    </section>
  );
}
