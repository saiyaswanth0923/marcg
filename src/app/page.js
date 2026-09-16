"use client";

import Hero3D from "@/components/Hero3D";
import Services from "@/components/Services";
import LogoCarousel from "@/components/LogoCarousel";
import Products from "@/components/Products";
import Projects from "@/components/Projects";
import RoversSection from "@/components/RoversSection";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">

      <Hero3D />

      {/* Everything below Hero3D shares the animated background */}
   

          {/* ABOUT */}
          <section id="about" className="about-section">

            <div className="about-container">

              <div className="about-header">
                <h2>About Us</h2>
                <div className="heading-line"></div>
              </div>

              <div className="about-content">
                <p>
                  <span>MARCG Drones & Innovations Pvt. Ltd.</span> is a
                  technology-driven company specializing in UAV manufacturing,
                  aerial inspections, thermography, mapping, surveying and
                  industrial drone solutions.

                  We provide innovative, reliable and cost-effective drone
                  technologies that enhance safety, productivity and
                  operational efficiency across multiple industries.
                </p>
              </div>

              <div className="about-grid">

                <div className="about-card">
                  <div className="icon">🎯</div>

                  <h3>Vision</h3>

                  <p>
                    To become a leading provider of drone-based industrial
                    solutions and advanced UAV technologies, empowering
                    industries with innovative aerial intelligence.
                  </p>
                </div>

                <div className="about-card">
                  <div className="icon">🚀</div>

                  <h3>Mission</h3>

                  <p>
                    Deliver world-class drone services and intelligent UAV
                    solutions while improving safety, productivity,
                    sustainability and operational excellence.
                  </p>
                </div>

              </div>

            </div>

          </section>

          <Services />

          <LogoCarousel />

          <Products preview={true} />

          <Projects preview={true} />

          <RoversSection />

          

          <Contact />

    </main>
  );
}