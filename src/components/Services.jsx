"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import services from "@/data/services";
import "./Services.css";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const rowsRef = useRef([]);

  useEffect(() => {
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

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>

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
              <img
                src={service.heroImage}
                alt={service.title}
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