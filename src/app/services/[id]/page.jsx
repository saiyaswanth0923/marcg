import droneServices from "@/data/services";
import roverServices from "@/data/roverServices";
import engineeringServices from "@/data/engineeringServices";

import { notFound } from "next/navigation";
import Image from "next/image";

import "./ServiceDetails.css";

export function generateStaticParams() {
  return [
    ...droneServices,
    ...roverServices,
    ...engineeringServices,
  ].map((service) => ({ id: service.id }));
}

export default async function ServiceDetails({ params }) {
  const { id } = await params;

  // =====================================================
  // COMBINE ALL SERVICE CATEGORIES
  // =====================================================
  const allServices = [
    ...droneServices,
    ...roverServices,
    ...engineeringServices,
  ];

  // =====================================================
  // FIND SERVICE BY ID
  // =====================================================
  const service = allServices.find(
    (item) => item.id === id
  );

  // =====================================================
  // HANDLE INVALID SERVICE
  // =====================================================
  if (!service) {
    notFound();
  }

  return (
    <main className="service-details-page">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}
      <section className="hero-section">

        {service.heroVideo ? (
          <video
            className="hero-video"
            src={service.heroVideo}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <Image
            src={service.heroImage}
            alt={service.title}
            width={1600}
            height={700}
            className="hero-image"
            priority
          />
        )}

        <div className="hero-overlay">

          <h1>{service.title}</h1>

          <p>{service.description}</p>

        </div>

      </section>

      {/* =====================================================
          ABOUT SECTION
      ===================================================== */}
      <section className="about-service">

        <div className="container">

          <h2>About This Service</h2>

          <p>{service.longDescription}</p>

        </div>

      </section>

      {/* =====================================================
          FEATURES SECTION
      ===================================================== */}
      <section className="features-section">

        <div className="container">

          <h2>Key Features</h2>

          <div className="features-grid">

            {service.features?.map((feature, index) => (

              <div
                key={index}
                className="feature-card"
              >

                {feature}

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          APPLICATIONS SECTION
      ===================================================== */}
      <section className="applications-section">

        <div className="container">

          <h2>Applications</h2>

          <div className="applications-grid">

            {service.applications?.map((application, index) => (

              <div
                key={index}
                className="application-card"
              >

                {application}

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          GALLERY SECTION
      ===================================================== */}
      <section className="gallery-section">

        <div className="container">

          <h2>Gallery</h2>

          <div className="gallery-grid">

            {service.gallery?.map((image, index) => (

              <div
                key={index}
                className="gallery-item"
              >

                <Image
                  src={image}
                  alt={`${service.title} ${index + 1}`}
                  width={500}
                  height={350}
                />

              </div>

            ))}

          </div>

        </div>

      </section>

    </main>
  );
}

