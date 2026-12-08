"use server";

import { revalidatePath } from "next/cache";
import { addReview, addSubscriber } from "@/lib/db";

export async function subscribeAction(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  if (!email || !email.includes("@")) return { ok: false as const, error: "Enter a valid email." };
  await addSubscriber(email);
  return { ok: true as const };
}

export async function writeReviewAction(formData: FormData) {
  const productId = String(formData.get("productId") ?? "") || null;
  const author = String(formData.get("author") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const rating = Math.min(5, Math.max(1, Number(formData.get("rating") ?? 5)));
  if (!author || !body) return { ok: false as const, error: "Please add your name and review." };
  await addReview({
    productId,
    author: author.toUpperCase(),
    city: city.toUpperCase(),
    rating,
    body,
    verified: false,
    published: false,
  });
  revalidatePath("/", "layout");
  return { ok: true as const };
}
