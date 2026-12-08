import { cookies } from "next/headers";
import type { CartItem } from "@/lib/types";

export const CART_COOKIE = "jifxe_cart";

export async function getCart(): Promise<CartItem[]> {
  const jar = await cookies();
  const raw = jar.get(CART_COOKIE)?.value;
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as CartItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function setCart(items: CartItem[]) {
  const jar = await cookies();
  jar.set(CART_COOKIE, JSON.stringify(items), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export function cartCount(items: CartItem[]) {
  return items.reduce((n, i) => n + i.quantity, 0);
}

export function cartSubtotal(items: CartItem[]) {
  return items.reduce((n, i) => n + i.price * i.quantity, 0);
}

export function mergeItem(items: CartItem[], next: CartItem) {
  const i = items.findIndex(
    (x) => x.productId === next.productId && x.color === next.color && x.size === next.size,
  );
  if (i >= 0) {
    const copy = [...items];
    copy[i] = { ...copy[i], quantity: copy[i].quantity + next.quantity };
    return copy;
  }
  return [...items, next];
}
