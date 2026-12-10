"use server";

import { revalidatePath } from "next/cache";
import { getCart, mergeItem, setCart } from "@/lib/cart";
import { getProduct } from "@/lib/db";
import type { CartItem } from "@/lib/types";

function inCart(cart: CartItem[], productId: string, except?: { color: string; size: string }) {
  return cart
    .filter(
      (i) =>
        i.productId === productId &&
        !(except && i.color === except.color && i.size === except.size),
    )
    .reduce((n, i) => n + i.quantity, 0);
}

export async function addToCartAction(formData: FormData) {
  const slug = String(formData.get("slug") ?? "");
  const color = String(formData.get("color") ?? "");
  const size = String(formData.get("size") ?? "M");
  const requested = Math.max(1, Number(formData.get("quantity") ?? 1));
  const product = await getProduct(slug);
  if (!product) return { ok: false as const, error: "Product not found" };

  const cart = await getCart();
  const room = product.quantity - inCart(cart, product.id);
  if (product.quantity <= 0) return { ok: false as const, error: "This piece is out of stock." };
  if (room <= 0) {
    return {
      ok: false as const,
      error: `Only ${product.quantity} available — all of them are already in your bag.`,
    };
  }
  const quantity = Math.min(requested, room);

  const item: CartItem = {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: product.images[0]?.url ?? "",
    color: color || product.colors[0]?.name || "Black",
    size,
    quantity,
  };
  await setCart(mergeItem(cart, item));
  revalidatePath("/", "layout");
  return { ok: true as const, added: quantity, capped: quantity < requested };
}

export async function updateQtyAction(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");
  const color = String(formData.get("color") ?? "");
  const size = String(formData.get("size") ?? "");
  const cart = await getCart();
  const product = await getProduct(productId);
  const room = Math.max(0, (product?.quantity ?? 0) - inCart(cart, productId, { color, size }));
  const quantity = Math.min(room, Math.max(0, Number(formData.get("quantity") ?? 0)));
  const next =
    quantity <= 0
      ? cart.filter((i) => !(i.productId === productId && i.color === color && i.size === size))
      : cart.map((i) =>
          i.productId === productId && i.color === color && i.size === size
            ? { ...i, quantity }
            : i,
        );
  await setCart(next);
  revalidatePath("/", "layout");
}

export async function removeItemAction(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");
  const color = String(formData.get("color") ?? "");
  const size = String(formData.get("size") ?? "");
  const cart = await getCart();
  await setCart(
    cart.filter((i) => !(i.productId === productId && i.color === color && i.size === size)),
  );
  revalidatePath("/", "layout");
}

export async function clearCartAction() {
  await setCart([]);
  revalidatePath("/", "layout");
}
