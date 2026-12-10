import type { BeltLevel } from "@/constants/belts";

// Background and text colors per belt. Dark text on light belts, light text on dark belts.
const BELT_STYLES: Record<BeltLevel, string> = {
  White: "bg-white text-neutral-darkGray border border-neutral-darkGray",
  Yellow: "bg-[#FDD835] text-neutral-darkGray",
  Orange: "bg-accent-orange text-neutral-darkGray",
  Green: "bg-accent-green text-neutral-darkGray",
  Blue: "bg-accent-blue text-white",
  Red: "bg-primary-red text-white",
  Black: "bg-primary-black text-white border border-primary-gold",
};

type BadgeProps = {
  belt: BeltLevel;
};

export default function Badge({ belt }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${BELT_STYLES[belt]}`}
    >
      {belt} Belt
    </span>
  );
}
