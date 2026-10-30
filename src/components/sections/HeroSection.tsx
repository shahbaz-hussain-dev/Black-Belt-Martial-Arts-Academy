import { Container } from "@/components/ui";
import { siteConfig } from "@/config/site.config";
import FreeTrialButton from "@/components/forms/FreeTrialButton";
import AnimatedHeadline from "@/components/common/AnimatedHeadline";
import HeroBackground from "@/components/3d/HeroBackground";

// The gradient is the base layer. The 3D belt sits on top when WebGL is available.
export default function HeroSection() {
  return (
    <section className="relative flex min-h-[400px] items-center overflow-hidden bg-gradient-to-br from-primary-black via-neutral-darkGray to-primary-red md:min-h-[500px]">
      <HeroBackground />
      <Container className="relative py-16 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary-gold">
          {siteConfig.locations.join(" | ")}
        </p>
        <AnimatedHeadline text={siteConfig.name} className="mb-4 text-white" />
        <p className="mx-auto mb-8 max-w-xl text-lg text-neutral-lightGray">
          From White Belt to Black Belt: master discipline, strength and confidence.
        </p>
        <FreeTrialButton />
      </Container>
    </section>
  );
}
