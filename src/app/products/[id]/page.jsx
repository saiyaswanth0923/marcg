import products from "@/data/products";

import ProductDetailsClient from "./ProductDetailsClient";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductDetails({ params }) {
  const { id } = await params;

  const product = products.find((item) => item.id === id);

  return <ProductDetailsClient product={product} />;
}
