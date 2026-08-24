import { Suspense } from "react";
import ProductGrid from "@/components/ui/ProductGrid";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";
import ShopClient from "@/components/ui/ShopClient";

export const metadata = {
  title: "Shop All Products",
  description: "Browse our full collection of premium travel organization products.",
  alternates: {
    canonical: "/shop",
  },
  openGraph: {
    title: "Shop All Products | Voyageer",
    description: "Browse our full collection of premium travel organization products.",
    type: "website",
  },
};

export default function ShopPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Shop All Products</h1>
          <p className="text-base" style={{ color: "var(--text-muted)" }}>
            {products.length} products across {categories.length} categories
          </p>
        </div>
        <Suspense fallback={<div className="text-center py-20" style={{ color: "var(--text-muted)" }}>Loading products...</div>}>
          <ShopClient products={products} categories={categories} />
        </Suspense>
      </div>
    </div>
  );
}
