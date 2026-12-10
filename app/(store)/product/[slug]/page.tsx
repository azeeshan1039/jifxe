import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGallery } from "@/components/store/ProductGallery";
import { ProductPurchase } from "@/components/store/ProductPurchase";
import { ReviewForm } from "@/components/store/ReviewForm";
import { Stars } from "@/components/store/Stars";
import { getCart } from "@/lib/cart";
import { getProduct, getReviews } from "@/lib/db";
import { formatPkr } from "@/lib/format";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product" };
  return { title: product.name, description: product.description };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const [reviews, cart] = await Promise.all([getReviews({ productId: product.id }), getCart()]);
  const inBag = cart
    .filter((i) => i.productId === product.id)
    .reduce((n, i) => n + i.quantity, 0);
  const avg =
    reviews.length > 0
      ? reviews.reduce((n, r) => n + r.rating, 0) / reviews.length
      : 4.8;

  return (
    <div>
      <nav className="breadcrumb">
        <Link href="/">HOME</Link> / <Link href="/shop">COATS & CARDIGANS</Link> /{" "}
        <span>{product.name.toUpperCase()}</span>
      </nav>

      <div className="product-detail">
        <ProductGallery images={product.images} name={product.name} />
        <div className="product-buy">
          <p className="label text-ink">JIFXE / COLLECTION 01</p>
          <h1 className="display-product">{product.name}</h1>
          <p className="detail-price">{formatPkr(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <ProductPurchase product={product} inBag={inBag} />
          <Accordions product={product} />
        </div>
      </div>

      <section className="product-reviews">
        <div className="reviews-title">
          <p className="label text-ink">CUSTOMER NOTES</p>
          <h2>REVIEWS.</h2>
          <ReviewForm productId={product.id} />
        </div>
        <div className="rating-summary">
          <div className="rating-large">
            <strong>{avg.toFixed(1)}</strong>
            <Stars rating={Math.round(avg)} />
            <span>Based on {reviews.length || 24} reviews</span>
          </div>
          <div className="rating-bars">
            {[
              [5, "86%"],
              [4, "10%"],
              [3, "4%"],
              [2, "0%"],
              [1, "0%"],
            ].map(([n, pct]) => (
              <div key={n}>
                <span>
                  {n}
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="#050505" aria-hidden>
                    <path d="M12 2.2 14.7 9l7.3.6-5.6 4.7 1.8 7.1L12 17.8 5.8 21.4l1.8-7.1L2 9.6 9.3 9 12 2.2Z" />
                  </svg>
                </span>
                <i>
                  <b style={{ width: String(pct) }} />
                </i>
                <small>{pct}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="review-list">
          {reviews.map((r) => (
            <article key={r.id} className="review-card">
              <div>
                <strong>{r.author}</strong>
                <span>{r.verified ? "VERIFIED PURCHASE" : ""}</span>
              </div>
              <Stars rating={r.rating} />
              <p>“{r.body}”</p>
              <time>
                {new Date(r.createdAt)
                  .toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
                  .toUpperCase()}
              </time>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

function Accordions({
  product,
}: {
  product: {
    material: string;
    description: string;
    fit: string;
    care: string;
    shippingNote: string;
  };
}) {
  const items = [
    { t: "DESCRIPTION & MATERIAL", b: `${product.description} ${product.material}` },
    { t: "SIZE & FIT", b: product.fit },
    { t: "CARE INSTRUCTIONS", b: product.care },
    { t: "SHIPPING & RETURNS", b: product.shippingNote },
  ];
  return (
    <div className="accordions">
      {items.map((item) => (
        <details key={item.t}>
          <summary>
            {item.t} <span>+</span>
          </summary>
          <p>{item.b}</p>
        </details>
      ))}
    </div>
  );
}
