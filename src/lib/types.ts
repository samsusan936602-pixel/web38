export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  sku: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  variants: ProductVariant[];
  tags: string[];
  featured?: boolean;
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  price: number;
  image: string;
  variantId: string;
  variantTitle: string;
  quantity: number;
}

export interface NavLink {
  label: string;
  href: string;
}
