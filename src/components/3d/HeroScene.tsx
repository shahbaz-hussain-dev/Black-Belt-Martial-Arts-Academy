"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import BeltModel from "./BeltModel";

// Lighting values come from DESIGN_SYSTEM.md section 10.
export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <spotLight position={[-4, 2, 3]} color="#D4AF37" intensity={0.8} />
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.6}>
        <BeltModel />
      </Float>
      <Sparkles count={60} scale={8} size={2} speed={0.3} color="#D4AF37" />
    </Canvas>
  );
}
