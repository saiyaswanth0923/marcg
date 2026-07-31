"use client";

import { useState } from "react";
import Link from "next/link";
import products from "@/data/products";
import "./Navbar.css";

export default function Navbar() {
  const navItems = [
    "About",
    "Drone Tech",
    "Services",
    "Products",
    "Projects",
    "Gallery",
    "Contact",
  ];

  const [activeItem, setActiveItem] = useState("About");

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* ================= LOGO ================= */}
        <div className="navbar-logo">
          <div className="logo-image">
            <img
              src="/images/marcg.jpeg"
              alt="MARCG logo"
            />
          </div>

          <h1 className="logo-text">MARCG DRONES</h1>
        </div>

        {/* ================= NAV ITEMS ================= */}
        <div className="navbar-links">
          {navItems.map((item) => {
            /* ================= DRONE TECH MEGA MENU ================= */
            if (item === "Drone Tech") {
              return (
                <div key={item} className="nav-item dropdown">
                  <span
                    onClick={() => setActiveItem(item)}
                    className={`nav-link ${
                      activeItem === item ? "active" : ""
                    }`}
                  >
                    Drone Tech ▾
                  </span>

                  <div className="mega-menu">
                    <div className="mega-menu-grid">
                      {/* LEFT IMAGE CARD */}
                      <div className="mega-card">
                        <img
                          src="/images/drone-tech/agri-drone.jpg"
                          alt="Agricultural Drone"
                        />

                        <div className="mega-card-overlay">
                          <h3>Agricultural Drone for Spraying</h3>

                          <Link href="/products/agri-drone">
                            Learn More →
                          </Link>
                        </div>
                      </div>

                      {/* PRODUCTS COLUMN */}
                      <div className="mega-column">
                        <h3>Products</h3>

                        <Link href="/products/agri-drone">
                          Agricultural Drone
                        </Link>

                        <Link href="/products/fpv-drone">
                          FPV Drone
                        </Link>

                        <Link href="/products/tethered-drone">
                          Tethered Drone
                        </Link>

                        <Link href="/products/warehouse-drone">
                          Warehouse Drone
                        </Link>

                        <Link href="/products/crowd-monitoring-drone">
                          Crowd Monitoring Drone
                        </Link>

                        <Link href="/products/firefighting-drone">
                          Firefighting Drone
                        </Link>

                        <Link href="/products/logistics-drone">
                          Logistics Drone
                        </Link>
                      </div>

                      {/* SERVICES COLUMN */}
                      <div className="mega-column">
                        <h3>Heavy Pay load Drones</h3>

                        <Link href="/services/mapping">
                          Rescue Drone 
                        </Link>

                        <Link href="/services/videography">
                          VTOL Drones 
                        </Link>

                        <Link href="/services/spraying">
                          Transporting Missionaries and critical logistics
                        </Link>

                        <Link href="/services/delivery">
                          Drone Delivery
                        </Link>

                        <Link href="/services/hardware">
                          Hardware, Software & Firmware
                        </Link>

                        <Link href="/services/drone-in-a-box">
                          Drone-In-A-Box & Tethered Systems
                        </Link>

                        <Link href="/services/gis">
                          Data, GIS & Digital Solutions
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            /* ================= PRODUCTS DROPDOWN ================= */
            if (item === "Products") {
              return (
                <div key={item} className="nav-item dropdown">
                  <span
                    onClick={() => setActiveItem(item)}
                    className={`nav-link ${
                      activeItem === item ? "active" : ""
                    }`}
                  >
                    Products ▾
                  </span>

                  <div className="products-dropdown">
                    {products.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.id}`}
                        onClick={() => setActiveItem("Products")}
                      >
                        {product.title}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            /* ================= NORMAL ITEMS ================= */
            return (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                onClick={() => setActiveItem(item)}
                className={`nav-link ${
                  activeItem === item ? "active" : ""
                }`}
              >
                {item}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}