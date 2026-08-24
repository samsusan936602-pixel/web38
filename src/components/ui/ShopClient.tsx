"use client";

import { useSearchParams } from "next/navigation";
import ProductGrid from "@/components/ui/ProductGrid";
import type { Product, Category } from "@/lib/types";
import { Package, Droplets, Wallet, LayoutGrid, Shirt, Briefcase } from "lucide-react";
import Link from "next/link";

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  Package, Droplets, Wallet, LayoutGrid, Shirt, Briefcase,
};

export default function ShopClient({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  const filtered =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/shop"
          className="px-4 py-2 rounded-full text-sm font-medium transition-all"
          style={{
            background: activeCategory === "all" ? "var(--primary)" : "var(--surface)",
            color: activeCategory === "all" ? "#fff" : "var(--text)",
            border: "1px solid var(--border)",
          }}
        >
          All ({products.length})
        </Link>
        {categories.map((cat) => {
          const Icon = iconMap[cat.icon] || Package;
          const count = products.filter((p) => p.category === cat.slug).length;
          const isActive = activeCategory === cat.slug;
          return (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-1.5"
              style={{
                background: isActive ? "var(--primary)" : "var(--surface)",
                color: isActive ? "#fff" : "var(--text)",
                border: "1px solid var(--border)",
              }}
            >
              <Icon size={14} />
              {cat.shortName} ({count})
            </Link>
          );
        })}
      </div>
      <ProductGrid products={filtered} />
    </>
  );
}
