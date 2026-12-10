"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

// Procedural stand-in for the belt. Swap for a real GLB from public/models once the client provides one.
export default function BeltModel() {
  const beltRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (beltRef.current) beltRef.current.rotation.y += delta * 0.4;
  });

  return (
    <group rotation={[Math.PI / 2.4, 0, 0]}>
      <mesh ref={beltRef} scale={[1, 1, 0.35]}>
        <torusGeometry args={[1.6, 0.5, 32, 96]} />
        <meshStandardMaterial color="#1A1A1A" metalness={0.3} roughness={0.6} />
      </mesh>
      <mesh scale={[1, 1, 0.4]}>
        <torusGeometry args={[1.6, 0.14, 24, 96]} />
        <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
  );
}
