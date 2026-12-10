"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cartSubtotal, getCart, setCart } from "@/lib/cart";
import { createOrder, getSettings, releaseStock, reserveStock } from "@/lib/db";
import { sendOrderPlacedEmail } from "@/lib/email";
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

  if (!(await reserveStock(cart))) redirect("/bag?error=stock");

  let order;
  try {
    order = await createOrder({
      fullName,
      phone,
      email: String(formData.get("email") ?? "").trim(),
      address,
      city,
      postalCode: String(formData.get("postalCode") ?? "").trim(),
      instructions: String(formData.get("instructions") ?? "").trim(),
      paymentMethod: "online" as PaymentMethod,
      subtotal,
      shipping,
      total: subtotal + shipping,
      items: cart,
    });
  } catch (err) {
    await releaseStock(cart);
    throw err;
  }

  try {
    await sendOrderPlacedEmail(order);
  } catch (err) {
    console.error(`[email] Failed to send notification for ${order.orderNumber}`, err);
  }

  await setCart([]);
  revalidatePath("/", "layout");
  redirect(`/order/${order.id}`);
}
