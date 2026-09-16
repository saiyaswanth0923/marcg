
"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import products from "@/data/products";
import "./Navbar.css";
import rover from "@/data/rover";


export default function Navbar() {
  const navItems = [
    "About",
    "Services",
    "Drone Tech",
    "Rover",
    "Projects",
    "Training",
    "Contact",
  ];

  const [activeItem, setActiveItem] = useState("Drone Tech");

  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* LOGO */}
        <div className="navbar-logo">
          <Image src="/images/marcg.jpeg" alt="MARCG Logo" width={52} height={52} priority />
          <h1>MARCG DRONES</h1>
        </div>

        {/* MENU */}
        <div className="navbar-menu">
          {navItems.map((item) => {

            /* =====================================================
               SERVICES MEGA MENU
            ===================================================== */
            if (item === "Services") {
              return (
                <div key={item} className="mega-menu-wrapper">

                  <span className="menu-title">
                    Services ▾
                  </span>

                  <div className="mega-menu grouped-services-menu">

                    {/* =====================================================
                        DRONE SERVICES
                    ===================================================== */}
                    <div className="services-group drone-group">

                      <h3 className="group-title">Drone Services</h3>

                      <div className="drone-columns">

                        {/* LEFT COLUMN */}
                        <div className="mega-column">
                          <div className="link-list">

                            {/* Defence Services */}
                            <div className="submenu-wrapper">

                              <div className="mega-link submenu-title">
                                <span className="link-icon">🛡</span>
                                <span>Defence Services</span>
                                <span className="submenu-arrow">▶</span>
                              </div>

                              <div className="submenu">

                                <Link
                                  href="/#contact"
                                  className="submenu-link"
                                >
                                  Security Surveillance
                                </Link>

                                <Link
                                  href="/#contact"
                                  className="submenu-link"
                                >
                                  Mapping
                                </Link>

                                {/* Heavy Payload Nested */}
                                <div className="submenu-wrapper nested-submenu-wrapper">

                                  <div className="submenu-link nested-submenu-title">
                                    Heavy Payload Drones
                                    <span className="submenu-arrow">▶</span>
                                  </div>

                                  <div className="submenu nested-submenu">

                                    <Link
                                      href="/#contact"
                                      className="submenu-link"
                                    >
                                      30kg Drone
                                    </Link>

                                    <Link
                                      href="/#contact"
                                      className="submenu-link"
                                    >
                                      50kg Drone
                                    </Link>

                                    <Link
                                      href="/#contact"
                                      className="submenu-link"
                                    >
                                      100kg to 2 Ton Drones
                                    </Link>

                                    <Link
                                      href="/#contact"
                                      className="submenu-link"
                                    >
                                      5 Ton Drones (Coming Soon)
                                    </Link>

                                  </div>
                                </div>

                              </div>
                            </div>

                            {/* Solar Plant */}
                            <div className="submenu-wrapper">

                              <div className="mega-link submenu-title">
                                <span className="link-icon">☀</span>
                                <span>Solar Plant Inspection</span>
                                <span className="submenu-arrow">▶</span>
                              </div>

                              <div className="submenu">
                                <Link href="/#contact" className="submenu-link">
                                  Panel Cleaning
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Panel Monitoring
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Wind Mill Inspection
                                </Link>
                              </div>
                            </div>

                            {/* Telecom */}
                            <div className="submenu-wrapper">

                              <div className="mega-link submenu-title">
                                <span className="link-icon">📡</span>
                                <span>Telecom Industry</span>
                                <span className="submenu-arrow">▶</span>
                              </div>

                              <div className="submenu">
                                <Link href="/#contact" className="submenu-link">
                                  Tower Inspection
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Checking the Life of Cable
                                </Link>
                              </div>
                            </div>

                            {/* Industrial */}
                            <div className="submenu-wrapper">

                              <div className="mega-link submenu-title">
                                <span className="link-icon">🏭</span>
                                <span>Industrial Inspection</span>
                                <span className="submenu-arrow">▶</span>
                              </div>

                              <div className="submenu">
                                <Link href="/#contact" className="submenu-link">
                                  Detecting the Leakages
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Thermal Inspection
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Chimney Monitoring
                                </Link>
                              </div>
                            </div>

                          </div>
                        </div>

                        {/* RIGHT COLUMN */}
                        <div className="mega-column">
                          <div className="link-list">

                            {/* Agriculture */}
                            <div className="submenu-wrapper">

                              <div className="mega-link submenu-title">
                                <span className="link-icon">🌾</span>
                                <span>Agriculture</span>
                                <span className="submenu-arrow">▶</span>
                              </div>

                              <div className="submenu">

                                <Link href="/#contact" className="submenu-link">
                                  Spraying
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Monitoring
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Seeding
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  AI Detection
                                </Link>

                              </div>
                            </div>

                            {/* Mining */}
                            <Link
                              href="/#contact"
                              className="mega-link"
                            >
                              <span className="link-icon">⛏</span>
                              <span>Mining Industry</span>
                            </Link>

                            {/* Under Water ROVS */}
                            <div className="submenu-wrapper">

                              <div className="mega-link submenu-title">
                                <span className="link-icon">🌊</span>
                                <span>Under Water ROVS</span>
                                <span className="submenu-arrow">▶</span>
                              </div>

                              <div className="submenu">

                                <Link href="/#contact" className="submenu-link">
                                  Ship Hull Inspection
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Rudder Inspection
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Propellers Inspection
                                </Link>

                                <Link href="/#contact" className="submenu-link">
                                  Upto 3000m+ Depth
                                </Link>

                              </div>
                            </div>

                          </div>
                        </div>

                      </div>
                    </div>

                    {/* =====================================================
                        ROVER SERVICES
                    ===================================================== */}
                    <div className="services-group">

                      <h3 className="group-title">Rover Services</h3>

                      <div className="link-list">

                        {/* Defence Rovers */}
                        <div className="submenu-wrapper">

                          <div className="mega-link submenu-title">
                            <span className="link-icon">🛡</span>
                            <span>Defence Rovers</span>
                            <span className="submenu-arrow">▶</span>
                          </div>

                          <div className="submenu">

                            <Link href="/#contact" className="submenu-link">
                              Multi Functional Rover
                            </Link>

                            <Link href="/#contact" className="submenu-link">
                              Spraying
                            </Link>

                            <Link href="/#contact" className="submenu-link">
                              Grass Cutting
                            </Link>

                            <Link href="/#contact" className="submenu-link">
                              Metalic Debris Removal
                            </Link>

                            <Link href="/#contact" className="submenu-link">
                              Anti Tank Mine Rover
                            </Link>

                          </div>
                        </div>

                        {/* Pollution */}
                        <div className="submenu-wrapper">

                          <div className="mega-link submenu-title">
                            <span className="link-icon">🌫</span>
                            <span>Pollution Control Rovers</span>
                            <span className="submenu-arrow">▶</span>
                          </div>

                          <div className="submenu">
                            <Link href="/#contact" className="submenu-link">
                              Ash Pond water Spraying Rovers
                            </Link>

                            <Link href="/#contact" className="submenu-link">
                              Water Spraying Rovers
                            </Link>
                          </div>
                        </div>

                        {/* Agriculture Rovers */}
                        <div className="submenu-wrapper">

                          <div className="mega-link submenu-title">
                            <span className="link-icon">🌾</span>
                            <span>Agricultural Rovers</span>
                            <span className="submenu-arrow">▶</span>
                          </div>

                          <div className="submenu">
                            <Link href="/#contact" className="submenu-link">
                              Water Spraying
                            </Link>

                            <Link href="/#contact" className="submenu-link">
                              Weed Cutting
                            </Link>

                            <Link href="/#contact" className="submenu-link">
                              Paddy Installation
                            </Link>

                            <Link href="/#contact" className="submenu-link">
                              Paddy Cutting
                            </Link>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* =====================================================
                        OTHER ENGINEERING SERVICES
                    ===================================================== */}
                    <div className="services-group">

                      <h3 className="group-title">
                        Other Engineering Services
                      </h3>

                      <div className="link-list">

                        <Link href="/#contact" className="mega-link">
                          <span className="link-icon">💻</span>
                          <span>Embedded Systems</span>
                        </Link>

                        <Link href="/#contact" className="mega-link">
                          <span className="link-icon">🔌</span>
                          <span>PCB Design</span>
                        </Link>

                        <Link href="/#contact" className="mega-link">
                          <span className="link-icon">📶</span>
                          <span>IoT Solutions</span>
                        </Link>

                        <Link href="/#contact" className="mega-link">
                          <span className="link-icon">🤖</span>
                          <span>Robotics & Automation</span>
                        </Link>

                      </div>
                    </div>

                  </div>
                </div>
              );
            }

/* =====================================================
   DRONE TECH
===================================================== */
if (item === "Drone Tech") {
  return (
    <div key={item} className="mega-menu-wrapper">

      <span className="menu-title active">
        Drone Tech ▾
      </span>

      <div className="drone-tech-layout">

        {/* =====================================================
            PART 1 : NORMAL DRONES
            Left  : IMAGE
            Right : DRONE LIST
        ===================================================== */}
        <div className="drone-part">

          {/* LEFT IMAGE */}
         <div className="drone-video-card">
            <video
              src="/videos/normal-drone.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          {/* RIGHT LIST */}
          <div className="drone-list-column">

            <h3 className="column-title">
              🚁 Normal Drones
            </h3>

            <div className="link-list">

              {products
                .filter((product) =>
                  [
                    "agriculture-drone",
                    "arjuna-10l",
                    "nakula-20l",
                    "karna-30l",
                    "sugriva-50l"
                  ].includes(product.id)
                )
                .map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="mega-link"
                  >
                    <span className="link-icon">🚁</span>
                    <span>{product.title}</span>
                  </Link>
                ))}

            </div>
          </div>
        </div>

        {/* =====================================================
            PART 2 : HEAVY PAYLOAD DRONES
            Left  : VIDEO
            Right : DRONE LIST
        ===================================================== */}
        <div className="drone-part">

          {/* LEFT VIDEO */}
          <div className="drone-video-card">
            <video
              src="/videos/heavyload-drone.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          {/* RIGHT LIST */}
          <div className="drone-list-column">

            <h3 className="column-title">
              📦 Heavy Payload Drones
            </h3>

            <div className="link-list">

              {products
                .filter((product) =>
                  [
                    "asura-80l",
                    "rescue-drone",
                    "heavy-payload-drone"
                  ].includes(product.id)
                )
                .map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.id}`}
                    className="mega-link"
                  >
                    <span className="link-icon">📦</span>
                    <span>{product.title}</span>
                  </Link>
                ))}

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* =====================================================
   ROVER DROPDOWN
===================================================== */
if (item === "Rover") {
  const roverItems = [
    {
      name: "Anti Tank Mine Rover",
      path: "/rover/anti-tank-mine-rover",
    },
    {
      name: "Solar Panel Cleaning Rover",
      path: "/rover/solar-panel-cleaning-rover",
    },
    {
      name: "Grass Cutting Rover",
      path: "/rover/grass-cutting-rover",
    },
    {
      name: "Water Spraying Rover",
      path: "/rover/water-spraying-rover",
    },
    {
      name: "Paddy Installation Rover",
      path: "/rover/paddy-installation-rover",
    },
    {
      name: "Paddy Cutting Rover",
      path: "/rover/paddy-cutting-rover",
    },
  ];

  return (
    <div key={item} className="rover-dropdown-wrapper">
      {/* =========================
          DROPDOWN TRIGGER
      ========================= */}
      <span className="menu-title">
        Rover ▾
      </span>

      {/* =========================
          DROPDOWN MENU
      ========================= */}
      <div className="rover-dropdown-menu">
        <div className="rover-layout">

          {/* LEFT SIDE : VIDEO */}
          <div className="rover-video-card">
            <video
              src="/videos/rover-demo.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>

          {/* RIGHT SIDE : ROVER LIST */}
          <div className="rover-list-column">
            <h3 className="rover-dropdown-title">
              🤖 Rover Products
            </h3>

            <div className="rover-dropdown-list">
              {roverItems.map((rover) => (
                <Link
                  key={rover.path}
                  href={rover.path}
                  className="rover-dropdown-link"
                  onClick={() => setActiveItem("Rover")}
                >
                  <span className="rover-icon">🤖</span>
                  <span>{rover.name}</span>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
/* =====================================================
   TRAINING PAGE
===================================================== */
if (item === "Training") {
  return (
    <Link
      key={item}
      href="/training"
      onClick={() => setActiveItem(item)}
      className={activeItem === item ? "active" : ""}
    >
      Training
    </Link>
  );
}


            /* =====================================================
               NORMAL ITEMS
            ===================================================== */
            const sectionId = item.toLowerCase().replace(/ /g, "-");

            return (
              <Link
                key={item}
                href={`/#${sectionId}`}
                onClick={() => setActiveItem(item)}
                className={activeItem === item ? "active" : ""}
              >
                {item}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

