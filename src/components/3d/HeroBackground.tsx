"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// three.js is large, so it loads only in the browser and after the first paint.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

// Renders nothing when WebGL is missing or the user prefers reduced motion.
// The gradient background in HeroSection covers both cases.
export default function HeroBackground() {
  const reduceMotion = useReducedMotion();
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    setWebgl(supportsWebGL());
  }, []);

  if (!webgl || reduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70">
      <HeroScene />
    </div>
  );
}
