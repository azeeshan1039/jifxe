"use client";

import { useEffect, useState } from "react";
import { formatDate, formatPkr } from "@/lib/format";
import type { Order } from "@/lib/types";

function paymentLabel(method: Order["paymentMethod"]) {
  if (method === "cod") return "Cash on Delivery";
  return "Online payment";
}

export function OrderDetailsModal({ order }: { order: Order }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-[11px] tracking-[0.12em] hover:underline"
      >
        VIEW DETAILS
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 md:p-10"
          onClick={() => setOpen(false)}
        >
          <div
            className="my-8 w-full max-w-2xl bg-paper p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`order-${order.id}-title`}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="label">ORDER</p>
                <h2 id={`order-${order.id}-title`} className="display-section mt-2 text-[32px]">
                  {order.orderNumber}
                </h2>
                <p className="mt-1 text-[12px] text-mute">{formatDate(order.createdAt)}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="shrink-0 pt-1 text-[11px] tracking-[0.14em] text-mute"
              >
                CLOSE
              </button>
            </div>

            <div className="mt-8 grid gap-6 text-sm md:grid-cols-2">
              <section>
                <p className="text-[11px] tracking-[0.16em] text-mute">CUSTOMER</p>
                <p className="mt-2 font-medium">{order.fullName}</p>
                <p className="mt-3 text-[11px] tracking-[0.16em] text-mute">PHONE</p>
                <a href={`tel:${order.phone.replace(/\s/g, "")}`} className="mt-1 block hover:underline">
                  {order.phone}
                </a>
                <p className="mt-3 text-[11px] tracking-[0.16em] text-mute">EMAIL</p>
                {order.email ? (
                  <a href={`mailto:${order.email}`} className="mt-1 block hover:underline">
                    {order.email}
                  </a>
                ) : (
                  <p className="mt-1 text-mute">Not provided</p>
                )}
              </section>
              <section>
                <p className="text-[11px] tracking-[0.16em] text-mute">SHIPPING ADDRESS</p>
                <p className="mt-2 whitespace-pre-line">{order.address}</p>
                <p className="mt-1">
                  {order.city}
                  {order.postalCode ? ` ${order.postalCode}` : ""}
                </p>
                {order.instructions && (
                  <>
                    <p className="mt-3 text-[11px] tracking-[0.16em] text-mute">INSTRUCTIONS</p>
                    <p className="mt-1">{order.instructions}</p>
                  </>
                )}
              </section>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-line pt-6 text-sm">
              <p>
                <span className="text-[11px] tracking-[0.16em] text-mute">PAYMENT</span>
                <span className="mt-1 block">{paymentLabel(order.paymentMethod)}</span>
              </p>
              <p>
                <span className="text-[11px] tracking-[0.16em] text-mute">STATUS</span>
                <span className="mt-1 block uppercase">{order.status}</span>
              </p>
            </div>

            <ul className="mt-6 border-t border-line pt-4 text-sm">
              {order.items.map((item) => (
                <li
                  key={`${item.productId}-${item.color}-${item.size}`}
                  className="flex justify-between gap-4 border-b border-line py-3"
                >
                  <span>
                    {item.name}
                    <span className="mt-1 block text-[11px] tracking-[0.12em] text-mute">
                      {item.color} / {item.size} × {item.quantity}
                    </span>
                  </span>
                  <span>{formatPkr(item.price * item.quantity)}</span>
                </li>
              ))}
              <li className="flex justify-between pt-3 text-mute">
                <span>Subtotal</span>
                <span>{formatPkr(order.subtotal)}</span>
              </li>
              <li className="flex justify-between pt-2 text-mute">
                <span>Shipping</span>
                <span>{order.shipping === 0 ? "Complimentary" : formatPkr(order.shipping)}</span>
              </li>
              <li className="flex justify-between pt-3 font-medium">
                <span>Total</span>
                <span>{formatPkr(order.total)}</span>
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
