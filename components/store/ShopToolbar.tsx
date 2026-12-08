"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";

type Query = {
  q?: string;
  category?: string;
  size?: string;
  color?: string;
  sort?: string;
  new?: string;
  max?: string;
};

function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </svg>
  );
}

export function ShopToolbar({
  count,
  query,
  colors,
  children,
}: {
  count: number;
  query: Query;
  colors: { hex: string; name: string }[];
  children: ReactNode;
}) {
  const router = useRouter();
  const [max, setMax] = useState(query.max ?? "25000");
  const [sheet, setSheet] = useState(false);
  const [q, setQ] = useState(query.q ?? "");

  function push(next: Query) {
    const params = new URLSearchParams();
    const merged = { ...query, ...next };
    Object.entries(merged).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    router.push(`/shop?${params.toString()}`);
  }

  return (
    <div className="shop-layout">
      <aside className={`filters ${sheet ? "visible" : ""}`}>
        <div className="filter-title">
          <span>FILTERS</span>
          <button type="button" aria-label="Close filters" onClick={() => setSheet(false)}>
            ×
          </button>
        </div>

        <div className="filter-group">
          <div className="filter-name">
            CATEGORY <span>−</span>
          </div>
          <label>
            <input
              type="checkbox"
              checked={!query.category || query.category === "Coats & Cardigans"}
              onChange={() => push({ category: query.category ? "" : "Coats & Cardigans" })}
            />
            Coats & Cardigans <span>({count})</span>
          </label>
        </div>

        <div className="filter-group">
          <div className="filter-name">
            SIZE <span>−</span>
          </div>
          <div>
            {["S", "M", "L", "XL"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => push({ size: query.size === s ? "" : s })}
                className={`size-chip ${query.size === s ? "active" : ""}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="filter-group">
          <div className="filter-name">
            PRICE <span>−</span>
          </div>
          <input
            type="range"
            min={5000}
            max={25000}
            step={500}
            value={max}
            onChange={(e) => setMax(e.target.value)}
            onMouseUp={() => push({ max })}
            onTouchEnd={() => push({ max })}
            className="w-full accent-black"
          />
          <div className="mt-2 flex justify-between text-[8px] text-[#777]">
            <span>PKR 5,000</span>
            <span>PKR {Number(max).toLocaleString("en-US")}</span>
          </div>
        </div>

        <div className="filter-group">
          <div className="filter-name">
            COLOR <span>−</span>
          </div>
          <div className="filter-swatches">
            {colors.map((c) => (
              <button
                key={c.name}
                type="button"
                title={c.name}
                onClick={() => push({ color: query.color === c.name ? "" : c.name })}
                className={query.color === c.name ? "active" : ""}
                style={{ background: c.hex }}
              />
            ))}
          </div>
        </div>
      </aside>

      {sheet && (
        <button type="button" aria-label="Close filters" className="filter-backdrop" onClick={() => setSheet(false)} />
      )}

      <div className="shop-main">
        <div className="shop-toolbar">
          <button type="button" className="filter-trigger" onClick={() => setSheet(true)}>
            FILTER +
          </button>
          <form
            className="shop-search"
            onSubmit={(e) => {
              e.preventDefault();
              push({ q });
            }}
          >
            <SearchIcon />
            <input
              name="q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onBlur={() => {
                if (q !== (query.q ?? "")) push({ q });
              }}
              placeholder="SEARCH COLLECTION"
            />
          </form>
          <span>{count} PIECES</span>
          <label>
            SORT BY
            <select value={query.sort ?? "featured"} onChange={(e) => push({ sort: e.target.value })}>
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </label>
        </div>
        {children}
      </div>
    </div>
  );
}
