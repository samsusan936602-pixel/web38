import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, getRelatedProducts, getAllProductSlugs } from "@/lib/data/products";
import { categories } from "@/config/site";
import { siteConfig } from "@/config/site";
import ProductDetailClient from "@/components/product/ProductDetailClient";
import ProductCard from "@/components/product/ProductCard";
import ScrollReveal from "@/components/animations/ScrollReveal";

export async function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  const imageUrl = product.images[0]
    ? `${siteConfig.url}${product.images[0]}`
    : undefined;

  return {
    title: product.title,
    description: product.description.slice(0, 160),
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      title: product.title,
      description: product.description.slice(0, 160),
      type: "website",
      url: `${siteConfig.url}/product/${product.slug}`,
      images: imageUrl
        ? [{ url: imageUrl, width: 1200, height: 1200, alt: product.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description: product.description.slice(0, 160),
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(slug, 4);
  const category = categories.find((c) => c.slug === product.category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description.slice(0, 300),
    image: product.images.map((img) => `${siteConfig.url}${img}`),
    sku: product.variants[0]?.sku || product.id,
    brand: {
      "@type": "Brand",
      name: "Voyageer",
    },
    category: category?.name || product.category,
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/product/${product.slug}`,
      priceCurrency: "USD",
      price: product.price.toFixed(2),
      availability: product.variants.some((v) => v.available)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <div className="pt-8 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-max px-6">
        <nav className="text-sm mb-6 flex items-center gap-2" style={{ color: "var(--text-muted)" }}>
          <Link href="/" className="hover:opacity-70">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:opacity-70">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:opacity-70">{category?.name}</Link>
          <span>/</span>
          <span style={{ color: "var(--text)" }}>{product.title}</span>
        </nav>

        <ProductDetailClient product={product} />

        {related.length > 0 && (
          <section>
            <ScrollReveal>
              <h2 className="text-2xl md:text-3xl font-bold mb-8">You May Also Like</h2>
            </ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
