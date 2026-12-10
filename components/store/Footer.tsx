import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import type { SiteSettings } from "@/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-[#333] bg-[#0a0a0a] px-[5vw] pb-[25px] pt-[70px] text-white">
      <div className="mb-[70px] flex items-start justify-between gap-8">
        <BrandLogo invert size="lg" />
        <p className="text-right text-[11px] leading-[1.8] text-[#888]">
          Quiet confidence.
          <br />
          Designed in Pakistan.
        </p>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        <div className="flex flex-col items-start gap-[13px]">
          <strong className="mb-[13px] font-display text-[9px] font-medium tracking-[0.17em] text-[#777]">
            SHOP
          </strong>
          <Link href="/shop" className="text-[11px] text-[#c2c2c2]">
            Shop All
          </Link>
          <Link href="/shop?category=Coats+%26+Cardigans" className="text-[11px] text-[#c2c2c2]">
            Coats & Cardigans
          </Link>
          <Link href="/shop?new=1" className="text-[11px] text-[#c2c2c2]">
            New Arrivals
          </Link>
        </div>

        <div className="flex flex-col items-start gap-[13px]">
          <strong className="mb-[13px] font-display text-[9px] font-medium tracking-[0.17em] text-[#777]">
            CLIENT SERVICES
          </strong>
          <Link href="/contact" className="text-[11px] text-[#c2c2c2]">
            Contact Us
          </Link>
          <Link href="/shipping" className="text-[11px] text-[#c2c2c2]">
            Shipping & Returns
          </Link>
          <Link href="/size-guide" className="text-[11px] text-[#c2c2c2]">
            Size Guide
          </Link>
          <Link href="/faqs" className="text-[11px] text-[#c2c2c2]">
            FAQs
          </Link>
        </div>

        <div className="flex flex-col items-start gap-[13px]">
          <strong className="mb-[13px] font-display text-[9px] font-medium tracking-[0.17em] text-[#777]">
            CONTACT
          </strong>
          <span className="text-[11px] text-[#c2c2c2]">{settings.location}, Pakistan</span>
          <a href={`mailto:${settings.email}`} className="text-[11px] text-[#c2c2c2]">
            {settings.email}
          </a>
          <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="text-[11px] text-[#c2c2c2]">
            {settings.phone}
          </a>
          <span className="text-[11px] text-[#c2c2c2]">{settings.hours}</span>
        </div>
      </div>

      <div className="mt-[75px] flex flex-col gap-4 border-t border-[#333] pt-[22px] text-[8px] tracking-[0.12em] text-[#666] md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} JIFXE. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-[25px]">
          <Link href="/privacy">PRIVACY</Link>
          <Link href="/terms">TERMS</Link>
        </div>
        <p>{settings.location.toUpperCase()}, PAKISTAN</p>
      </div>
    </footer>
  );
}
