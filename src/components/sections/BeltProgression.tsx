import { Badge, Container } from "@/components/ui";
import { BELT_PROGRESSION } from "@/constants/data";

export default function BeltProgression() {
  return (
    <section aria-labelledby="belt-progression-heading" className="py-16">
      <Container>
        <h2 id="belt-progression-heading" className="mb-8 text-primary-black">
          Belt Progression
        </h2>
        <div className="overflow-x-auto rounded-md shadow-md">
          <table className="w-full min-w-[640px] border-collapse bg-white text-left text-sm">
            <caption className="sr-only">Belt levels, age groups, duration, frequency and focus</caption>
            <thead className="bg-primary-black text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Belt</th>
                <th scope="col" className="px-4 py-3 font-semibold">Age Group</th>
                <th scope="col" className="px-4 py-3 font-semibold">Duration</th>
                <th scope="col" className="px-4 py-3 font-semibold">Frequency</th>
                <th scope="col" className="px-4 py-3 font-semibold">Focus</th>
              </tr>
            </thead>
            <tbody>
              {BELT_PROGRESSION.map((row) => (
                <tr key={row.belt} className="border-t border-neutral-lightGray">
                  <td className="px-4 py-3">
                    <Badge belt={row.belt} />
                  </td>
                  <td className="px-4 py-3">{row.ageGroup}</td>
                  <td className="px-4 py-3">{row.duration}</td>
                  <td className="px-4 py-3">{row.frequency}</td>
                  <td className="px-4 py-3">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-neutral-mediumGray">
          Durations and frequencies are estimates. Final details are confirmed by the instructor.
        </p>
      </Container>
    </section>
  );
}
