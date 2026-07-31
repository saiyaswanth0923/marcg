"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import products from "@/data/products";
import "./ProductDetails.css";

export default function ProductDetails({ params }) {
  const { id } = use(params);

  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  return (
    <section className="product-details-section">
      <div className="product-container">

        {/* LEFT GALLERY */}

        <div className="product-gallery">

          <div className="main-image">
            <img
              src={selectedImage}
              alt={product.title}
            />
          </div>

          <div className="thumbnail-row">

            {product.images.map((image, index) => (

              <div
                key={index}
                className={`thumbnail ${
                  selectedImage === image ? "active" : ""
                }`}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt={`${product.title}-${index}`}
                />
              </div>

            ))}

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="product-info">

          <p className="product-subtitle">
            MARCG DRONES INNOVATION PVT LTD
          </p>

          <h1 className="product-title">
            {product.title}
          </h1>

          <div className="product-code">
            {product.code}
          </div>

          <p className="product-description">
            {product.description}
          </p>

          {/* Specifications */}

          <div className="table-card">

            <h2>Specifications</h2>

            <table>
              <tbody>

                {product.specifications.map((spec, index) => (

                  <tr key={index}>
                    <td className="left">
                      {spec.name}
                    </td>

                    <td className="right">
                      {spec.value}
                    </td>
                  </tr>

                ))}

              </tbody>
            </table>

          </div>

          {/* Components */}

          <div className="table-card">

            <h2>Components</h2>

            <table>
              <tbody>

                {product.components.map((component, index) => (

                  <tr key={index}>
                    <td className="left">
                      {component.name}
                    </td>

                    <td className="right">
                      {component.value}
                    </td>
                  </tr>

                ))}

              </tbody>
            </table>

          </div>

          {/* Applications */}

          <div className="applications">

            <h2>Applications</h2>

            <div className="application-list">

              {product.applications.map((application, index) => (

                <div
                  className="application-item"
                  key={index}
                >

                  <div className="application-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <span>
                    {application}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* Buttons */}


          <Link
            href="/#products"
            className="back-button"
          >
            ← Back to Products
          </Link>

        </div>

      </div>
    </section>
  );
}