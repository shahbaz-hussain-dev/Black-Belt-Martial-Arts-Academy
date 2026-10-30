"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  variant?: ButtonVariant;
  children: React.ReactNode;
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent-greenDark text-white hover:bg-accent-greenDarkHover hover:shadow-lg disabled:bg-neutral-mediumGray",
  secondary:
    "bg-primary-black text-white border-2 border-primary-gold hover:bg-neutral-darkGray hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]",
};

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className={`inline-flex min-h-12 items-center justify-center rounded-md px-6 py-3 text-base font-semibold transition-colors duration-normal disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
