"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { addToCartAction } from "@/app/actions/cart";
import { formatPkr } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(product.sizes[1] ?? product.sizes[0] ?? "M");
  const [color, setColor] = useState(product.colors[0]?.name ?? "Black");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const hover = product.images.find((i) => i.isHover) ?? product.images[1];
  const main = product.images[0];
  const soldOut = product.quantity <= 0;

  async function quickAdd() {
    setPending(true);
    setError("");
    const fd = new FormData();
    fd.set("slug", product.slug);
    fd.set("size", size);
    fd.set("color", color);
    fd.set("quantity", "1");
    const res = await addToCartAction(fd);
    setPending(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setOpen(false);
  }

  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`} className="product-image">
        {main && (
          <Image
            src={main.url}
            alt={main.alt || product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover"
          />
        )}
        {hover && (
          <Image
            src={hover.url}
            alt={hover.alt || product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="hover-image object-cover"
          />
        )}
        {soldOut ? (
          <span className="product-tag">Sold Out</span>
        ) : (
          product.badge && <span className="product-tag">{product.badge}</span>
        )}
      </Link>
      <div className="product-info">
        <Link href={`/product/${product.slug}`}>
          <h3>{product.name}</h3>
        </Link>
        <p>{formatPkr(product.price)}</p>
        <div className="product-meta">
          <div className="swatches">
            {product.colors.map((c) => (
              <i key={c.name} title={c.name} style={{ background: c.hex }} />
            ))}
          </div>
          {soldOut ? (
            <span className="quick-add">SOLD OUT</span>
          ) : (
            <button type="button" className="quick-add" onClick={() => setOpen(true)}>
              QUICK ADD +
            </button>
          )}
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/40 p-4 md:items-center">
          <div className="w-full max-w-md bg-paper p-6">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="product-name">{product.name}</p>
                <p className="product-price mt-1">{formatPkr(product.price)}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="text-[10px] tracking-[0.15em]">
                CLOSE
              </button>
            </div>
            <p className="label mb-2 text-ink">COLOR</p>
            <div className="mb-5 flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setColor(c.name)}
                  className={`flex h-11 items-center gap-[9px] border px-4 text-[10px] ${color === c.name ? "border-black shadow-[inset_0_0_0_1px_#000]" : "border-[#ccc]"}`}
                >
                  <span className="h-[13px] w-[13px] rounded-full" style={{ background: c.hex }} />
                  {c.name}
                </button>
              ))}
            </div>
            <p className="label mb-2 text-ink">SIZE</p>
            <div className="mb-6 flex gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`h-11 w-[51px] border text-[10px] ${size === s ? "border-black shadow-[inset_0_0_0_1px_#000]" : "border-[#ccc]"}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button type="button" disabled={pending} onClick={quickAdd} className="btn btn-dark w-full">
              {pending ? "ADDING…" : "ADD TO BAG"}
            </button>
            {error && <p className="mt-3 text-[11px] text-red-700">{error}</p>}
          </div>
        </div>
      )}
    </article>
  );
}
