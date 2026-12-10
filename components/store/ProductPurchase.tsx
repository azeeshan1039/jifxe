"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { addToCartAction } from "@/app/actions/cart";
import type { Product } from "@/lib/types";

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M5 8h14l-1 13H6L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </svg>
  );
}

export function ProductPurchase({ product, inBag = 0 }: { product: Product; inBag?: number }) {
  const router = useRouter();
  const [color, setColor] = useState(product.colors[0]?.name ?? "Black");
  const [size, setSize] = useState(product.sizes[1] ?? "M");
  const [qtyState, setQty] = useState(1);
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  const soldOut = product.quantity <= 0;
  const available = Math.max(0, product.quantity - inBag);
  const qty = Math.min(qtyState, Math.max(1, available));

  async function add(goCheckout = false) {
    if (goCheckout && available === 0 && inBag > 0) {
      router.push("/checkout");
      return;
    }
    setPending(true);
    setMessage("");
    const fd = new FormData();
    fd.set("slug", product.slug);
    fd.set("color", color);
    fd.set("size", size);
    fd.set("quantity", String(qty));
    const res = await addToCartAction(fd);
    setPending(false);
    router.refresh();
    if (!res.ok) {
      setMessage(res.error);
      return;
    }
    setQty(1);
    if (res.capped) setMessage(`Only ${res.added} more could be added — that's all we have.`);
    if (goCheckout) router.push("/checkout");
  }

  return (
    <div>
      <div className="selector">
        <div className="selector-label">
          <span>
            COLOR: <b>{color.toUpperCase()}</b>
          </span>
        </div>
        <div className="selector-options">
          {product.colors.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => setColor(c.name)}
              className={`color-option ${color === c.name ? "active" : ""}`}
            >
              <i className="h-[13px] w-[13px] rounded-full" style={{ background: c.hex }} />
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="selector">
        <div className="selector-label">
          <span>
            SIZE: <b>{size}</b>
          </span>
          <Link href="/size-guide">SIZE GUIDE</Link>
        </div>
        <div className="selector-options">
          {product.sizes.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`size-option ${size === s ? "active" : ""}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <p className={`stock ${soldOut ? "out" : ""}`}>
        <i />{" "}
        {soldOut
          ? "OUT OF STOCK"
          : available === 0
            ? "ALL AVAILABLE PIECES ARE IN YOUR BAG"
            : available <= 3
              ? `ONLY ${available} LEFT — READY TO SHIP`
              : "IN STOCK — READY TO SHIP"}
      </p>

      <div className="buy-row">
        <div className="quantity">
          <button
            type="button"
            disabled={qty <= 1}
            onClick={() => setQty(Math.max(1, qty - 1))}
            aria-label="Decrease quantity"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M5 12h14" />
            </svg>
          </button>
          <span>{qty}</span>
          <button
            type="button"
            disabled={qty >= available}
            onClick={() => setQty(Math.min(available, qty + 1))}
            aria-label="Increase quantity"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M5 12h14M12 5v14" />
            </svg>
          </button>
        </div>
        <button
          type="button"
          disabled={pending || available === 0}
          onClick={() => add(false)}
          className="btn btn-dark add-btn"
        >
          {pending ? "ADDING…" : soldOut ? "SOLD OUT" : "ADD TO BAG"} <BagIcon />
        </button>
      </div>
      <button
        type="button"
        disabled={pending || soldOut}
        onClick={() => add(true)}
        className="btn btn-outline full mt-[10px]"
      >
        BUY NOW — PROCEED TO CHECKOUT
      </button>
      {message && <p className="mt-3 text-[11px] text-red-700">{message}</p>}
      <div className="payment-note">
        <strong>ONLINE PAYMENT</strong>
        <span>After you place your order, our team will contact you to complete payment.</span>
      </div>
    </div>
  );
}
