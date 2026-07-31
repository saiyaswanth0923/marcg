import services from "@/data/services";
import { notFound } from "next/navigation";
import Image from "next/image";
import "./ServiceDetails.css";

export default async function ServiceDetails({ params }) {
  const { id } = await params;

  const service = services.find((item) => item.id === id);

  if (!service) {
    notFound();
  }

  return (
    <main className="service-details-page">

      {/* Hero Section */}
      <section className="hero-section">

        <Image
          src={service.heroImage}
          alt={service.title}
          width={1600}
          height={700}
          className="hero-image"
          priority
        />

        <div className="hero-overlay">
          <h1>{service.title}</h1>
          <p>{service.description}</p>
        </div>

      </section>

      {/* About Section */}

      <section className="about-service">

        <div className="container">

          <h2>About This Service</h2>

          <p>{service.longDescription}</p>

        </div>

      </section>

      {/* Features */}

      <section className="features-section">

        <div className="container">

          <h2>Key Features</h2>

          <div className="features-grid">

            {service.features.map((feature, index) => (

              <div key={index} className="feature-card">

                {feature}

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Applications */}

      <section className="applications-section">

        <div className="container">

          <h2>Applications</h2>

          <div className="applications-grid">

            {service.applications.map((application, index) => (

              <div key={index} className="application-card">

                {application}

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Gallery */}

      <section className="gallery-section">

        <div className="container">

          <h2>Gallery</h2>

          <div className="gallery-grid">

            {service.gallery.map((image, index) => (

              <div key={index} className="gallery-item">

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