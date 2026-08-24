import Link from "next/link";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { Award, Globe, Leaf, Users } from "lucide-react";
import EditorialImage from "@/components/ui/EditorialImage";

export const metadata = {
  title: "About Us",
  description: "Learn about Voyageer — premium travel organization systems built for modern travelers.",
};

const values = [
  { icon: Award, title: "Quality First", desc: "Every product is crafted with premium materials and rigorously tested on real trips." },
  { icon: Globe, title: "Travel-Inspired", desc: "Designed by frequent flyers who understand the challenges of modern travel." },
  { icon: Leaf, title: "Sustainable", desc: "We use eco-friendly materials and recyclable packaging whenever possible." },
  { icon: Users, title: "Customer-Focused", desc: "Your satisfaction drives everything we do — from design to delivery." },
];

export default function AboutPage() {
  return (
    <div className="section-padding">
      <div className="container-max">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Story</h1>
            <p className="text-lg max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
              Voyageer was born from a simple idea: travel should be effortless, and the right organization system makes all the difference.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-16">
            <EditorialImage
              src="/images/editorial/about-station-morning.webp"
              alt="A traveler starting a morning rail journey through the mountains"
              sizes="(max-width: 767px) 100vw, 1280px"
            />
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <ScrollReveal>
            <div>
              <h2 className="text-3xl font-bold mb-4">The Problem We Solve</h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                Every traveler knows the frustration: wrinkled clothes, tangled cables, toiletry spills, and the constant search for that one item buried at the bottom of the bag. We lived this problem on every trip.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
                After years of settling for mediocre travel accessories that fell apart after a few trips, we decided to build something better — a complete organization system that works together.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.15}>
            <div>
              <h2 className="text-3xl font-bold mb-4">Our Solution</h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--text-muted)" }}>
                Voyageer creates premium travel organization products designed to work as a system. From compression packing cubes to dedicated shoe bags and tech organizers, every product is engineered to maximize space and minimize stress.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
                We test every product on real trips — weekend getaways, business travel, and month-long expeditions — before it reaches our customers.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {values.map((value, i) => (
            <ScrollReveal key={value.title} delay={i * 0.1}>
              <div className="card-base p-6 text-center">
                <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--border-light)" }}>
                  <value.icon size={24} style={{ color: "var(--primary)" }} />
                </div>
                <h3 className="text-sm font-semibold mb-2">{value.title}</h3>
                <p className="text-xs" style={{ color: "var(--text-muted)" }}>{value.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="text-center py-12 rounded-2xl" style={{ background: "var(--primary)" }}>
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Travel Smarter?</h2>
            <p className="text-white/70 mb-6">Explore our collection of premium travel organization products.</p>
            <Link href="/shop" className="btn-accent">Shop Now</Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
