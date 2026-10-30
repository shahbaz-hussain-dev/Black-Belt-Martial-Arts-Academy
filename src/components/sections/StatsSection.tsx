import { Container } from "@/components/ui";
import Reveal from "@/components/common/Reveal";
import CountUp from "@/components/common/CountUp";
import { STATS } from "@/constants/data";

export default function StatsSection() {
  return (
    <section className="bg-primary-black py-12 text-white">
      <Container className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
        {STATS.map(({ value, suffix, label }, index) => (
          <Reveal key={label} delay={index * 0.1}>
            <p className="font-heading text-4xl font-bold text-primary-gold">
              <CountUp value={value} suffix={suffix} />
            </p>
            <p className="mt-2 text-sm text-neutral-lightGray">{label}</p>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
