
import rovers from "@/data/rover";
import { notFound } from "next/navigation";
import Image from "next/image";

import "./RoversDetail.css";

export function generateStaticParams() {
  return rovers.map((rover) => ({ id: rover.id }));
}

export default async function RoverDetails({ params }) {
  const { id } = await params;

  // =====================================================
  // FIND ROVER BY ID
  // =====================================================
  const rover = rovers.find((item) => item.id === id);

  // =====================================================
  // HANDLE INVALID ROVER
  // =====================================================
  if (!rover) {
    notFound();
  }

  return (
    <main className="rover-details-page">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}
      <section className="rover-hero">

        <Image
          src={rover.heroImage}
          alt={rover.title}
          width={1600}
          height={900}
          className="hero-image"
          priority
        />

        <div className="hero-overlay">

          <span className="hero-tag">
            MARCG ROVER SOLUTIONS
          </span>

          <h1>{rover.title}</h1>

          <p>{rover.description}</p>

        </div>

      </section>

      {/* =====================================================
          ABOUT SECTION
      ===================================================== */}
      <section className="content-section">

        <div className="container">

          <h2>About the Rover</h2>

          <p className="details-text">
            {rover.details}
          </p>

        </div>

      </section>

      {/* =====================================================
          TECHNICAL SPECIFICATIONS
      ===================================================== */}
      <section className="content-section specifications-section">

        <div className="container">

          <h2>Technical Specifications</h2>

          <div className="spec-table-wrapper">

            <table className="spec-table">

              <tbody>

                {Object.entries(rover.specifications).map(
                  ([key, value]) => (
                    <tr key={key}>

                      <td className="spec-label">
                        {key}
                      </td>

                      <td className="spec-value">
                        {value}
                      </td>

                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

        </div>

      </section>

      {/* =====================================================
          FEATURES SECTION
      ===================================================== */}
      <section className="content-section">

        <div className="container">

          <h2>Key Features</h2>

          <div className="details-grid">

            {rover.features.map((feature, index) => (

              <div
                key={index}
                className="detail-card"
              >

                <div className="detail-icon">
                  ✓
                </div>

                <h3>{feature}</h3>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          APPLICATIONS SECTION
      ===================================================== */}
      <section className="content-section applications-section">

        <div className="container">

          <h2>Applications</h2>

          <div className="details-grid">

            {rover.applications.map((application, index) => (

              <div
                key={index}
                className="detail-card application-card"
              >

                <h3>{application}</h3>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          GALLERY SECTION
      ===================================================== */}
      <section className="content-section gallery-section">

        <div className="container">

          <h2>Rover Gallery</h2>

          <div className="gallery-grid">

            {rover.gallery.map((image, index) => (

              <div
                key={index}
                className="gallery-item"
              >

                <Image
                  src={image}
                  alt={`${rover.title} ${index + 1}`}
                  width={500}
                  height={350}
                />

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* =====================================================
          CONTACT SECTION
      ===================================================== */}
      <section className="content-section contact-section">

        <div className="container contact-box">

          <h2>Need More Information?</h2>

          <p>
            Contact <strong>MARCG Drones & Innovations Pvt. Ltd.</strong>
            for technical specifications, customization options, live demonstrations,
            and deployment support for this rover platform.
          </p>

          <button className="contact-btn">
            Contact Us
          </button>

        </div>

      </section>

    </main>
  );
}

