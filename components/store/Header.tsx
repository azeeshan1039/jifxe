"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/BrandLogo";

const shopLinks = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?category=Coats+%26+Cardigans", label: "Coats & Cardigans" },
  { href: "/shop?new=1", label: "New Arrivals" },
];

export function Header({ cartCount }: { cartCount: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const onHome = pathname === "/";
  const onShop = pathname.startsWith("/shop") || pathname.startsWith("/product");

  useEffect(() => {
    setOpen(false);
    setShopOpen(false);
  }, [pathname]);

  return (
    <header className="relative sticky top-0 z-50 grid h-[76px] grid-cols-[1fr_auto_1fr] items-center border-b border-[#e5e5e5] bg-white/96 px-[3.5vw] backdrop-blur-[12px]">
      <div className="flex items-center">
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center md:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="flex flex-col gap-1.5">
            <span className="block h-px w-5 bg-ink" />
            <span className="block h-px w-5 bg-ink" />
          </span>
        </button>
        <span className="hidden md:inline-flex">
          <BrandLogo />
        </span>
      </div>

      <div className="flex justify-center">
        <span className="md:hidden">
          <BrandLogo size="sm" />
        </span>
        <nav className="hidden items-center gap-[38px] md:flex">
          <Link href="/" className={`nav-link ${onHome ? "active" : ""}`}>
            HOME
          </Link>
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <Link href="/shop" className={`nav-link ${onShop ? "active" : ""}`}>
              SHOP{" "}
              <span className={`text-[12px] transition-transform ${shopOpen ? "rotate-180" : ""}`}>
                ⌄
              </span>
            </Link>
            {shopOpen && (
              <div className="absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 border border-line bg-paper">
                {shopLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="flex h-[46px] items-center border-b border-line px-5 text-[10px] tracking-[0.14em] last:border-b-0 hover:bg-mist"
                  >
                    {l.label.toUpperCase()}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>
      </div>

      <div className="flex items-center justify-end gap-6">
        <Link href="/shop" aria-label="Search" className="flex h-11 w-11 items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3-3" />
          </svg>
        </Link>
        <Link href="/bag" aria-label="Shopping bag" className="relative flex h-11 items-center gap-[3px]">
          <svg width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 8h12l-1 13H7L6 8z" />
            <path d="M9 8V7a3 3 0 0 1 6 0v1" />
          </svg>
          {cartCount > 0 && (
            <span className="flex h-[17px] w-[17px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-black text-[9px] leading-[17px] text-white">
              {cartCount}
            </span>
          )}
        </Link>
      </div>

      {open && (
        <div className="absolute left-0 right-0 top-[76px] border-b border-line bg-paper px-6 py-8 md:hidden">
          <div className="flex flex-col gap-5 text-[10px] tracking-[0.15em]">
            <Link href="/">HOME</Link>
            {shopLinks.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label.toUpperCase()}
              </Link>
            ))}
            <Link href="/contact">CONTACT</Link>
          </div>
        </div>
      )}
    </header>
  );
}
