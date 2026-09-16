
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
                <p>+91 9014214355</p>
              </div>
            </div>

            <div className="contact-card green">
              <div className="icon-box">✉️</div>

              <div>
                <h3>Data Transmission</h3>
                <p>businessoperations@marcgdrones.in</p>
              </div>
            </div>

            <div className="contact-card purple">
              <div className="icon-box">📍</div>

              <div>
                <h3>Coordinates</h3>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=6-20-7,+East+Point+Colony,+Visakhapatnam,+Andhra+Pradesh,+530017"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-link"
                >
                  6-20-7, East Point Colony,<br />
                  Visakhapatnam,<br />
                  Andhra Pradesh,<br />
                  India – 530017
                </a>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="map-container">

            <iframe
              src="https://www.google.com/maps?q=6-20-7,+East+Point+Colony,+Visakhapatnam,+Andhra+Pradesh,+530017&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MARCG Office Location"
            ></iframe>

          </div>

        </div>

      </div>
    </section>
  );
}

