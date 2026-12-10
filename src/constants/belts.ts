export const BELT_LEVELS = [
  "White",
  "Yellow",
  "Orange",
  "Green",
  "Blue",
  "Red",
  "Black",
] as const;

export type BeltLevel = (typeof BELT_LEVELS)[number];
