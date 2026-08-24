"use client";

import { useState } from "react";
import Image from "next/image";
import { ShoppingBag, Check } from "lucide-react";
import { useCartStore, useToastStore } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import type { Product, ProductVariant } from "@/lib/types";

interface Props {
  product: Product;
}

export default function ProductDetailClient({ product }: Props) {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants.find((v) => v.available) || product.variants[0]
  );
  const addItem = useCartStore((s) => s.addItem);
  const addToast = useToastStore((s) => s.addToast);

  const handleAddToCart = () => {
    if (!selectedVariant?.available) {
      addToast("This variant is unavailable", "error");
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: selectedVariant.price,
      image: product.images[0],
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
      quantity: 1,
    });
    addToast(`${product.title} added to cart`);
  };

  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16">
      {/* Gallery */}
      <div>
        <div className="relative aspect-square rounded-2xl overflow-hidden mb-4" style={{ background: "var(--border-light)" }}>
          <Image
            src={product.images[activeImage]}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority={activeImage === 0}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {product.images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveImage(i)}
              className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 transition-all"
              style={{
                border: activeImage === i ? "2px solid var(--primary)" : "2px solid transparent",
                opacity: activeImage === i ? 1 : 0.6,
              }}
            >
              <Image src={img} alt={`${product.title} ${i + 1}`} fill sizes="80px" loading="lazy" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Info + Variants + Add to Cart */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.title}</h1>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl font-bold" style={{ color: "var(--primary)" }}>{formatPrice(product.price)}</span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <>
              <span className="text-lg line-through" style={{ color: "var(--text-muted)" }}>{formatPrice(product.compareAtPrice)}</span>
              <span className="px-2 py-0.5 text-xs font-bold rounded-full text-white" style={{ background: "var(--accent)" }}>
                Save {formatPrice(product.compareAtPrice - product.price)}
              </span>
            </>
          )}
        </div>
        <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
          {product.description}
        </p>

        {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {product.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 text-xs rounded-full" style={{ background: "var(--border-light)", color: "var(--text-muted)" }}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Variant Selector */}
        <div className="mb-4">
          <p className="text-sm font-semibold mb-2">Select Variant</p>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v)}
                disabled={!v.available}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                style={{
                  border: selectedVariant?.id === v.id ? "2px solid var(--primary)" : "2px solid var(--border)",
                  background: selectedVariant?.id === v.id ? "var(--primary)" : "var(--surface)",
                  color: selectedVariant?.id === v.id ? "#fff" : "var(--text)",
                  opacity: v.available ? 1 : 0.4,
                  cursor: v.available ? "pointer" : "not-allowed",
                }}
              >
                {selectedVariant?.id === v.id && <Check size={14} />}
                {v.title}
                <span className="text-xs opacity-70">{formatPrice(v.price)}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          className="btn-primary w-full mb-2"
          disabled={!selectedVariant?.available}
        >
          <ShoppingBag size={18} />
          {selectedVariant?.available ? "Add to Cart" : "Unavailable"}
        </button>

        <div className="border-t pt-6 mt-6" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center gap-2 text-sm mb-3" style={{ color: "var(--success)" }}>
            <span className="w-2 h-2 rounded-full" style={{ background: "var(--success)" }} />
            In stock — Ready to ship
          </div>
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            Free shipping on orders over $75 • 7-day return policy
          </p>
        </div>
      </div>
    </div>
  );
}
