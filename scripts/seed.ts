import { createClient } from "@supabase/supabase-js";
import { defaultSettings, seedPages, seedProducts, seedReviews } from "../lib/seed-data";

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const sb = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error: productError } = await sb.from("products").upsert(
    seedProducts.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      price: p.price,
      badge: p.badge,
      category: p.category,
      description: p.description,
      material: p.material,
      fit: p.fit,
      care: p.care,
      shipping_note: p.shippingNote,
      featured: p.featured,
      is_new: p.isNew,
      published: p.published,
      colors: p.colors,
      sizes: p.sizes,
      quantity: p.quantity,
      images: p.images,
      created_at: p.createdAt,
    })),
  );
  if (productError) throw productError;

  const { error: reviewError } = await sb.from("reviews").upsert(
    seedReviews.map((r) => ({
      id: r.id,
      product_id: r.productId,
      author: r.author,
      city: r.city,
      rating: r.rating,
      body: r.body,
      verified: r.verified,
      published: r.published,
      created_at: r.createdAt,
    })),
  );
  if (reviewError) throw reviewError;

  const { error: pageError } = await sb.from("pages").upsert(
    seedPages.map((p) => ({
      slug: p.slug,
      title: p.title,
      eyebrow: p.eyebrow,
      body: p.body,
      sections: p.sections,
    })),
  );
  if (pageError) throw pageError;

  const { error: settingsError } = await sb.from("settings").upsert({
    id: "site",
    value: defaultSettings,
  });
  if (settingsError) throw settingsError;

  console.log("Seeded JIFXE catalog into Supabase.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
