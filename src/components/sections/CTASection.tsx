import { Container } from "@/components/ui";
import Reveal from "@/components/common/Reveal";
import { siteConfig } from "@/config/site.config";
import FreeTrialButton from "@/components/forms/FreeTrialButton";

export default function CTASection() {
  return (
    <section className="bg-burnt-orange py-20 text-white">
      <Reveal>
        <Container className="text-center">
          <h2 className="mb-4 text-white">Start Your Journey to Black Belt</h2>
          <p className="mx-auto mb-8 max-w-xl text-lg">
            Book a free trial class and see whether our academy is the right fit for you.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <FreeTrialButton variant="secondary" className="w-full sm:w-auto" />
            <a
              href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, "")}`}
              className="inline-flex min-h-12 w-full items-center justify-center rounded-md border-2 border-white px-6 py-3 font-semibold text-white hover:bg-white hover:text-burnt-orange sm:w-auto"
            >
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
