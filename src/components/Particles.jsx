"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Particles() {
  const pointsRef = useRef();

  const particles = useMemo(() => {
    const count = 150;
    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = ((i * 17) % 800) / 100 - 4;
      positions[i + 1] = ((i * 31) % 800) / 100 - 4;
      positions[i + 2] = ((i * 47) % 400) / 100 - 2;
    }

    return { positions, count };
  }, []);

  useFrame(() => {
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array;

      for (let i = 0; i < particles.count * 3; i += 3) {
        positions[i] = positions[i] > 4 ? -4 : positions[i] + 0.003;
        positions[i + 1] = positions[i + 1] > 4 ? -4 : positions[i + 1] + 0.002;
        positions[i + 2] = positions[i + 2] > 2 ? -2 : positions[i + 2] + 0.001;
      }

      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particles.count}
          array={particles.positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        color="#00d4ff"
        sizeAttenuation
        transparent
        opacity={0.6}
      />
    </points>
  );
}
