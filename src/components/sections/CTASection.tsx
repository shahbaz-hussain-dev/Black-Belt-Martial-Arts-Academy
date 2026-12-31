import { FaPhoneAlt } from "react-icons/fa";
import { Container } from "@/components/ui";
import { siteConfig } from "@/config/site.config";
import FreeTrialButton from "@/components/forms/FreeTrialButton";

export default function CTASection() {
  return (
    <section className="bg-[#101112] py-10 text-white md:py-14">
      <Container>
        <div className="flex flex-col gap-6 rounded-xl border-2 border-primary-gold/50 bg-white/[0.025] p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <h2 className="mb-2 text-2xl font-bold text-white md:text-3xl">
              Ready to Start Your Martial Arts Journey?
            </h2>
            <p className="text-primary-gold">Join our community in Islamabad &amp; Rawalpindi today.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <FreeTrialButton label="Book Free Trial" className="rounded-lg whitespace-nowrap" />
            <a
              href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, "")}`}
              className="inline-flex h-12 items-center justify-center gap-3 rounded-lg border border-primary-gold px-5 font-semibold text-white transition-colors hover:bg-primary-gold hover:text-primary-black"
            >
              <FaPhoneAlt className="text-primary-gold" aria-hidden="true" />
              Call {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
