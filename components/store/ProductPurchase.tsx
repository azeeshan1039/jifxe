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

export function ProductPurchase({ product }: { product: Product }) {
  const router = useRouter();
  const [color, setColor] = useState(product.colors[0]?.name ?? "Black");
  const [size, setSize] = useState(product.sizes[1] ?? "M");
  const [qty, setQty] = useState(1);
  const [pending, setPending] = useState(false);

  async function add(goCheckout = false) {
    setPending(true);
    const fd = new FormData();
    fd.set("slug", product.slug);
    fd.set("color", color);
    fd.set("size", size);
    fd.set("quantity", String(qty));
    await addToCartAction(fd);
    setPending(false);
    router.refresh();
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

      <p className="stock">
        <i /> IN STOCK — READY TO SHIP
      </p>

      <div className="buy-row">
        <div className="quantity">
          <button type="button" onClick={() => setQty((n) => Math.max(1, n - 1))} aria-label="Decrease quantity">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M5 12h14" />
            </svg>
          </button>
          <span>{qty}</span>
          <button type="button" onClick={() => setQty((n) => n + 1)} aria-label="Increase quantity">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M5 12h14M12 5v14" />
            </svg>
          </button>
        </div>
        <button type="button" disabled={pending} onClick={() => add(false)} className="btn btn-dark add-btn">
          {pending ? "ADDING…" : "ADD TO BAG"} <BagIcon />
        </button>
      </div>
      <button type="button" disabled={pending} onClick={() => add(true)} className="btn btn-outline full mt-[10px]">
        BUY NOW — PROCEED TO CHECKOUT
      </button>
      <div className="payment-note">
        <strong>ONLINE PAYMENT</strong>
        <span>After you place your order, our team will contact you to complete payment.</span>
      </div>
    </div>
  );
}
