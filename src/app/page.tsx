import Link from "next/link";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, Award, Package, Droplets, Wallet, LayoutGrid, Shirt, Briefcase, Sparkles } from "lucide-react";
import { getFeaturedProducts, products } from "@/lib/data/products";
import { categories } from "@/config/site";
import ProductCard from "@/components/product/ProductCard";
import ScrollReveal from "@/components/animations/ScrollReveal";
import PaymentIcons from "@/components/payment/PaymentIcons";
import { formatPrice } from "@/lib/utils";
import NewsletterForm from "@/components/ui/NewsletterForm";
import EditorialImage from "@/components/ui/EditorialImage";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Package, Droplets, Wallet, LayoutGrid, Shirt, Briefcase,
};

const trustItems = [
  { icon: Truck, title: "Free Shipping", desc: "On orders over $75" },
  { icon: RotateCcw, title: "7-Day Returns", desc: "Hassle-free returns" },
  { icon: ShieldCheck, title: "Secure Checkout", desc: "256-bit SSL encryption" },
  { icon: Award, title: "Quality Guaranteed", desc: "Premium materials only" },
];

const stats = [
  { value: "50K+", label: "Happy Travelers" },
  { value: "30+", label: "Countries Served" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "100%", label: "Satisfaction" },
];

export default function HomePage() {
  const featured = getFeaturedProducts(8);
  const lossLeader = products.find((p) => p.tags?.includes("loss-leader"));

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden hero-gradient">
        <div className="absolute inset-0" aria-hidden="true">
          <EditorialImage
            src="/images/editorial/hero-airport-departure.webp"
            alt=""
            preload
            sizes="100vw"
            className="hero-editorial-image object-cover"
          />
          <div className="hero-editorial-overlay absolute inset-0" />
        </div>
        <div className="relative z-10 container-max px-6 text-center text-white">
          <ScrollReveal>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-6 glass">
              <Sparkles size={14} style={{ color: "var(--accent)" }} />
              Premium Travel Organization
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              Travel Smarter.
              <br />
              <span style={{ color: "var(--accent)" }}>Pack Better.</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-8">
              Premium organization systems for the modern traveler. Packing cubes, shoe bags, toiletry kits, and more — designed to make every journey effortless.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/shop" className="btn-accent text-base px-8 py-4">
                Shop Collection <ArrowRight size={18} />
              </Link>
              <Link href="/about" className="btn-outline text-base px-8 py-4" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}>
                Our Story
              </Link>
            </div>
          </ScrollReveal>
          {lossLeader && (
            <ScrollReveal delay={0.4}>
              <div className="mt-10 inline-block glass rounded-2xl p-4">
                <p className="text-sm text-white/80 mb-1">Today's Deal</p>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold" style={{ color: "var(--accent)" }}>{formatPrice(lossLeader.price)}</span>
                  {lossLeader.compareAtPrice && (
                    <span className="text-sm line-through text-white/50">{formatPrice(lossLeader.compareAtPrice)}</span>
                  )}
                  <Link href={`/product/${lossLeader.slug}`} className="text-sm underline hover:no-underline text-white/80">
                    Shop now
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-8 border-y" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
        <div className="container-max px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustItems.map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <item.icon size={28} style={{ color: "var(--primary)" }} />
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="text-xs" style={{ color: "var(--text-muted)" }}>{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Category Tiles */}
      <section className="section-padding">
        <div className="container-max">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-3">Shop by Category</h2>
              <p className="text-base" style={{ color: "var(--text-muted)" }}>Find exactly what you need for your next adventure</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((cat, i) => {
              const Icon = iconMap[cat.icon] || Package;
              return (
                <ScrollReveal key={cat.slug} delay={i * 0.05}>
                  <Link href={`/shop?category=${cat.slug}`} className="group relative block rounded-2xl overflow-hidden aspect-square" style={{ background: "var(--primary)" }}>
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)" }} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4 text-center">
                      <Icon size={40} className="mb-3 transition-transform duration-300 group-hover:scale-110" />
                      <p className="text-sm font-semibold">{cat.shortName}</p>
                      <p className="text-xs opacity-70 mt-1 hidden md:block">{cat.description.slice(0, 50)}...</p>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300" style={{ background: "var(--accent)" }} />
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-max">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-2">Featured Products</h2>
                <p className="text-base" style={{ color: "var(--text-muted)" }}>Handpicked favorites from our collection</p>
              </div>
              <Link href="/shop" className="hidden md:flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all" style={{ color: "var(--primary)" }}>
                View All <ArrowRight size={16} />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-10 md:hidden">
            <Link href="/shop" className="btn-primary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Content Guide */}
      <section className="section-padding">
        <div className="container-max grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <EditorialImage
                src="/images/editorial/packing-guide-flat-lay.webp"
                alt="A neat travel packing flat lay with organized essentials"
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide mb-3 block" style={{ color: "var(--accent)" }}>Travel Guide</span>
              <h2 className="text-4xl font-bold mb-4">How to Pack Like a Pro</h2>
              <p className="text-base mb-6 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Master the art of efficient packing with our curated travel organization system. From compression cubes to dedicated shoe bags, every product is designed to maximize space and minimize stress. Learn the proven methods used by frequent flyers and digital nomads worldwide.
              </p>
              <ul className="space-y-3 mb-8">
                {["Roll, don't fold — save 30% more space", "Color-code with packing cubes by outfit", "Keep shoes isolated in dedicated bags", "Organize toiletries in leak-proof cases"].map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-sm">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "var(--accent)" }} />
                    {tip}
                  </li>
                ))}
              </ul>
              <Link href="/faq" className="btn-primary">Read Full Guide</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Brand Proof / Stats */}
      <section className="py-20" style={{ background: "var(--dark)" }}>
        <div className="container-max px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center text-white">
                  <p className="text-4xl md:text-5xl font-bold mb-2" style={{ color: "var(--accent)" }}>{stat.value}</p>
                  <p className="text-sm text-white/60">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding">
        <div className="container-max grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal delay={0.15} className="md:order-2">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <EditorialImage
                src="/images/editorial/brand-story-departure.webp"
                alt="Travelers leaving a hotel for an evening journey"
                sizes="(max-width: 767px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal className="md:order-1">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide mb-3 block" style={{ color: "var(--accent)" }}>Our Story</span>
              <h2 className="text-4xl font-bold mb-4">Built for Travelers, by Travelers</h2>
              <p className="text-base mb-4 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Voyageer was born from a simple frustration: travel gear that disorganized instead of organized. We set out to create premium travel organization products that combine thoughtful design with durable materials.
              </p>
              <p className="text-base mb-6 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                Every product in our collection is tested on real trips — from weekend getaways to month-long expeditions. We believe the right organization system can transform any journey from stressful to seamless.
              </p>
              <Link href="/about" className="btn-outline">Learn More About Us</Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20" style={{ background: "var(--primary)" }}>
        <div className="container-max px-6 text-center">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Join the Voyageer Community</h2>
            <p className="text-lg text-white/70 mb-8 max-w-xl mx-auto">
              Subscribe for travel tips, exclusive offers, and early access to new products.
            </p>
            <NewsletterForm />
            <p className="text-xs text-white/50 mt-4">By subscribing, you agree to our Privacy Policy.</p>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
