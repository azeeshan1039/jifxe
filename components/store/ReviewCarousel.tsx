"use client";

import { useState } from "react";
import { Stars } from "@/components/store/Stars";
import type { Review } from "@/lib/types";

export function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  const [i, setI] = useState(0);
  if (!reviews.length) return null;

  return (
    <section className="bg-[#f5f5f3] px-[4vw] py-[90px] md:px-[5vw]">
      <div className="mb-[62px] flex items-end justify-between">
        <div>
          <p className="label mb-5 text-ink">03 — WORN & LOVED</p>
          <h2 className="display-section mt-5">IN THEIR WORDS.</h2>
        </div>
        <div className="hidden gap-2 md:flex">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => setI((v) => (v - 1 + reviews.length) % reviews.length)}
            className="h-[45px] w-[45px] border border-[#aaa]"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => setI((v) => (v + 1) % reviews.length)}
            className="h-[45px] w-[45px] border border-[#aaa]"
          >
            →
          </button>
        </div>
      </div>
      <div className="grid border-t border-[#bbb] md:grid-cols-3">
        {reviews.map((r, idx) => (
          <article
            key={r.id}
            className={`border-[#bbb] py-[35px] pr-[35px] md:border-r md:last:border-r-0 md:[&:not(:first-child)]:pl-[35px] ${idx === i ? "" : "max-md:hidden"}`}
          >
            <div className="mb-0 flex items-center justify-between">
              <strong className="font-display text-[11px] font-medium tracking-[0.1em]">{r.author}</strong>
              <span className="text-[8px] tracking-[0.12em] text-[#777]">
                {r.verified ? "VERIFIED PURCHASE" : ""}
              </span>
            </div>
            <Stars rating={r.rating} />
            <p className="min-h-[125px] font-display text-[20px] font-light leading-[1.55] tracking-[-0.02em]">
              “{r.body}”
            </p>
            <time className="mt-6 block text-[8px] tracking-[0.15em] text-[#777]">{r.city}</time>
          </article>
        ))}
      </div>
    </section>
  );
}
