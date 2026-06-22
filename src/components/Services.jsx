"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const services = [
  {
    number: "01",
    title: "Drone Manufacturing",
    description:
      "Custom UAV design and manufacturing for industrial applications.",
    image: "/services/drone-manufacturing.jpg",
  },
  {
    number: "02",
    title: "Survey & Mapping",
    description:
      "High-accuracy aerial mapping and GIS data collection.",
    image: "/services/mapping.jpg",
  },
  {
    number: "03",
    title: "Thermal Inspection",
    description:
      "Thermal imaging for solar plants and industrial assets.",
    image: "/services/thermal.jpg",
  },
  {
    number: "04",
    title: "Industrial Inspection",
    description:
      "Inspection of towers, pipelines and infrastructure.",
    image: "/services/industrial.jpg",
  },
  {
    number: "05",
    title: "Agriculture Solutions",
    description:
      "Crop monitoring, spraying and multispectral analysis.",
    image: "/services/agriculture.jpg",
  },
  {
    number: "06",
    title: "Spectrography",
    description:
      "Advanced spectral imaging and environmental analysis.",
    image: "/services/spectrography.jpg",
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>

                <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        speed={1000}
        grabCursor={true}
        navigation={true}
        pagination={{
            clickable: true,
        }}
        autoplay={{
            delay: 2000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
        }}
        >
          {services.map((service, index) => (
            <SwiperSlide key={index}>
              <div
                className="service-slide"
                style={{
                  backgroundImage: `url(${service.image})`,
                }}
              >
                <div className="overlay">
                  <span>{service.number}</span>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <button>Learn More</button>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}