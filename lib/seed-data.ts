import type {
  PageContent,
  Product,
  Review,
  SiteSettings,
} from "@/lib/types";

export const defaultSettings: SiteSettings = {
  announcement:
    "COMPLIMENTARY DELIVERY ACROSS PAKISTAN ON ORDERS OVER PKR 20,000",
  shippingFee: 350,
  freeShippingThreshold: 20000,
  whatsapp: "+923001234567",
  email: "care@jifxe.com",
  phone: "+92 300 123 4567",
  hours: "MON—SAT / 10AM—7PM",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  pinterest: "https://pinterest.com",
  heroEyebrow: "AUTUMN / WINTER 2025",
  heroTitle: "DEFINED BY STYLE.",
  heroSubtitle: "Timeless pieces designed for everyday expression.",
  collectionEyebrow: "01 — THE COLLECTION",
  collectionTitle: "FORM MEETS FUNCTION.",
  collectionLabel: "THE OUTERWEAR EDIT",
  collectionHeading: "Coats & Cardigans",
  collectionBody:
    "Considered layers in refined silhouettes. Made to move through seasons and remain beyond them.",
  philosophyQuote: "WE BELIEVE IN FEWER, BETTER THINGS.",
  philosophyBody:
    "Every JIFXE piece begins with intention. Precise cuts, tactile fabrics, and a quiet confidence designed to outlive the moment.",
};

const woolCoatImages = [
  {
    url: "/images/campaign.jpg",
    alt: "Sculpted Wool Coat",
  },
  {
    url: "/images/product-coat-1.jpg",
    alt: "Sculpted Wool Coat front",
    isHover: true,
  },
  {
    url: "/images/product-coat-2.jpg",
    alt: "Sculpted Wool Coat detail",
  },
];

export const seedProducts: Product[] = [
  {
    id: "prod_sculpted-wool-coat",
    slug: "sculpted-wool-coat",
    name: "Sculpted Wool Coat",
    price: 18900,
    badge: "Bestseller",
    category: "Coats & Cardigans",
    description:
      "A sharply considered silhouette in a tactile wool blend. Designed with an effortless drape and precise, enduring details.",
    material: "Premium wool blend with a smooth lining and tonal hardware.",
    fit: "Relaxed tailored fit. Model wears size M.",
    care: "Dry clean only. Store on a shaped hanger.",
    shippingNote: "Delivery in 3–5 working days. Returns within 7 days.",
    featured: true,
    isNew: false,
    published: true,
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "Stone", hex: "#c4b8a5" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: woolCoatImages,
    createdAt: "2025-09-01T00:00:00.000Z",
  },
  {
    id: "prod_noir-longline-cardigan",
    slug: "noir-longline-cardigan",
    name: "Noir Longline Cardigan",
    price: 12800,
    badge: "New",
    category: "Coats & Cardigans",
    description:
      "An elongated knit layer with a quiet drape. Soft structure, clean lines, and a weight that holds through cooler evenings.",
    material: "Fine-gauge merino blend with ribbed cuffs and hem.",
    fit: "Longline, slightly oversized. Model wears size M.",
    care: "Hand wash cold. Lay flat to dry.",
    shippingNote: "Delivery in 3–5 working days. Returns within 7 days.",
    featured: true,
    isNew: true,
    published: true,
    colors: [
      { name: "Noir", hex: "#1a1a1a" },
      { name: "Ivory", hex: "#efeee8" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      {
        url: "/images/cardigan.jpg",
        alt: "Noir Longline Cardigan",
      },
      {
        url: "/images/cardigan-hover.jpg",
        alt: "Noir Longline Cardigan styled",
        isHover: true,
      },
    ],
    createdAt: "2025-10-01T00:00:00.000Z",
  },
  {
    id: "prod_double-breasted-overcoat",
    slug: "double-breasted-overcoat",
    name: "Double-Breasted Overcoat",
    price: 21500,
    badge: null,
    category: "Coats & Cardigans",
    description:
      "A formal overcoat with a sculpted shoulder and double-breasted close. Built to last seasons, not moments.",
    material: "Heavyweight wool with satin lining and horn buttons.",
    fit: "Tailored through the body with ease at the shoulder. Model wears size M.",
    care: "Dry clean only.",
    shippingNote: "Delivery in 3–5 working days. Returns within 7 days.",
    featured: true,
    isNew: false,
    published: true,
    colors: [
      { name: "Charcoal", hex: "#3a3a3a" },
      { name: "Navy", hex: "#1d2a44" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      {
        url: "/images/overcoat.jpg",
        alt: "Double-Breasted Overcoat",
      },
      {
        url: "/images/collection.jpg",
        alt: "Double-Breasted Overcoat styled",
        isHover: true,
      },
    ],
    createdAt: "2025-08-15T00:00:00.000Z",
  },
  {
    id: "prod_soft-ribbed-cardigan",
    slug: "soft-ribbed-cardigan",
    name: "Soft Ribbed Cardigan",
    price: 9900,
    badge: null,
    category: "Coats & Cardigans",
    description:
      "A close-knit ribbed cardigan with a gentle hand-feel. Everyday layering with a precise, unhurried finish.",
    material: "Cotton-wool rib with mother-of-pearl buttons.",
    fit: "Regular fit. Model wears size M.",
    care: "Gentle machine wash. Reshape while damp.",
    shippingNote: "Delivery in 3–5 working days. Returns within 7 days.",
    featured: true,
    isNew: false,
    published: true,
    colors: [
      { name: "Ecru", hex: "#e8e0d4" },
      { name: "Black", hex: "#111111" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      {
        url: "/images/cardigan.jpg",
        alt: "Soft Ribbed Cardigan",
      },
      {
        url: "/images/cardigan-detail.jpg",
        alt: "Soft Ribbed Cardigan detail",
        isHover: true,
      },
    ],
    createdAt: "2025-07-20T00:00:00.000Z",
  },
  {
    id: "prod_belted-wrap-coat",
    slug: "belted-wrap-coat",
    name: "Belted Wrap Coat",
    price: 17600,
    badge: null,
    category: "Coats & Cardigans",
    description:
      "A wrap silhouette cinched with a self-belt. Fluid through the body, composed at the collar.",
    material: "Brushed wool-cashmere blend with interior ties.",
    fit: "Wrap fit, adjustable at the waist. Model wears size M.",
    care: "Dry clean only. Store on a shaped hanger.",
    shippingNote: "Delivery in 3–5 working days. Returns within 7 days.",
    featured: false,
    isNew: false,
    published: true,
    colors: [
      { name: "Camel", hex: "#c4a574" },
      { name: "Black", hex: "#111111" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      {
        url: "/images/wrap-coat.jpg",
        alt: "Belted Wrap Coat",
      },
      {
        url: "/images/wrap-hover.jpg",
        alt: "Belted Wrap Coat styled",
        isHover: true,
      },
    ],
    createdAt: "2025-09-12T00:00:00.000Z",
  },
  {
    id: "prod_brushed-mohair-cardigan",
    slug: "brushed-mohair-cardigan",
    name: "Brushed Mohair Cardigan",
    price: 14500,
    badge: "Limited",
    category: "Coats & Cardigans",
    description:
      "A limited brushed-mohair knit with a haloed surface. Light in the hand, rich in texture.",
    material: "Mohair-wool blend, brushed finish.",
    fit: "Relaxed, cropped-long. Model wears size M.",
    care: "Hand wash cold. Do not wring. Lay flat to dry.",
    shippingNote: "Delivery in 3–5 working days. Returns within 7 days.",
    featured: false,
    isNew: true,
    published: true,
    colors: [
      { name: "Fog", hex: "#d5d1c8" },
      { name: "Ink", hex: "#222222" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      {
        url: "/images/cardigan.jpg",
        alt: "Brushed Mohair Cardigan",
      },
      {
        url: "/images/mohair-hover.jpg",
        alt: "Brushed Mohair Cardigan styled",
        isHover: true,
      },
    ],
    createdAt: "2025-10-10T00:00:00.000Z",
  },
];

export const seedReviews: Review[] = [
  {
    id: "rev_mehak",
    productId: null,
    author: "MEHAK R.",
    city: "LAHORE",
    rating: 5,
    body: "JIFXE understands restraint. The cut, weight and finish feel considered in every detail.",
    verified: true,
    published: true,
    createdAt: "2025-10-02T00:00:00.000Z",
  },
  {
    id: "rev_zara",
    productId: null,
    author: "ZARA H.",
    city: "ISLAMABAD",
    rating: 5,
    body: "A genuinely timeless piece. I have worn it constantly and it still feels special.",
    verified: true,
    published: true,
    createdAt: "2025-10-08T00:00:00.000Z",
  },
  {
    id: "rev_aleena",
    productId: null,
    author: "ALEENA S.",
    city: "KARACHI",
    rating: 5,
    body: "Beautiful construction and such an elegant silhouette. Delivery was seamless too.",
    verified: true,
    published: true,
    createdAt: "2025-10-14T00:00:00.000Z",
  },
  {
    id: "rev_sana",
    productId: "prod_sculpted-wool-coat",
    author: "SANA A.",
    city: "LAHORE",
    rating: 5,
    body: "The structure is beautiful and the fabric feels exceptional. It gives every outfit an effortless finish.",
    verified: true,
    published: true,
    createdAt: "2025-10-12T00:00:00.000Z",
  },
  {
    id: "rev_amna",
    productId: "prod_sculpted-wool-coat",
    author: "AMNA K.",
    city: "KARACHI",
    rating: 5,
    body: "Exactly the quiet, oversized shape I wanted. The packaging and finish were both impeccable.",
    verified: true,
    published: true,
    createdAt: "2025-10-04T00:00:00.000Z",
  },
];

export const seedPages: PageContent[] = [
  {
    slug: "philosophy",
    title: "OUR PHILOSOPHY.",
    eyebrow: "THE JIFXE STANDARD",
    body: "We believe in fewer, better things. Every JIFXE piece begins with intention — precise cuts, tactile fabrics, and a quiet confidence designed to outlive the moment.",
    sections: [
      {
        heading: "Material first",
        body: "We source wool, mohair and cotton blends for drape, weight and longevity. Nothing is chosen for a season alone.",
      },
      {
        heading: "Designed in Pakistan",
        body: "JIFXE is conceived in Karachi. Our silhouettes are edited, not inflated — an enduring wardrobe of coats and cardigans.",
      },
    ],
  },
  {
    slug: "contact",
    title: "CONTACT US.",
    eyebrow: "CLIENT SERVICES",
    body: "We are here Monday to Saturday, 10am–7pm. Reach us by email, phone, or WhatsApp for order support and styling notes.",
    sections: [
      {
        heading: "Studio",
        body: "Karachi, Pakistan\ncare@jifxe.com\n+92 300 123 4567",
      },
    ],
  },
  {
    slug: "shipping",
    title: "SHIPPING & RETURNS.",
    eyebrow: "CLIENT SERVICES",
    body: "Complimentary delivery across Pakistan on orders over PKR 20,000. Standard shipping is PKR 350.",
    sections: [
      {
        heading: "Delivery",
        body: "Orders dispatch within 1–2 working days and arrive in 3–5 working days across Pakistan. You will receive a confirmation with tracking once your piece leaves the studio.",
      },
      {
        heading: "Returns",
        body: "Unworn items with original tags may be returned within 7 days of delivery. Sale and limited pieces are final. Contact care@jifxe.com to arrange a return.",
      },
      {
        heading: "Payment",
        body: "Choose Cash on Delivery or Online Payment at checkout. For online payment, our team will contact you on WhatsApp to coordinate.",
      },
    ],
  },
  {
    slug: "size-guide",
    title: "SIZE GUIDE.",
    eyebrow: "FIT NOTES",
    body: "JIFXE pieces are cut with ease. If you are between sizes, we recommend the larger size for coats and the smaller size for cardigans.",
    sections: [
      {
        heading: "Coats",
        body: "S — chest 36\" / length 110cm\nM — chest 38\" / length 112cm\nL — chest 40\" / length 114cm\nXL — chest 42\" / length 116cm",
      },
      {
        heading: "Cardigans",
        body: "S — chest 34\" / length 68cm\nM — chest 36\" / length 70cm\nL — chest 38\" / length 72cm\nXL — chest 40\" / length 74cm",
      },
    ],
  },
  {
    slug: "faqs",
    title: "FAQs.",
    eyebrow: "CLIENT SERVICES",
    body: "Answers to the questions we are asked most often.",
    sections: [
      {
        heading: "How long does delivery take?",
        body: "3–5 working days across Pakistan after dispatch.",
      },
      {
        heading: "Do you offer Cash on Delivery?",
        body: "Yes. COD is available nationwide, alongside WhatsApp-coordinated online payment.",
      },
      {
        heading: "Can I exchange a size?",
        body: "Yes, within 7 days, subject to availability. Email care@jifxe.com with your order number.",
      },
      {
        heading: "Are your pieces limited?",
        body: "Some styles are produced in small runs and marked Limited. Once they leave, they do not return.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "PRIVACY.",
    eyebrow: "LEGAL",
    body: "JIFXE collects only what we need to fulfil orders, respond to enquiries, and send updates you have asked for.",
    sections: [
      {
        heading: "What we keep",
        body: "Name, phone, address, and optional email for orders. Newsletter emails if you subscribe. We do not sell your data.",
      },
      {
        heading: "WhatsApp",
        body: "If you choose online payment, we may contact the number provided to coordinate payment. You can ask us to stop at any time.",
      },
    ],
  },
  {
    slug: "terms",
    title: "TERMS.",
    eyebrow: "LEGAL",
    body: "By placing an order with JIFXE you agree to these terms of sale.",
    sections: [
      {
        heading: "Orders",
        body: "An order is confirmed when we accept it by email or WhatsApp. We may decline an order if stock is unavailable.",
      },
      {
        heading: "Pricing",
        body: "Prices are in Pakistani Rupees and include any stated taxes. Shipping is calculated at checkout.",
      },
    ],
  },
];
