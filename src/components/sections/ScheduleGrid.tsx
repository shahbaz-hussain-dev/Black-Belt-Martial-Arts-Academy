"use client";

import { useState } from "react";
import { Container, Select } from "@/components/ui";
import { FormField } from "@/components/ui/Form";
import { SCHEDULE, type Availability } from "@/constants/data";
import { getWhatsAppLink } from "@/utils/whatsapp";

const AVAILABILITY_STYLES: Record<Availability, string> = {
  Open: "bg-accent-green text-neutral-darkGray",
  Limited: "bg-accent-orange text-neutral-darkGray",
  Full: "bg-neutral-mediumGray text-white",
};

const AGE_FILTERS = ["All", "Kids", "Teens", "Adults"] as const;

export default function ScheduleGrid() {
  const [ageFilter, setAgeFilter] = useState<(typeof AGE_FILTERS)[number]>("All");

  const visibleBatches = SCHEDULE.filter(
    (batch) => ageFilter === "All" || batch.ageGroup === ageFilter || batch.ageGroup === "All ages",
  );

  return (
    <section aria-labelledby="schedule-heading" className="py-16">
      <Container>
        <h2 id="schedule-heading" className="mb-6 text-primary-black">
          Weekly Schedule
        </h2>

        <div className="mb-6 max-w-xs">
          <FormField label="Filter by age group">
            {(id) => (
              <Select id={id} value={ageFilter} onChange={(event) => setAgeFilter(event.target.value as typeof ageFilter)}>
                {AGE_FILTERS.map((filter) => (
                  <option key={filter} value={filter}>
                    {filter}
                  </option>
                ))}
              </Select>
            )}
          </FormField>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleBatches.map((batch) => (
            <article key={batch.batch} className="flex flex-col justify-between rounded-md bg-white p-6 shadow-md">
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h3 className="text-primary-black">{batch.batch}</h3>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${AVAILABILITY_STYLES[batch.availability]}`}>
                    {batch.availability}
                  </span>
                </div>
                <p className="text-neutral-mediumGray">
                  {batch.days} &middot; {batch.time}
                </p>
                <p className="text-sm text-neutral-mediumGray">{batch.timing} batch</p>
              </div>
              <a
                href={getWhatsAppLink(`Hi, I want to ask about the ${batch.batch} batch`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-12 items-center justify-center rounded-md border-2 border-primary-gold px-4 font-semibold text-primary-black hover:bg-primary-black hover:text-white"
              >
                Ask About Timing
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
