"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore, useToastStore } from "@/lib/store";

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const variant = product.variants.find((v) => v.available) || product.variants[0];
    if (!variant) return;
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: variant.price,
      image: product.images[0],
      variantId: variant.id,
      variantTitle: variant.title,
      quantity: 1,
    });
    addToast(`${product.title} added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/product/${product.slug}`} className="block card-base group">
        <div className="relative aspect-square overflow-hidden" style={{ background: "var(--border-light)" }}>
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            loading="lazy"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span
              className="absolute top-3 left-3 px-2 py-1 text-xs font-bold rounded-full text-white"
              style={{ background: "var(--accent)" }}
            >
              Sale
            </span>
          )}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-3 right-3 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
            style={{ background: "var(--primary)", color: "#fff" }}
            aria-label="Quick add to cart"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
        <div className="p-4">
          <h3 className="text-sm font-medium mb-1 line-clamp-1">{product.title}</h3>
          <div className="flex items-center gap-2">
            <span className="text-base font-bold" style={{ color: "var(--primary)" }}>
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-sm line-through" style={{ color: "var(--text-muted)" }}>
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
