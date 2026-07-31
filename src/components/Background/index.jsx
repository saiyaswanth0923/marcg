"use client";

import { useRef } from "react";
import useDroneAnimation from "./useDroneAnimation";
import "./Background.css";

export default function Background() {
  const droneRef = useRef(null);

  return (
    <div className="background-layer">

      {/* Aurora Glow */}
      <div className="aurora"></div>

      {/* Grid */}
      <div className="grid"></div>

      {/* Clouds */}
      <img
        src="/images/cloud1.png"
        alt=""
        className="cloud cloud1"
      />

      <img
        src="/images/cloud2.png"
        alt=""
        className="cloud cloud2"
      />

      <img
        src="/images/cloud3.png"
        alt=""
        className="cloud cloud3"
      />

      {/* Drone */}
      <img
        ref={droneRef}
        src="/images/drone.png"
        alt="Drone"
        className="drone"
      />

      {/* Floating Particles */}

      <div className="particles">

        {Array.from({ length: 40 }).map((_, index) => (
          <span
            key={index}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 6}s`,
            }}
          />
        ))}

      </div>

    </div>
  );
}