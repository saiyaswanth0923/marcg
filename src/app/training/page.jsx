
import Link from "next/link";
import "./Training.css";

const courses = [
  {
    title: "Drone Manufacturing",
    duration: "7 to 10 Days",
    description:
      "Learn drone assembly, frame integration, wiring, flight controller setup, ESC configuration, telemetry systems, calibration, testing, and maintenance procedures for industrial and commercial UAV platforms.",
  },
  {
    title: "Drone Piloting",
    duration: "14 Days",
    description:
      "Professional remote pilot training covering flight regulations, mission planning, safety procedures, autonomous flight operations, emergency handling, and practical field flying sessions.",
  },

  // =====================================================
  // SINGLE FPV CARD
  // =====================================================

  {
    title: "FPV Drone Flying",
    duration: "Basic • Standard • Professional",
    levels: [
      {
        name: "Basic",
        duration: "3 to 5 Days",
      },
      {
        name: "Standard",
        duration: "7 to 10 Days",
      },
      {
        name: "Professional",
        duration: "14 to 21 Days",
      },
    ],
  },

  {
    title: "DGCS Approved Train The Trainer",
    duration: "5 Days",
    description:
      "Instructor development program focused on teaching methodology, practical demonstration techniques, student assessment, safety management, curriculum delivery, and operational supervision for drone training academies.",
  },
];

export default function TrainingPage() {
  return (
    <main className="training-page">
      {/* =====================================================
          HERO SECTION WITH BACKGROUND VIDEO
      ===================================================== */}

      <section className="training-hero">
        {/* Background Video */}

        <video
          className="training-bg-video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source
            src="/videos/rpto-training.mp4"
            type="video/mp4"
          />
        </video>

        {/* Dark Overlay */}

        <div className="training-overlay"></div>

        {/* Hero Content */}

        <div className="training-container training-hero-content">
          

          <h1>
            Remote Pilot Training Organisation (RPTO)
          </h1>

          <p>
            MARCG Drones & Innovations Pvt. Ltd. provides professional
            RPTO-oriented drone training programs for students, engineers,
            defence personnel, industrial operators, and UAV enthusiasts.
            Our courses combine classroom learning, simulator practice,
            and hands-on field operations to build industry-ready drone
            professionals.
          </p>

          <div className="training-actions">
            <a href="#courses" className="primary-btn">
              View Courses
            </a>

            <Link
              href="/#contact"
              className="secondary-btn"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          COURSES OFFERED
      ===================================================== */}

      <section
        id="courses"
        className="courses-section"
      >
        <div className="training-container">
          <h2>Courses Offered</h2>

          <div className="courses-grid">
            {courses.map((course, index) => (
              <div
                key={index}
                className="course-card"
              >
                <div className="course-duration">
                  {course.duration}
                </div>

                <h3>{course.title}</h3>

                {/* FPV SPECIAL CARD */}

                {course.levels ? (
                  <div className="fpv-levels">
                    {course.levels.map((level, idx) => (
                      <div
                        key={idx}
                        className="fpv-level-item"
                      >
                        <h4>
                          {level.name}

                          <span>
                            {level.duration}
                          </span>
                        </h4>

                        <p>{level.description}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>{course.description}</p>
                )}

                {/* CONTACT BUTTON */}

                <Link
                  href="/#contact"
                  className="contact-course-btn"
                >
                  Contact Us
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

