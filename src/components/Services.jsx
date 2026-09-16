"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import droneServices from "@/data/services";
import roverServices from "@/data/roverServices";
import engineeringServices from "@/data/engineeringServices";

import "./Services.css";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const rowsRef = useRef([]);
  const [activeCategory, setActiveCategory] = useState("drone");

  // Select services based on active category
  const services =
    activeCategory === "drone"
      ? droneServices
      : activeCategory === "rover"
      ? roverServices
      : engineeringServices;

  useEffect(() => {
    // Clear old ScrollTriggers
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

    rowsRef.current.forEach((row) => {
      if (!row) return;

      const image = row.querySelector(".service-image");
      const content = row.querySelector(".service-content");

      const reverse = row.classList.contains("reverse");

      // Image Animation
      gsap.fromTo(
        image,
        {
          x: reverse ? -150 : 150,
          opacity: 0,
          scale: 0.9,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 1.3,
          ease: "power4.out",
          scrollTrigger: {
            trigger: row,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Content Animation
      gsap.fromTo(
        content,
        {
          x: reverse ? 150 : -150,
          opacity: 0,
        },
        {
          x: 0,
          opacity: 1,
          duration: 1.3,
          ease: "power4.out",
          scrollTrigger: {
            trigger: row,
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [services]);

  return (
    <section id="services" className="services-section">
      <div className="container">

        {/* =====================================================
            SECTION TITLE
        ===================================================== */}
        <h2 className="section-title">Our Services</h2>

        {/* =====================================================
            CATEGORY OPTIONS
        ===================================================== */}
        <div className="services-options">

          <button
            className={`service-option-btn ${
              activeCategory === "drone" ? "active" : ""
            }`}
            onClick={() => setActiveCategory("drone")}
          >
            🚁 Drone Services
          </button>

          <button
            className={`service-option-btn ${
              activeCategory === "rover" ? "active" : ""
            }`}
            onClick={() => setActiveCategory("rover")}
          >
            🤖 Rover Services
          </button>

          <button
            className={`service-option-btn ${
              activeCategory === "engineering" ? "active" : ""
            }`}
            onClick={() => setActiveCategory("engineering")}
          >
            ⚙️ Other Engineering
          </button>

        </div>

        {/* =====================================================
            SERVICES LIST
        ===================================================== */}
        {services.map((service, index) => (
          <div
            key={service.id}
            ref={(el) => (rowsRef.current[index] = el)}
            className={`service-row ${
              index % 2 === 0 ? "normal" : "reverse"
            }`}
          >

            {/* Image */}
 <div className="service-image">
  <Image
    src={service.heroImage}
    alt={service.title}
    width={800}
    height={500}
  />
</div>

            {/* Content */}
            <div className="service-content">

              <span className="service-number">
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <Link href={`/services/${service.id}`}>
                <button className="service-btn">
                  Learn More →
                </button>
              </Link>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

