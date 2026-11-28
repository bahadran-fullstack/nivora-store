/** Shared storefront types. */

export interface Subcategory {
  slug: string;
  name: string;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  subcategories: Subcategory[];
}

export interface Spec {
  label: string;
  value: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  categorySlug: string; // parent category
  subcategorySlug: string;
  brand: string;
  price: number; // Toman
  oldPrice?: number;
  colors: ColorOption[];
  sizes: string[];
  sizeType: 'clothing' | 'kids' | 'shoes' | 'free';
  stock: number;
  rating: number; // 0..5
  reviewCount: number;
  sold: number;
  views: number;
  createdAt: number; // timestamp, used for «جدیدترین»
  description: string;
  specs: Spec[];
  images: ProductImage[];
}

export interface ReviewSample {
  author: string;
  rating: number;
  text: string;
  date: string;
  purchased: boolean;
}

export interface Coupon {
  code: string;
  type: 'percent' | 'fixed' | 'freeship';
  value: number;
  minAmount: number;
  maxDiscount?: number;
  expiresAt: string; // ISO date
  usageLimit: number;
  title: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  eta: string;
  price: number;
  icon: 'post' | 'express' | 'peyk' | 'tippax';
}

export interface BannerSlide {
  kicker: string;
  title: string;
  sub: string;
  cta: string;
  href: string;
  image: string;
  tag?: string;
}

export interface PromoBanner {
  kicker: string;
  title: string;
  note: string;
  cta: string;
  href: string;
  image: string;
  warm?: boolean;
}
