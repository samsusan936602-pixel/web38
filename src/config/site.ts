import type { Category, NavLink } from "@/lib/types";

export const siteConfig = {
  name: "Voyageer",
  shortName: "Voyageer",
  url: "https://voyageer.com",
  description:
    "Premium travel organization systems. Packing cubes, shoe bags, toiletry organizers, and more. Travel smarter, pack better.",
  company: {
    legalName: "Voyageer Inc.",
    addressLine1: "123 Market Street, Suite 400",
    addressLine2: "San Francisco, CA 94103",
    phone: "[PHONE_PLACEHOLDER]",
    email: "support@voyageer.com",
  },
  freeShippingThreshold: 75,
  taxRate: 0.08,
};

export const categories: Category[] = [
  {
    slug: "packing-cubes",
    name: "Packing Cubes",
    shortName: "Packing",
    description: "Compress and organize your clothes with premium packing cubes.",
    icon: "Package",
  },
  {
    slug: "toiletry-organizers",
    name: "Toiletry Organizers",
    shortName: "Toiletry",
    description: "Organize your grooming essentials in style.",
    icon: "Droplets",
  },
  {
    slug: "document-holders",
    name: "Document Holders",
    shortName: "Documents",
    description: "Secure passports, tickets, and travel documents.",
    icon: "Wallet",
  },
  {
    slug: "luggage-dividers",
    name: "Luggage Dividers",
    shortName: "Dividers",
    description: "Maximize suitcase space with smart dividers.",
    icon: "LayoutGrid",
  },
  {
    slug: "laundry-bags",
    name: "Laundry Bags",
    shortName: "Laundry",
    description: "Separate worn clothes from fresh ones.",
    icon: "Shirt",
  },
  {
    slug: "business-travel",
    name: "Business Travel",
    shortName: "Business",
    description: "Laptop sleeves, document folios, and commuter gear.",
    icon: "Briefcase",
  },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
];

export const policyLinks = [
  { label: "Shipping Policy", href: "/policies/shipping" },
  { label: "Returns Policy", href: "/policies/returns" },
  { label: "Refund Policy", href: "/policies/refund" },
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms of Service", href: "/policies/terms" },
  { label: "Warranty Policy", href: "/policies/warranty" },
  { label: "Cookie Policy", href: "/policies/cookie" },
  { label: "Prop 65 Warning", href: "/policies/prop65" },
  { label: "Accessibility", href: "/policies/accessibility" },
];
