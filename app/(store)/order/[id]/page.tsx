import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getOrder, getSettings } from "@/lib/db";
import { formatPkr } from "@/lib/format";

export const metadata: Metadata = { title: "Order confirmed" };

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [order, settings] = await Promise.all([getOrder(id), getSettings()]);
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="label text-ink">ORDER CONFIRMED</p>
      <h1 className="display-page my-[25px]">THANK YOU.</h1>
      <p className="mt-6 text-[15px] leading-7 text-mute">
        Your order {order.orderNumber} has been received. We will confirm by phone
        {order.paymentMethod === "online"
          ? ` and contact you on WhatsApp (${settings.whatsapp}) to coordinate payment.`
          : " and collect cash on delivery."}
      </p>
      <div className="mt-10 border border-line p-6 text-[14px]">
        <p className="text-[12px] tracking-[0.16em]">SUMMARY</p>
        <ul className="mt-4 space-y-2">
          {order.items.map((i) => (
            <li key={`${i.productId}-${i.size}-${i.color}`} className="flex justify-between">
              <span>
                {i.name} · {i.color} / {i.size} × {i.quantity}
              </span>
              <span>{formatPkr(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-line pt-4 font-medium">
          <span>TOTAL</span>
          <span>{formatPkr(order.total)}</span>
        </div>
        <p className="mt-4 text-[12px] text-mute">
          {order.fullName} · {order.city} · {order.paymentMethod === "cod" ? "Cash on Delivery" : "Online / WhatsApp"}
        </p>
      </div>
      <Link href="/shop" className="text-link mt-10">
        CONTINUE SHOPPING
      </Link>
    </div>
  );
}
