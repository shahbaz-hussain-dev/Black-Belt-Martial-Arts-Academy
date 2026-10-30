// Dummy content from the PRD. Replace TODO values when the client provides real data.

import type { BeltLevel } from "./belts";

export const PROGRAMS = [
  {
    title: "Kids (5-12)",
    description: "Coordination, discipline and fun in a safe, supervised environment.",
  },
  {
    title: "Teens (13-17)",
    description: "Strength, confidence and a clear belt progression with a peer community.",
  },
  {
    title: "Adults (18+)",
    description: "Fitness, self-defense and stress relief, with beginner-friendly batches.",
  },
  {
    title: "Advanced Black Belt",
    description: "Tournament preparation, advanced technique and teaching skills.",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Safety First",
    description: "Trained instructor, safe environment and proper equipment.",
  },
  {
    title: "Proven Method",
    description: "A structured belt system that shows progress at every level.",
  },
  {
    title: "Any Age, Any Fitness",
    description: "Start at any age and any fitness level, and begin whenever you are ready.",
  },
  {
    title: "Transparent Fees",
    description: "Clear pricing with no hidden costs. Fees are confirmed before enrollment.",
  },
] as const;

// TODO: replace with the instructor's real figures.
export const STATS = [
  { value: 15, suffix: "+", label: "Years of experience" },
  { value: 150, suffix: "+", label: "Students trained" },
  { value: 50, suffix: "+", label: "Black belts produced" },
] as const;

// TODO: replace with real student quotes. Do not publish these placeholders.
export const TESTIMONIALS = [
  {
    quote: "[Placeholder testimonial: replace with a real student quote.]",
    name: "[Student name]",
    belt: "Blue" as BeltLevel,
  },
  {
    quote: "[Placeholder testimonial: replace with a real parent review.]",
    name: "[Parent name]",
    belt: "Yellow" as BeltLevel,
  },
  {
    quote: "[Placeholder testimonial: replace with a real adult student quote.]",
    name: "[Student name]",
    belt: "Green" as BeltLevel,
  },
] as const;

// Days, times and capacity are TODO and must come from the client.
export const BELT_PROGRESSION = [
  { belt: "White", ageGroup: "Kids (5-12)", duration: "6 months", frequency: "2x/week", focus: "Foundation" },
  { belt: "Yellow", ageGroup: "Kids (5-12)", duration: "6 months", frequency: "2x/week", focus: "Basics" },
  { belt: "Orange", ageGroup: "All ages", duration: "6-12 months", frequency: "2x/week", focus: "Technique" },
  { belt: "Green", ageGroup: "All ages", duration: "6-12 months", frequency: "2-3x/week", focus: "Strength & kicks" },
  { belt: "Blue", ageGroup: "Teens & adults", duration: "6-12 months", frequency: "2-3x/week", focus: "Sparring" },
  { belt: "Red", ageGroup: "Teens & adults", duration: "6-12 months", frequency: "3x/week", focus: "Advanced forms" },
  { belt: "Black", ageGroup: "Advanced", duration: "12+ months", frequency: "3x/week", focus: "Mastery & teaching" },
] as const;

export type Availability = "Open" | "Limited" | "Full";

export const SCHEDULE = [
  { batch: "Kids 5-8", ageGroup: "Kids", timing: "Evening", days: "Mon, Wed", time: "5:00-6:00 PM", availability: "Open" },
  { batch: "Kids 9-12", ageGroup: "Kids", timing: "Evening", days: "Tue, Thu", time: "5:00-6:00 PM", availability: "Limited" },
  { batch: "Teens 13-17", ageGroup: "Teens", timing: "Evening", days: "Mon, Wed", time: "7:00-8:30 PM", availability: "Open" },
  { batch: "Adults 18+", ageGroup: "Adults", timing: "Evening", days: "Tue, Thu", time: "8:00-9:30 PM", availability: "Open" },
  { batch: "Weekend Family", ageGroup: "All ages", timing: "Weekend", days: "Sat", time: "10:00-11:30 AM", availability: "Full" },
] as const satisfies ReadonlyArray<{
  batch: string;
  ageGroup: string;
  timing: string;
  days: string;
  time: string;
  availability: Availability;
}>;

export const FAQS = [
  {
    category: "Safety",
    question: "Is it safe for a 5-year-old to join?",
    answer:
      "Yes. Our youngest program starts at age 5 and focuses on coordination and discipline, with a trained instructor supervising every class.",
  },
  {
    category: "Learning",
    question: "Can I start at any age or fitness level?",
    answer:
      "Yes. Beginner batches are built for people who are new to training, including adults who are out of shape.",
  },
  {
    category: "Schedule",
    question: "How long does a belt level take?",
    answer:
      "Most belt levels take about 6 to 12 months, depending on attendance and progress.",
  },
  {
    category: "Cost",
    question: "What does it cost?",
    answer:
      "Fees depend on the batch and payment plan. Book a free trial or message us on WhatsApp for the current fee sheet.",
  },
  {
    category: "Commitment",
    question: "Do I have to sign a long contract?",
    answer:
      "Ask about our current enrollment terms when you contact us. We will explain them before you pay anything.",
  },
  {
    category: "Learning",
    question: "What do I need to bring to the first class?",
    answer:
      "Comfortable workout clothes and water. Uniforms can be arranged after you enroll.",
  },
] as const;
