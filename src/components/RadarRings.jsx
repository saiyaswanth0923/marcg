"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function RadarRings() {
  const groupRef = useRef();

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += 0.001;
    }
  });

  return (
    <group ref={groupRef}>
      {[1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} position={[0, 0, -0.5]}>
          <circleGeometry args={[i * 0.4, 64]} />
          <meshBasicMaterial
            color="#00d4ff"
            transparent
            opacity={Math.max(0.1, 0.5 - i * 0.1)}
            wireframe
          />
        </mesh>
      ))}

      {/* Scan line */}
      <lineSegments position={[0, 0, -0.5]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([0, 0, 0, 2, 0, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#00ff88" linewidth={2} />
      </lineSegments>

      {/* Cross */}
      <line position={[0, 0, -0.5]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={4}
            array={new Float32Array([-2, 0, 0, 2, 0, 0, 0, -2, 0, 0, 2, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#00d4ff" linewidth={1} opacity={0.3} />
      </line>
    </group>
  );
}
