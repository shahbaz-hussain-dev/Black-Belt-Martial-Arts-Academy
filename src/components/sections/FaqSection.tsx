import { Container } from "@/components/ui";
import { FAQS } from "@/constants/data";

// Native <details> keeps the accordion keyboard-accessible with no client JS.
export default function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="py-16">
      <Container className="max-w-3xl">
        <h2 id="faq-heading" className="mb-8 text-primary-black">
          Frequently Asked Questions
        </h2>
        <div className="flex flex-col gap-3">
          {FAQS.map(({ category, question, answer }) => (
            <details key={question} className="group rounded-md bg-white p-4 shadow-sm">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-primary-black">
                <span>
                  <span className="mr-2 text-xs font-normal uppercase tracking-wide text-primary-red">
                    {category}
                  </span>
                  {question}
                </span>
                <span aria-hidden="true" className="text-primary-gold transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-neutral-mediumGray">{answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
