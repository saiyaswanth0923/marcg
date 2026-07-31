"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Particles() {
  const pointsRef = useRef();

  const particles = useMemo(() => {
    const count = 150;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8;
      positions[i + 1] = (Math.random() - 0.5) * 8;
      positions[i + 2] = (Math.random() - 0.5) * 4 - 2;

      velocities[i] = (Math.random() - 0.5) * 0.02;
      velocities[i + 1] = (Math.random() - 0.5) * 0.02;
      velocities[i + 2] = (Math.random() - 0.5) * 0.01;
    }

    return { positions, velocities, count };
  }, []);

  useFrame(() => {
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array;

      for (let i = 0; i < particles.count * 3; i += 3) {
        positions[i] += particles.velocities[i];
        positions[i + 1] += particles.velocities[i + 1];
        positions[i + 2] += particles.velocities[i + 2];

        // Wrap around
        if (Math.abs(positions[i]) > 4) particles.velocities[i] *= -1;
        if (Math.abs(positions[i + 1]) > 4) particles.velocities[i + 1] *= -1;
        if (Math.abs(positions[i + 2]) > 2) particles.velocities[i + 2] *= -1;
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
