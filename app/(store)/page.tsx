import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/store/NewsletterForm";
import { ProductCard } from "@/components/store/ProductCard";
import { ReviewCarousel } from "@/components/store/ReviewCarousel";
import { getProducts, getReviews, getSettings } from "@/lib/db";

function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default async function HomePage() {
  const [settings, products, reviews] = await Promise.all([
    getSettings(),
    getProducts(),
    getReviews({ home: true }),
  ]);
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      <section className="relative min-h-[calc(100svh-104px)] overflow-hidden bg-[#111] text-white">
        <Image
          src="/images/campaign.jpg"
          alt="JIFXE sculptural black coat campaign"
          fill
          priority
          className="object-cover object-[center_31%] contrast-[1.04]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.56),transparent_65%)]" />
        <div className="absolute bottom-[10%] left-[7vw] z-[2] max-w-[528px]">
          <p className="label text-white">{settings.heroEyebrow}</p>
          <h1 className="display-hero my-[25px] mb-7">
            DEFINED
            <br />
            BY STYLE.
          </h1>
          <p className="mb-[35px] text-[14px] font-light tracking-[0.03em]">{settings.heroSubtitle}</p>
          <div className="flex flex-wrap items-center gap-[34px]">
            <Link href="/shop" className="btn btn-light">
              SHOP NOW <Arrow />
            </Link>
            <Link href="/shop" className="text-link text-white">
              EXPLORE COLLECTION
            </Link>
          </div>
        </div>
        <span className="absolute bottom-[4%] right-[4vw] z-[2] hidden text-[9px] tracking-[0.2em] [writing-mode:vertical-rl] md:block">
          JX — 01
        </span>
      </section>

      <section className="px-[7vw] py-[5.5vw]">
        <p className="label mb-5 text-ink">{settings.collectionEyebrow}</p>
        <h2 className="display-section mt-5">
          FORM MEETS
          <br />
          FUNCTION.
        </h2>
      </section>

      <section className="category-grid">
        <div className="category-image">
          {/* Native img so the portrait photo sets section height, matching Figma */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/collection.jpg" alt="Tailored long coat" />
        </div>
        <div className="category-copy">
          <p className="label text-ink">{settings.collectionLabel}</p>
          <h3>
            Coats &
            <br />
            Cardigans
          </h3>
          <p className="mb-[45px] max-w-[360px] text-[13px] leading-[1.8] text-soft">{settings.collectionBody}</p>
          <Link href="/shop" className="text-link">
            SHOP THE COLLECTION
          </Link>
        </div>
      </section>

      <section className="px-[4vw] py-[5.5vw] lg:px-[3.5vw]">
        <div className="mb-[62px] flex items-end justify-between">
          <div>
            <p className="label mb-5 text-ink">02 — SELECTED PIECES</p>
            <h2 className="display-section mt-5">THE EDIT.</h2>
          </div>
          <Link href="/shop" className="text-link hidden md:inline-flex">
            VIEW ALL
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-[18px] lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="grid min-h-[860px] bg-[#070707] text-white md:grid-cols-2 md:gap-[7vw] md:px-[6vw] md:py-[6vw]">
        <div className="relative min-h-[360px]">
          <Image
            src="/images/campaign.jpg"
            alt="JIFXE campaign study"
            fill
            className="object-cover object-bottom grayscale"
            sizes="50vw"
          />
        </div>
        <div className="flex flex-col items-start justify-center px-8 py-16 md:px-0">
          <p className="label text-white/70">THE JIFXE STANDARD</p>
          <blockquote className="display-quote mt-8">“{settings.philosophyQuote}”</blockquote>
          <p className="mt-10 mb-10 max-w-[430px] text-[13px] leading-[1.8] text-[#aaa]">{settings.philosophyBody}</p>
          <Link href="/philosophy" className="text-link text-white">
            OUR PHILOSOPHY
          </Link>
        </div>
      </section>

      <ReviewCarousel reviews={reviews} />

      <section className="grid items-end bg-[#0a0a0a] px-[7vw] py-[105px] text-white lg:grid-cols-2">
        <div>
          <p className="label text-white/70">PRIVATE ACCESS</p>
          <h2 className="display-news mt-[22px]">
            STAY IN
            <br />
            THE LOOP.
          </h2>
        </div>
        <div className="mt-12 lg:mt-0 lg:pb-[6px]">
          <p className="max-w-[450px] text-[13px] leading-[1.7] text-[#aaa]">
            Be the first to discover new collections, limited pieces, and private previews.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
