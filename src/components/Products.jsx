"use client";

import Link from "next/link";
import React from "react";
import products from "@/data/products";
import "./Products.css";

export default function Products() {
  return (
    <section
      id="products"
      className="products-section"
    >
      <div className="products-container">

        <h2 className="products-heading">
          Our Products
        </h2>

        <div className="products-grid">

          {products.map((product) => (

            <div
              key={product.id}
              className="products-card"
            >

              {/* ================= IMAGE ================= */}

              <div className="products-image-wrapper">

                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="products-image"
                />

                <div className="products-overlay"></div>

              </div>

              {/* ================= CONTENT ================= */}

              <div className="products-content">

                <p className="products-description">
                  {product.description}
                </p>

                <h3 className="products-title">
                  {product.title}
                </h3>

                {/* ================= SPECIFICATIONS ================= */}

                <div className="products-specifications">

                  {product.specifications
                    .slice(0, 4)
                    .map((spec, index) => (

                      <div
                        key={index}
                        className="products-spec-item"
                      >

                        <div className="products-spec-line"></div>

                        <div className="products-spec-content">

                          <span className="products-spec-label">
                            {spec.name}
                          </span>

                          <h4 className="products-spec-value">
                            {spec.value}
                          </h4>

                        </div>

                      </div>

                    ))}

                </div>

                {/* ================= BUTTON ================= */}

                <Link
                  href={`/products/${product.id}`}
                  className="products-link"
                >
                  <button
                    type="button"
                    className="products-button"
                  >
                    View Details
                    <span className="products-arrow">
                      →
                    </span>
                  </button>
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}