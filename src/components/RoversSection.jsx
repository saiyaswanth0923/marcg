
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Link from "next/link";

import rovers from "@/data/rover";

import "./RoversSection.css";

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

      {/* =====================================================
          SECTION HEADER
      ===================================================== */}
      <div className="section-header">

        <h2 className="section-title">
          Autonomous Rover Solutions
        </h2>

        <p className="section-subtitle">
          Advanced unmanned ground vehicles engineered for defence,
          solar maintenance, agriculture, industrial automation,
          surveillance, and hazardous-environment operations.
        </p>

      </div>

      {/* =====================================================
          ROVERS GRID
      ===================================================== */}
      <div className="rovers-grid">

        {rovers.map((rover, index) => (
          <article
            key={rover.id}
            className="rover-card"
            ref={(el) => (cardRefs.current[index] = el)}
          >

            {/* =====================================================
                BACKGROUND IMAGE
            ===================================================== */}
            <div className="rover-image-panel">

              <Image
                src={rover.heroImage}
                alt={rover.title}
                className="rover-image"
                width={800}
                height={500}
              />

            </div>

            {/* =====================================================
                CONTENT OVERLAY
            ===================================================== */}
            <div className="rover-content">

              <h3 className="rover-title">
                {rover.title}
              </h3>

              <Link
                href={`/rover/${rover.id}`}
                className="rover-btn-link"
              >

                <button
                  className="rover-btn"
                  type="button"
                >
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

