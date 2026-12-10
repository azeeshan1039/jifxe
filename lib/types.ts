export type ProductBadge = "Bestseller" | "New" | "Limited" | null;

export type ProductColor = {
  name: string;
  hex: string;
};

export type ProductImage = {
  url: string;
  alt: string;
  isHover?: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  badge: ProductBadge;
  category: string;
  description: string;
  material: string;
  fit: string;
  care: string;
  shippingNote: string;
  featured: boolean;
  isNew: boolean;
  published: boolean;
  colors: ProductColor[];
  sizes: string[];
  quantity: number;
  images: ProductImage[];
  createdAt: string;
};

export type Review = {
  id: string;
  productId: string | null;
  author: string;
  city: string;
  rating: number;
  body: string;
  verified: boolean;
  published: boolean;
  createdAt: string;
};

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
};

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "cod" | "online";

export type OrderItem = CartItem & { id?: string };

export type Order = {
  id: string;
  orderNumber: string;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  instructions: string;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  subtotal: number;
  shipping: number;
  total: number;
  items: OrderItem[];
  createdAt: string;
};

export type SiteSettings = {
  announcement: string;
  shippingFee: number;
  freeShippingThreshold: number;
  whatsapp: string;
  email: string;
  phone: string;
  location: string;
  hours: string;
  instagram: string;
  facebook: string;
  pinterest: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  collectionEyebrow: string;
  collectionTitle: string;
  collectionLabel: string;
  collectionHeading: string;
  collectionBody: string;
  philosophyQuote: string;
  philosophyBody: string;
};

export type PageContent = {
  slug: string;
  title: string;
  eyebrow: string;
  body: string;
  sections: { heading: string; body: string }[];
};

export type Subscriber = {
  id: string;
  email: string;
  createdAt: string;
};
