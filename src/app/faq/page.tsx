import Link from "next/link";
import { ChevronDown } from "lucide-react";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Voyageer products, shipping, returns, and more.",
};

const faqs = [
  {
    category: "Orders & Shipping",
    questions: [
      { q: "How long does order processing take?", a: "Orders are processed within 1-2 business days. You'll receive a confirmation email with tracking information once your order ships." },
      { q: "How long does shipping take?", a: "Standard shipping within the United States takes 3-7 business days. International shipping times vary by destination, typically 7-21 business days." },
      { q: "Do you offer free shipping?", a: "Yes! We offer free standard shipping on all orders over $75 within the United States. Orders under $75 ship for a flat rate of $7.99." },
      { q: "Can I track my order?", a: "Absolutely. Once your order ships, you'll receive an email with a tracking number. You can use this to track your package in real time." },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      { q: "What is your return policy?", a: "We offer a 7-day return window from the date of delivery. Items must be unused, in their original packaging, and in the same condition as received." },
      { q: "How do I start a return?", a: "Contact us at support@voyageer.com with your order number and reason for return. We'll send you a return authorization and instructions." },
      { q: "When will I receive my refund?", a: "Refunds are processed within 5-10 business days after we receive your returned item. The refund will be credited to your original payment method." },
      { q: "Are there items that can't be returned?", a: "Yes. Opened personal care items, customized products, final sale items, and gift cards cannot be returned." },
    ],
  },
  {
    category: "Products",
    questions: [
      { q: "What materials are your products made from?", a: "Our products are crafted from premium materials including water-resistant nylon, durable polyester, and eco-friendly recycled fabrics. Each product page lists specific material information." },
      { q: "Are your products covered by a warranty?", a: "Yes. Electronic products come with a 1-year warranty, and non-electronic products come with a 90-day warranty against manufacturing defects." },
      { q: "Do your packing cubes fit in carry-on luggage?", a: "Most of our packing cubes are designed to fit standard carry-on suitcases. Check each product's dimensions on its product page for specific sizing." },
      { q: "Are your products machine washable?", a: "Many of our fabric products are machine washable on a gentle cycle. Always check the care instructions on the product page or packaging." },
    ],
  },
  {
    category: "Account",
    questions: [
      { q: "Do I need an account to place an order?", a: "No, you can check out as a guest. However, creating an account lets you track orders, save addresses, and enjoy a faster checkout experience." },
      { q: "How do I reset my password?", a: "Click 'Forgot password' on the login page and enter your email. You'll receive a link to reset your password." },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="section-padding">
      <div className="container-max max-w-3xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-base" style={{ color: "var(--text-muted)" }}>Everything you need to know about Voyageer</p>
        </div>

        {faqs.map((section) => (
          <div key={section.category} className="mb-10">
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--primary)" }}>{section.category}</h2>
            <div className="space-y-3">
              {section.questions.map((faq) => (
                <details key={faq.q} className="card-base p-4 group">
                  <summary className="flex items-center justify-between cursor-pointer font-medium text-sm">
                    {faq.q}
                    <ChevronDown size={18} className="transition-transform group-open:rotate-180" style={{ color: "var(--text-muted)" }} />
                  </summary>
                  <p className="text-sm mt-3 leading-relaxed" style={{ color: "var(--text-muted)" }}>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center mt-12 p-8 rounded-2xl" style={{ background: "var(--border-light)" }}>
          <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>Still have questions?</p>
          <Link href="/contact" className="btn-primary">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
