
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import "./RoversSection.css";

const rovers = [
  {
    title: "ANTI TANK MINE ROVER",
    image: "/images/anti-tankmine.png",
    link: "/rover/anti-tank-mine-rover",
  },
  {
    title: "SOLAR PANEL CLEANING ROVER",
    image: "/images/solar-pannel.png",
    link: "/rover/solar-panel-cleaning-rover",
  },
  {
    title: "GRASS CUTTING ROVER",
    image: "/images/grass-cutting.png",
    link: "/rover/grass-cutting-rover",
  },
  {
    title: "WATER SPRAYING ROVER",
    image: "/images/water-spraying.png",
    link: "/rover/water-spraying-rover",
  },
  {
    title: "PADDY INSTALLATION ROVER",
    image: "/images/paddy-installation.png",
    link: "/rover/paddy-installation-rover",
  },
  {
    title: "PADDY CUTTING ROVER",
    image: "/images/paddy-cutting.png",
    link: "/rover/paddy-cutting-rover",
  },
];

export default function RoversSection() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show-popup");
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="rovers-section">
      <div className="rovers-grid">
        {rovers.map((rover, index) => (
          <article
            className="rover-card"
            key={index}
            ref={(el) => (cardRefs.current[index] = el)}
          >
            {/* Full background image */}
            <div className="rover-image-panel">
              <Image
                src={rover.image}
                alt={rover.title}
                className="rover-image"
                loading="lazy"
                width={800}
                height={500}
              />
            </div>

            {/* Overlay content */}
            <div className="rover-content">
              <h3 className="rover-title">
                {rover.title}
              </h3>

              <Link
                href={rover.link}
                className="rover-btn-link"
              >
                <button className="rover-btn" type="button">
                  Learn More
                </button>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

