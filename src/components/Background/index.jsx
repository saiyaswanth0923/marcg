"use client";

import { useMemo, useRef } from "react";
import Image from "next/image";
import useDroneAnimation from "./useDroneAnimation";
import "./Background.css";

export default function Background() {
  const droneRef = useRef(null);
  const particleStyles = useMemo(
    () =>
      Array.from({ length: 40 }, (_, index) => ({
        left: `${(index * 37) % 100}%`,
        top: `${(index * 61) % 100}%`,
        animationDelay: `${(index * 3) % 8}s`,
        animationDuration: `${6 + ((index * 5) % 6)}s`,
      })),
    []
  );

  return (
    <div className="background-layer">

      {/* Aurora Glow */}
      <div className="aurora"></div>

      {/* Grid */}
      <div className="grid"></div>

      {/* Clouds */}
      <Image
        src="/images/cloud1.png"
        alt=""
        className="cloud cloud1"
        width={600}
        height={300}
      />

      <Image
        src="/images/cloud2.png"
        alt=""
        className="cloud cloud2"
        width={600}
        height={300}
      />

      <Image
        src="/images/cloud3.png"
        alt=""
        className="cloud cloud3"
        width={600}
        height={300}
      />

      {/* Drone */}
      <Image
        ref={droneRef}
        src="/images/drone.png"
        alt="Drone"
        className="drone"
        width={400}
        height={250}
      />

      {/* Floating Particles */}

      <div className="particles">

        {particleStyles.map((style, index) => (
          <span
            key={index}
            className="particle"
            style={style}
          />
        ))}

      </div>

    </div>
  );
}