"use client";

import Image from "next/image";

const logos = [
  "/images/Indian_Army_Insignia_circular.png",
  "/images/indian navy.jpg",
  "/images/Greenko.png",
  "/images/VIZAG-STEEL.jpg",
  "/images/Indian_Navy_crest.svg.png",
  "/images/Vizag airport.jpg",
];

export default function LogoCarousel() {
  return (
    <section className="logo-section">
      <div className="container">
        <h2>Industries We Serve</h2>

        <div className="logo-slider">
          <div className="logo-track">
            {[...logos, ...logos].map((logo, index) => (
              <div className="logo-item" key={index}>
                <Image src={logo} alt="Industry Logo" width={160} height={80} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}