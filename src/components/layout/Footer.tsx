import Link from "next/link";
import PaymentIcons from "@/components/payment/PaymentIcons";
import { navLinks, policyLinks, categories, siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer style={{ background: "var(--dark)" }} className="text-white pt-16 pb-8 px-6">
      <div className="container-max">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-familjen-grotesk)" }}>
              Voyageer
            </h3>
            <p className="text-sm opacity-70 mb-4 leading-relaxed">
              Premium travel organization systems. Travel smarter, pack better.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide mb-4 opacity-90">Shop</h4>
            <ul className="space-y-2">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/shop?category=${cat.slug}`} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/shop" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide mb-4 opacity-90">Company</h4>
            <ul className="space-y-2">
              {navLinks.filter(l => l.href !== "/").map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/policies/returns" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/policies/shipping" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  Shipping
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide mb-4 opacity-90">Legal</h4>
            <ul className="space-y-2">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/policies/privacy#do-not-sell" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  Do Not Sell My Info
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-50">
            &copy; {new Date().getFullYear()} {siteConfig.company.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <Link href="/policies/prop65" className="text-xs opacity-50 hover:opacity-80 transition-opacity">
              Prop 65 Warning
            </Link>
            <span className="opacity-30">|</span>
            <Link href="/policies/accessibility" className="text-xs opacity-50 hover:opacity-80 transition-opacity">
              Accessibility
            </Link>
            <span className="opacity-30">|</span>
            <Link href="/policies/cookie" className="text-xs opacity-50 hover:opacity-80 transition-opacity">
              Cookie Policy
            </Link>
          </div>
          <PaymentIcons />
        </div>
      </div>
    </footer>
  );
}
