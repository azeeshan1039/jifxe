import type { Metadata } from "next";
import Image from "next/image";
import { ProductCard } from "@/components/store/ProductCard";
import { ShopToolbar } from "@/components/store/ShopToolbar";
import { getProducts } from "@/lib/db";

export const metadata: Metadata = { title: "Shop All" };

type Search = {
  q?: string;
  category?: string;
  size?: string;
  color?: string;
  sort?: string;
  new?: string;
  max?: string;
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const sp = await searchParams;
  const products = await getProducts();
  const q = (sp.q ?? "").toLowerCase();
  const filtered = products.filter((p) => {
    if (q && !`${p.name} ${p.description}`.toLowerCase().includes(q)) return false;
    if (sp.category && p.category !== sp.category) return false;
    if (sp.new === "1" && !p.isNew && p.badge !== "New") return false;
    if (sp.size && !p.sizes.includes(sp.size)) return false;
    if (sp.color && !p.colors.some((c) => c.name.toLowerCase() === sp.color?.toLowerCase()))
      return false;
    if (sp.max && p.price > Number(sp.max)) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sp.sort === "newest") return +new Date(b.createdAt) - +new Date(a.createdAt);
    if (sp.sort === "price-asc") return a.price - b.price;
    if (sp.sort === "price-desc") return b.price - a.price;
    return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
  });

  return (
    <div>
      <section className="relative h-[420px] overflow-hidden text-white md:h-[620px]">
        <Image
          src="/images/campaign.jpg"
          alt=""
          fill
          className="object-cover object-[center_28%] grayscale"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.6),transparent)]" />
        <div className="absolute bottom-12 left-[6vw] z-[2] md:bottom-20">
          <p className="label text-white">JIFXE / COLLECTION 01</p>
          <h1 className="display-page my-[25px]">SHOP ALL.</h1>
          <p className="text-[13px] text-[#ddd]">An edited wardrobe of enduring forms, made for now and beyond.</p>
        </div>
      </section>

      <ShopToolbar
        count={sorted.length}
        query={sp}
        colors={[...new Set(products.flatMap((p) => p.colors.map((c) => c.hex + "|" + c.name)))].map((v) => {
          const [hex, name] = v.split("|");
          return { hex, name };
        })}
      >
        {sorted.length === 0 ? (
          <p className="py-20 text-[13px] text-mute">No pieces match these filters.</p>
        ) : (
          <div className="shop-grid">
            {sorted.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </ShopToolbar>
    </div>
  );
}
