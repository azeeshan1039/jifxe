import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";
import { localGetStore, localMutate } from "@/lib/local-store";
import { DEFAULT_CARE, DEFAULT_SHIPPING_NOTE } from "@/lib/catalog-defaults";
import { seedPages, seedProducts, seedReviews, defaultSettings } from "@/lib/seed-data";
import { orderNumberFrom, slugify } from "@/lib/format";
import type {
  Order,
  OrderStatus,
  PageContent,
  PaymentMethod,
  Product,
  ProductBadge,
  Review,
  SiteSettings,
  Subscriber,
} from "@/lib/types";

function mapProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    price: Number(row.price),
    badge: (row.badge as ProductBadge) ?? null,
    category: String(row.category ?? "Coats & Cardigans"),
    description: String(row.description ?? ""),
    material: String(row.material ?? ""),
    fit: String(row.fit ?? ""),
    care: String(row.care || DEFAULT_CARE),
    shippingNote: String(row.shipping_note || DEFAULT_SHIPPING_NOTE),
    featured: Boolean(row.featured),
    isNew: Boolean(row.is_new),
    published: row.published !== false,
    colors: (row.colors as Product["colors"]) ?? [],
    sizes: (row.sizes as string[]) ?? ["S", "M", "L", "XL"],
    quantity: Number(row.quantity ?? 0),
    images: (row.images as Product["images"]) ?? [],
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

function mapOrder(row: Record<string, unknown>, items: Order["items"] = []): Order {
  return {
    id: String(row.id),
    orderNumber: String(row.order_number),
    fullName: String(row.full_name),
    phone: String(row.phone),
    email: String(row.email ?? ""),
    address: String(row.address),
    city: String(row.city),
    postalCode: String(row.postal_code ?? ""),
    instructions: String(row.instructions ?? ""),
    paymentMethod: (row.payment_method as PaymentMethod) ?? "online",
    status: (row.status as OrderStatus) ?? "pending",
    subtotal: Number(row.subtotal),
    shipping: Number(row.shipping),
    total: Number(row.total),
    items,
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

export async function getSettings(): Promise<SiteSettings> {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { data } = await sb.from("settings").select("*").eq("id", "site").maybeSingle();
      if (data?.value) return { ...defaultSettings, ...(data.value as Partial<SiteSettings>) };
    }
  }
  const store = await localGetStore();
  return { ...defaultSettings, ...store.settings };
}

export async function saveSettings(settings: SiteSettings) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb
        .from("settings")
        .upsert({ id: "site", value: settings, updated_at: new Date().toISOString() });
      if (!error) return;
    }
  }
  await localMutate((s) => {
    s.settings = settings;
  });
}

export async function getProducts(opts?: { includeUnpublished?: boolean }) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      let q = sb.from("products").select("*").order("created_at", { ascending: false });
      if (!opts?.includeUnpublished) q = q.eq("published", true);
      const { data, error } = await q;
      if (!error && data) return data.map((row) => mapProduct(row as Record<string, unknown>));
    }
  }
  const store = await localGetStore();
  return store.products.filter((p) => opts?.includeUnpublished || p.published);
}

export async function getProduct(slug: string) {
  const products = await getProducts({ includeUnpublished: true });
  return products.find((p) => p.slug === slug || p.id === slug) ?? null;
}

export async function upsertProduct(product: Product) {
  if (!product.id) product.id = `prod_${crypto.randomUUID()}`;
  if (!product.slug) product.slug = slugify(product.name);
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("products").upsert({
        id: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        badge: product.badge,
        category: product.category,
        description: product.description,
        material: product.material,
        fit: product.fit,
        care: product.care,
        shipping_note: product.shippingNote,
        featured: product.featured,
        is_new: product.isNew,
        published: product.published,
        colors: product.colors,
        sizes: product.sizes,
        quantity: product.quantity,
        images: product.images,
        created_at: product.createdAt || new Date().toISOString(),
      });
      if (!error) return product;
    }
  }
  await localMutate((s) => {
    const i = s.products.findIndex((p) => p.id === product.id);
    if (i >= 0) s.products[i] = product;
    else s.products.unshift(product);
  });
  return product;
}

type StockLine = { productId: string; quantity: number };

function totalsByProduct(items: StockLine[]) {
  const totals = new Map<string, number>();
  for (const i of items) totals.set(i.productId, (totals.get(i.productId) ?? 0) + i.quantity);
  return totals;
}

/** Decrements stock for every line, or none of them if any product lacks enough stock. */
export async function reserveStock(items: StockLine[]): Promise<boolean> {
  const totals = totalsByProduct(items);
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const taken: StockLine[] = [];
      for (const [productId, qty] of totals) {
        const { data } = await sb.from("products").select("quantity").eq("id", productId).maybeSingle();
        const current = Number(data?.quantity ?? 0);
        let ok = Boolean(data) && current >= qty;
        if (ok) {
          // Conditional on the value we read, so two simultaneous checkouts can't both take the last piece.
          const { data: updated } = await sb
            .from("products")
            .update({ quantity: current - qty })
            .eq("id", productId)
            .eq("quantity", current)
            .select("id");
          ok = Boolean(updated?.length);
        }
        if (!ok) {
          await releaseStock(taken);
          return false;
        }
        taken.push({ productId, quantity: qty });
      }
      return true;
    }
  }
  let ok = true;
  await localMutate((s) => {
    for (const [productId, qty] of totals) {
      const p = s.products.find((x) => x.id === productId);
      if (!p || p.quantity < qty) ok = false;
    }
    if (!ok) return;
    for (const [productId, qty] of totals) {
      const p = s.products.find((x) => x.id === productId);
      if (p) p.quantity -= qty;
    }
  });
  return ok;
}

export async function releaseStock(items: StockLine[]) {
  const totals = totalsByProduct(items);
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      for (const [productId, qty] of totals) {
        const { data } = await sb.from("products").select("quantity").eq("id", productId).maybeSingle();
        if (data) {
          await sb
            .from("products")
            .update({ quantity: Number(data.quantity ?? 0) + qty })
            .eq("id", productId);
        }
      }
      return;
    }
  }
  await localMutate((s) => {
    for (const [productId, qty] of totals) {
      const p = s.products.find((x) => x.id === productId);
      if (p) p.quantity += qty;
    }
  });
}

export async function deleteProduct(id: string) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("products").delete().eq("id", id);
      if (!error) return;
    }
  }
  await localMutate((s) => {
    s.products = s.products.filter((p) => p.id !== id);
  });
}

export async function getReviews(opts?: { productId?: string | null; home?: boolean; includeUnpublished?: boolean }) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      let q = sb.from("reviews").select("*").order("created_at", { ascending: false });
      if (!opts?.includeUnpublished) q = q.eq("published", true);
      if (opts?.home) q = q.is("product_id", null);
      if (opts?.productId) q = q.eq("product_id", opts.productId);
      const { data, error } = await q;
      if (!error && data) {
        return data.map((row) => ({
          id: String(row.id),
          productId: (row.product_id as string | null) ?? null,
          author: String(row.author),
          city: String(row.city ?? ""),
          rating: Number(row.rating ?? 5),
          body: String(row.body),
          verified: Boolean(row.verified),
          published: Boolean(row.published),
          createdAt: String(row.created_at),
        })) as Review[];
      }
    }
  }
  const store = await localGetStore();
  return store.reviews.filter((r) => {
    if (!opts?.includeUnpublished && !r.published) return false;
    if (opts?.home) return r.productId == null;
    if (opts?.productId) return r.productId === opts.productId;
    return true;
  });
}

export async function addReview(review: Omit<Review, "id" | "createdAt">) {
  const next: Review = {
    ...review,
    id: `rev_${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
  };
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("reviews").insert({
        id: next.id,
        product_id: next.productId,
        author: next.author,
        city: next.city,
        rating: next.rating,
        body: next.body,
        verified: next.verified,
        published: next.published,
        created_at: next.createdAt,
      });
      if (!error) return next;
    }
  }
  await localMutate((s) => {
    s.reviews.unshift(next);
  });
  return next;
}

export async function updateReview(id: string, patch: Partial<Review>) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb
        .from("reviews")
        .update({
          published: patch.published,
          body: patch.body,
          rating: patch.rating,
        })
        .eq("id", id);
      if (!error) return;
    }
  }
  await localMutate((s) => {
    const r = s.reviews.find((x) => x.id === id);
    if (r) Object.assign(r, patch);
  });
}

export async function deleteReview(id: string) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("reviews").delete().eq("id", id);
      if (!error) return;
    }
  }
  await localMutate((s) => {
    s.reviews = s.reviews.filter((r) => r.id !== id);
  });
}

export async function getPage(slug: string) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { data } = await sb.from("pages").select("*").eq("slug", slug).maybeSingle();
      if (data) {
        return {
          slug: data.slug,
          title: data.title,
          eyebrow: data.eyebrow ?? "",
          body: data.body ?? "",
          sections: (data.sections as PageContent["sections"]) ?? [],
        } as PageContent;
      }
    }
  }
  const store = await localGetStore();
  return store.pages.find((p) => p.slug === slug) ?? seedPages.find((p) => p.slug === slug) ?? null;
}

export async function getPages() {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { data, error } = await sb.from("pages").select("*").order("slug");
      if (!error && data?.length) {
        return data.map((p) => ({
          slug: p.slug,
          title: p.title,
          eyebrow: p.eyebrow ?? "",
          body: p.body ?? "",
          sections: (p.sections as PageContent["sections"]) ?? [],
        })) as PageContent[];
      }
    }
  }
  const store = await localGetStore();
  return store.pages;
}

export async function savePage(page: PageContent) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("pages").upsert({
        slug: page.slug,
        title: page.title,
        eyebrow: page.eyebrow,
        body: page.body,
        sections: page.sections,
        updated_at: new Date().toISOString(),
      });
      if (!error) return;
    }
  }
  await localMutate((s) => {
    const i = s.pages.findIndex((p) => p.slug === page.slug);
    if (i >= 0) s.pages[i] = page;
    else s.pages.push(page);
  });
}

export async function createOrder(input: Omit<Order, "id" | "orderNumber" | "createdAt" | "status"> & { status?: OrderStatus }) {
  const createdAt = new Date().toISOString();
  const seq = Math.floor(Date.now() / 1000) % 10000;
  const order: Order = {
    ...input,
    id: crypto.randomUUID(),
    orderNumber: orderNumberFrom(new Date(), seq),
    status: input.status ?? "pending",
    createdAt,
  };

  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("orders").insert({
        id: order.id,
        order_number: order.orderNumber,
        full_name: order.fullName,
        phone: order.phone,
        email: order.email,
        address: order.address,
        city: order.city,
        postal_code: order.postalCode,
        instructions: order.instructions,
        payment_method: order.paymentMethod,
        status: order.status,
        subtotal: order.subtotal,
        shipping: order.shipping,
        total: order.total,
        items: order.items,
        created_at: order.createdAt,
      });
      if (!error) {
        for (const item of order.items) {
          const { data } = await sb.from("products").select("quantity").eq("id", item.productId).maybeSingle();
          if (data) {
            await sb
              .from("products")
              .update({ quantity: Math.max(0, Number(data.quantity ?? 0) - item.quantity) })
              .eq("id", item.productId);
          }
        }
        return order;
      }
    }
  }

  await localMutate((s) => {
    s.orders.unshift(order);
    for (const item of order.items) {
      const product = s.products.find((p) => p.id === item.productId);
      if (product) product.quantity = Math.max(0, (product.quantity ?? 0) - item.quantity);
    }
  });
  return order;
}

export async function getOrders() {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { data, error } = await sb.from("orders").select("*").order("created_at", { ascending: false });
      if (!error && data) {
        return data.map((row) =>
          mapOrder(row as Record<string, unknown>, (row.items as Order["items"]) ?? []),
        );
      }
    }
  }
  const store = await localGetStore();
  return store.orders;
}

export async function getOrder(id: string) {
  const orders = await getOrders();
  return orders.find((o) => o.id === id || o.orderNumber === id) ?? null;
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("orders").update({ status }).eq("id", id);
      if (!error) return;
    }
  }
  await localMutate((s) => {
    const o = s.orders.find((x) => x.id === id);
    if (o) o.status = status;
  });
}

export async function deleteOrder(id: string) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("orders").delete().eq("id", id);
      if (!error) return;
    }
  }
  await localMutate((s) => {
    s.orders = s.orders.filter((o) => o.id !== id);
  });
}

export async function addSubscriber(email: string) {
  const next: Subscriber = {
    id: crypto.randomUUID(),
    email: email.trim().toLowerCase(),
    createdAt: new Date().toISOString(),
  };
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("subscribers").upsert({
        id: next.id,
        email: next.email,
        created_at: next.createdAt,
      });
      if (!error) return next;
    }
  }
  await localMutate((s) => {
    if (!s.subscribers.some((x) => x.email === next.email)) s.subscribers.unshift(next);
  });
  return next;
}

export async function getSubscribers() {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { data, error } = await sb.from("subscribers").select("*").order("created_at", { ascending: false });
      if (!error && data) {
        return data.map((r) => ({
          id: String(r.id),
          email: String(r.email),
          createdAt: String(r.created_at),
        })) as Subscriber[];
      }
    }
  }
  const store = await localGetStore();
  return store.subscribers;
}

export async function deleteSubscriber(id: string) {
  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.from("subscribers").delete().eq("id", id);
      if (!error) return;
    }
  }
  await localMutate((s) => {
    s.subscribers = s.subscribers.filter((x) => x.id !== id);
  });
}

export { seedProducts };
