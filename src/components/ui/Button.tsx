"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = Omit<HTMLMotionProps<"button">, "children"> & {
  variant?: ButtonVariant;
  children: React.ReactNode;
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-primary-gold text-primary-black hover:bg-primary-red hover:text-white",
  secondary:
    "bg-primary-black text-white border-2 border-primary-gold hover:bg-primary-gold hover:text-primary-black",
  ghost:
    "bg-transparent text-primary-gold border-2 border-primary-gold hover:bg-primary-gold hover:text-primary-black",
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
      className={`inline-flex h-12 items-center justify-center rounded-none px-6 font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
