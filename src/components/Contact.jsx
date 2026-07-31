"use client";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">

        <h2 className="contact-title">
          GET IN TOUCH
        </h2>

        <div className="title-line"></div>

        <div className="contact-grid">

          {/* LEFT SIDE */}

          <div className="contact-cards">

            <div className="contact-card cyan">
              <div className="icon-box">📞</div>

              <div>
                <h3>Comm Link</h3>
                <p>+91 XXXXX XXXXX</p>
              </div>
            </div>

            <div className="contact-card green">
              <div className="icon-box">✉️</div>

              <div>
                <h3>Data Transmission</h3>
                <p>info@marcgdrones.com</p>
              </div>
            </div>

            <div className="contact-card purple">
              <div className="icon-box">📍</div>

              <div>
                <h3>Coordinates</h3>
                <p>
                  Visakhapatnam,
                  Andhra Pradesh,
                  India
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="map-container">

            <iframe
              src="https://www.google.com/maps?q=Visakhapatnam,Andhra Pradesh&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>

          </div>

        </div>

      </div>
    </section>
  );
}