import { Container } from "@/components/ui";
import Reveal from "@/components/common/Reveal";
import { WHY_CHOOSE_US } from "@/constants/data";

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16">
      <Container>
        <h2 className="mb-10 text-center text-primary-black">Why Choose Us</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {WHY_CHOOSE_US.map(({ title, description }, index) => (
            <Reveal key={title} delay={index * 0.1}>
              <div className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="mt-1 h-10 w-1 shrink-0 rounded-full bg-primary-gold"
                />
                <div>
                  <h3 className="mb-1 text-primary-black">{title}</h3>
                  <p className="text-neutral-mediumGray">{description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
