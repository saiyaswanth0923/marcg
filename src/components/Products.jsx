"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";
import products from "@/data/products";
import "./Products.css";

export default function Products({ preview = false }) {
  const displayedProducts = preview ? products.slice(0, 4) : products;

  return (
    <section id="products" className="products-section">
      <div className="products-container">
        <h2 className="products-heading">Our Products</h2>

        <div className={preview ? "products-grid products-grid-preview" : "products-grid products-grid-all"}>
          {displayedProducts.map((product) => (
            <div key={product.id} className="products-card">
              <div className="products-image-wrapper">
                <Image
                  src={product.images?.[0] || "/placeholder.jpg"}
                  alt={product.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="products-image"
                />
                <div className="products-overlay"></div>
              </div>

              <div className="products-content">
                <p className="products-description">{product.description}</p>
                <h3 className="products-title">{product.title}</h3>

                <div className="products-specifications">
                  {product.specifications?.slice(0, 4).map((spec, index) => (
                    <div key={index} className="products-spec-item">
                      <div className="products-spec-line"></div>
                      <div className="products-spec-content">
                        <span className="products-spec-label">{spec.name}</span>
                        <h4 className="products-spec-value">{spec.value}</h4>
                      </div>
                    </div>
                  ))}
                </div>

                <Link href={`/products/${product.id}`} className="products-button">
                  View Details
                  <span className="products-arrow">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {preview && (
          <div className="products-view-all-wrap">
            <Link href="/products" className="products-view-all-button">
              View All Products
              <span className="products-arrow">→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}