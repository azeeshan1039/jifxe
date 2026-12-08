"use server";

import { redirect } from "next/navigation";
import { cartSubtotal, getCart, setCart } from "@/lib/cart";
import { createOrder, getSettings } from "@/lib/db";
import { shippingCost } from "@/lib/format";
import type { PaymentMethod } from "@/lib/types";

export async function placeOrderAction(formData: FormData) {
  const cart = await getCart();
  if (!cart.length) redirect("/bag");

  const settings = await getSettings();
  const subtotal = cartSubtotal(cart);
  const shipping = shippingCost(
    subtotal,
    settings.shippingFee,
    settings.freeShippingThreshold,
  );

  const fullName = String(formData.get("fullName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();
  if (!fullName || !phone || !address || !city) {
    redirect("/checkout?error=missing");
  }

  const order = await createOrder({
    fullName,
    phone,
    email: String(formData.get("email") ?? "").trim(),
    address,
    city,
    postalCode: String(formData.get("postalCode") ?? "").trim(),
    instructions: String(formData.get("instructions") ?? "").trim(),
    paymentMethod: (String(formData.get("paymentMethod") ?? "cod") as PaymentMethod) || "cod",
    subtotal,
    shipping,
    total: subtotal + shipping,
    items: cart,
  });

  await setCart([]);
  redirect(`/order/${order.id}`);
}
