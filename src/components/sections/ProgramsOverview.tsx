import Link from "next/link";
import { Card, Container } from "@/components/ui";
import Reveal from "@/components/common/Reveal";
import { PROGRAMS } from "@/constants/data";

export default function ProgramsOverview() {
  return (
    <section className="bg-warm-cream py-20">
      <Container>
        <h2 className="mb-12 text-center text-primary-black text-4xl font-bold">Our Programs</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRAMS.map(({ title, description }, index) => (
            <Reveal key={title} delay={index * 0.1} className="h-full">
              <Card title={title} description={description}>
                <Link href="/programs" className="font-semibold text-primary-red hover:underline">
                  View details
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
