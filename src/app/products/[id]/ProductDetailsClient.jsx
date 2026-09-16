"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import "./ProductDetails.css";

export default function ProductDetailsClient({ product }) {
  if (!product) {
    notFound();
  }

  const images = product.images ?? [];
  const specifications = product.specifications ?? [];
  const components = product.components ?? [];
  const applications = product.applications ?? [];

  const [selectedImage, setSelectedImage] = useState(images[0] ?? "");

  return (
    <section className="product-details-section">
      <div className="product-container">
        <div className="product-gallery">
          {images.length > 0 && (
            <>
              <div className="main-image">
                <Image
                  src={selectedImage || images[0]}
                  alt={product.title}
                  width={900}
                  height={600}
                />
              </div>

              <div className="thumbnail-row">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className={`thumbnail ${selectedImage === image ? "active" : ""}`}
                    onClick={() => setSelectedImage(image)}
                  >
                    <Image
                      src={image}
                      alt={`${product.title}-${index}`}
                      width={120}
                      height={90}
                    />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="product-info">
          <p className="product-subtitle">MARCG DRONES INNOVATION PVT LTD</p>
          <h1 className="product-title">{product.title}</h1>
          <div className="product-code">{product.code}</div>
          <p className="product-description">{product.description}</p>

          <div className="table-card">
            <h2>Specifications</h2>
            <table>
              <tbody>
                {specifications.map((spec, index) => (
                  <tr key={index}>
                    <td className="left">{spec.name}</td>
                    <td className="right">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="table-card">
            <h2>Components</h2>
            <table>
              <tbody>
                {components.map((component, index) => (
                  <tr key={index}>
                    <td className="left">{component.name}</td>
                    <td className="right">{component.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="applications">
            <h2>Applications</h2>
            <div className="application-list">
              {applications.map((application, index) => (
                <div className="application-item" key={index}>
                  <div className="application-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <span>{application}</span>
                </div>
              ))}
            </div>
          </div>

          <Link href="/#products" className="back-button">
            ← Back to Products
          </Link>
        </div>
      </div>
    </section>
  );
}