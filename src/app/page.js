"use client";

import {
  FaSolarPanel,
  FaIndustry,
  FaMapMarkedAlt,
  FaSeedling,
  FaTools,
  FaGraduationCap,
} from "react-icons/fa";

import {
  MdOutlineFlight,
  MdThermostat,
  MdPrecisionManufacturing,
} from "react-icons/md";

import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import LogoCarousel from "@/components/LogoCarousel";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const products = [
    "Agriculture Drones",
    "VTOL Drones",
    "Survey Drones",
    "Rovers",
    "Scare Guns",
  ];



  return (
    <main className="bg-black text-white min-h-screen">

      <Navbar />

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center text-center px-6 overflow-hidden">
        <video
          className="absolute left-0 right-0 top-4 w-full h-[calc(100%-1rem)] object-cover"
          src="/videos/pixelbin-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-4xl">
          <h1 className="text-6xl md:text-7xl font-bold">
            MARCG Drones &
            <span className="text-cyan-400"> Innovations</span>
          </h1>

          <p className="text-xl mt-6 text-gray-300 max-w-3xl mx-auto">
            Transforming Industries Through Drone Innovation
          </p>

          <p className="mt-4 text-gray-400 max-w-4xl mx-auto">
            Advanced UAV Solutions for Solar Inspection,
            Thermal Analysis, Agriculture, Mapping,
            Industrial Inspection and Custom Drone Development.
          </p>

          <button className="mt-8 px-8 py-4 bg-cyan-500 rounded-lg font-semibold hover:bg-cyan-600">
            Get Quote
          </button>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-12">
          About Us
        </h2>

        <p className="text-lg text-gray-300 leading-8">
          MARCG Drones & Innovations Pvt Ltd is a technology-driven
          company specializing in UAV manufacturing, aerial inspections,
          thermography, mapping, surveying and industrial drone solutions.
          We deliver innovative, reliable and cost-effective drone services
          that improve safety, efficiency and decision making.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-12">
          <div className="bg-gray-900 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Vision
            </h3>

            <p>
              To become a leading provider of drone-based industrial
              solutions and UAV technologies.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4">
              Mission
            </h3>

            <p>
              Deliver world-class drone services while helping industries
              improve safety, productivity and sustainability.
            </p>
          </div>
        </div>
      </section>

      <Services />

     

      <LogoCarousel />

      {/* PRODUCTS */}
      <section id="products" className="py-24 bg-gray-950 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">
            Products
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-gray-900 p-8 rounded-xl text-center"
              >
                <MdPrecisionManufacturing className="text-5xl text-cyan-400 mx-auto mb-4" />
                <h3>{product}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
       <Projects />

      {/* GALLERY */}
      <section id="gallery" className="py-24 bg-gray-950 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">
            Gallery
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="h-60 bg-gray-800 rounded-xl flex items-center justify-center">
              Solar Inspection Images
            </div>

            <div className="h-60 bg-gray-800 rounded-xl flex items-center justify-center">
              Drone Videos
            </div>

            <div className="h-60 bg-gray-800 rounded-xl flex items-center justify-center">
              Drone Demonstrations
            </div>
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  );
}