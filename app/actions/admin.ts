"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import {
  deleteOrder,
  deleteProduct,
  deleteReview,
  deleteSubscriber,
  getOrder,
  releaseStock,
  reserveStock,
  savePage,
  saveSettings,
  updateOrderStatus,
  updateReview,
  upsertProduct,
} from "@/lib/db";
import { DEFAULT_CARE, DEFAULT_SHIPPING_NOTE } from "@/lib/catalog-defaults";
import { slugify } from "@/lib/format";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase/admin";
import type { OrderStatus, PageContent, Product, ProductBadge, SiteSettings } from "@/lib/types";

async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Unauthorized");
}

export async function saveProductAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") || `prod_${crypto.randomUUID()}`);
  const name = String(formData.get("name") ?? "").trim();
  const images = String(formData.get("images") ?? "")
    .split("\n")
    .map((u) => u.trim())
    .filter(Boolean)
    .map((url, i) => ({ url, alt: name, isHover: i === 1 }));
  const colors = String(formData.get("colors") ?? "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean)
    .map((pair) => {
      const [n, hex] = pair.split(":").map((s) => s.trim());
      return { name: n, hex: hex || "#111111" };
    });
  const sizes = String(formData.get("sizes") ?? "S,M,L,XL")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const product: Product = {
    id,
    name,
    slug: String(formData.get("slug") || slugify(name)),
    price: Number(formData.get("price") ?? 0),
    badge: (String(formData.get("badge") || "") as ProductBadge) || null,
    category: String(formData.get("category") || "Coats & Cardigans"),
    description: String(formData.get("description") ?? ""),
    material: String(formData.get("material") ?? ""),
    fit: String(formData.get("fit") ?? ""),
    care: String(formData.get("care") ?? "").trim() || DEFAULT_CARE,
    shippingNote: String(formData.get("shippingNote") ?? "").trim() || DEFAULT_SHIPPING_NOTE,
    featured: formData.get("featured") === "on",
    isNew: formData.get("isNew") === "on",
    published: formData.get("published") === "on",
    colors: colors.length ? colors : [{ name: "Black", hex: "#111111" }],
    sizes: sizes.length ? sizes : ["S", "M", "L", "XL"],
    quantity: Math.max(0, Number(formData.get("quantity") ?? 0)),
    images,
    createdAt: String(formData.get("createdAt") || new Date().toISOString()),
  };
  await upsertProduct(product);
  revalidatePath("/", "layout");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();
  await deleteProduct(String(formData.get("id")));
  revalidatePath("/", "layout");
}

export async function updateOrderAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const status = String(formData.get("status")) as OrderStatus;
  const returnTo = String(formData.get("returnTo") ?? "");
  const back = returnTo.startsWith("/admin/orders") ? returnTo : "/admin/orders";
  const order = await getOrder(id);
  if (!order) return;

  const wasCancelled = order.status === "cancelled";
  const nowCancelled = status === "cancelled";
  if (!wasCancelled && nowCancelled) {
    await releaseStock(order.items);
  } else if (wasCancelled && !nowCancelled) {
    if (!(await reserveStock(order.items))) redirect(`${back}?error=stock`);
  }

  await updateOrderStatus(order.id, status);
  revalidatePath("/", "layout");
  redirect(back);
}

export async function deleteOrderAction(formData: FormData) {
  await requireAdmin();
  await deleteOrder(String(formData.get("id")));
  revalidatePath("/admin/orders");
}

export async function reviewAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const op = String(formData.get("op"));
  if (op === "delete") await deleteReview(id);
  else await updateReview(id, { published: op === "publish" });
  revalidatePath("/", "layout");
}

export async function savePageAction(formData: FormData) {
  await requireAdmin();
  const sectionsRaw = String(formData.get("sections") ?? "");
  const sections: PageContent["sections"] = [];
  sectionsRaw.split("\n---\n").forEach((block) => {
    const [heading, ...rest] = block.split("\n");
    if (heading?.trim()) sections.push({ heading: heading.trim(), body: rest.join("\n").trim() });
  });
  await savePage({
    slug: String(formData.get("slug")),
    title: String(formData.get("title")),
    eyebrow: String(formData.get("eyebrow")),
    body: String(formData.get("body")),
    sections,
  });
  revalidatePath("/", "layout");
}

export async function saveSettingsAction(formData: FormData) {
  await requireAdmin();
  const settings: SiteSettings = {
    announcement: String(formData.get("announcement") ?? ""),
    shippingFee: Number(formData.get("shippingFee") ?? 200),
    freeShippingThreshold: Number(formData.get("freeShippingThreshold") ?? 20000),
    whatsapp: String(formData.get("whatsapp") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    location: String(formData.get("location") ?? "Lahore"),
    hours: String(formData.get("hours") ?? ""),
    instagram: String(formData.get("instagram") ?? ""),
    facebook: String(formData.get("facebook") ?? ""),
    pinterest: String(formData.get("pinterest") ?? ""),
    heroEyebrow: String(formData.get("heroEyebrow") ?? ""),
    heroTitle: String(formData.get("heroTitle") ?? ""),
    heroSubtitle: String(formData.get("heroSubtitle") ?? ""),
    collectionEyebrow: String(formData.get("collectionEyebrow") ?? ""),
    collectionTitle: String(formData.get("collectionTitle") ?? ""),
    collectionLabel: String(formData.get("collectionLabel") ?? ""),
    collectionHeading: String(formData.get("collectionHeading") ?? ""),
    collectionBody: String(formData.get("collectionBody") ?? ""),
    philosophyQuote: String(formData.get("philosophyQuote") ?? ""),
    philosophyBody: String(formData.get("philosophyBody") ?? ""),
  };
  await saveSettings(settings);
  revalidatePath("/", "layout");
}

export async function deleteSubscriberAction(formData: FormData) {
  await requireAdmin();
  await deleteSubscriber(String(formData.get("id")));
  revalidatePath("/admin/subscribers");
}

async function storeFile(file: File) {
  const rawExt = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const ext = rawExt || "jpg";
  const filename = `${crypto.randomUUID()}.${ext}`;

  if (isSupabaseConfigured()) {
    const sb = createAdminClient();
    if (sb) {
      const { error } = await sb.storage.from("product-images").upload(filename, file, {
        contentType: file.type || "image/jpeg",
        upsert: true,
      });
      if (error) return { ok: false as const, error: error.message };
      const { data } = sb.storage.from("product-images").getPublicUrl(filename);
      return { ok: true as const, url: data.publicUrl };
    }
  }

  const { mkdir, writeFile } = await import("fs/promises");
  const path = await import("path");
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), Buffer.from(await file.arrayBuffer()));
  return { ok: true as const, url: `/uploads/${filename}` };
}

export async function uploadImageAction(formData: FormData) {
  await requireAdmin();
  const file = formData.get("file");
  if (!(file instanceof File) || !file.size) return { ok: false as const, error: "No file" };
  return storeFile(file);
}

export async function uploadImagesAction(formData: FormData) {
  await requireAdmin();
  const files = formData.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
  if (!files.length) return { ok: false as const, error: "No files" };

  const urls: string[] = [];
  for (const file of files) {
    if (!file.type.startsWith("image/")) {
      return { ok: false as const, error: `${file.name} is not an image` };
    }
    const res = await storeFile(file);
    if (!res.ok) return res;
    urls.push(res.url);
  }
  return { ok: true as const, urls };
}
