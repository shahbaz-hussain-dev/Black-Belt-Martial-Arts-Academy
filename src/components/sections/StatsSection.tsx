import { Container } from "@/components/ui";
import Reveal from "@/components/common/Reveal";
import CountUp from "@/components/common/CountUp";
import { STATS } from "@/constants/data";

export default function StatsSection() {
  return (
    <section className="py-20 bg-warm-cream">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map(({ value, suffix, label }, index) => (
            <Reveal key={label} delay={index * 0.1}>
              <div>
                <p className="font-heading text-5xl md:text-6xl font-bold text-primary-gold mb-2">
                  <CountUp value={value} suffix={suffix} />
                </p>
                <p className="text-sm md:text-base text-primary-black font-semibold">{label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
