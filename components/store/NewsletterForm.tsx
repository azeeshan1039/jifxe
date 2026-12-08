"use client";

import { useState } from "react";
import { subscribeAction } from "@/app/actions/store";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");

  async function onSubmit(formData: FormData) {
    const res = await subscribeAction(formData);
    setStatus(res.ok ? "ok" : "err");
  }

  return (
    <form action={onSubmit} className="mt-10">
      <div className="flex border-b border-[#777]">
        <input
          required
          type="email"
          name="email"
          placeholder="YOUR EMAIL ADDRESS"
          className="flex-1 bg-transparent py-[18px] text-[10px] tracking-[0.16em] text-white placeholder:text-white/40"
        />
        <button type="submit" className="flex items-center gap-5 text-[9px] tracking-[0.17em] text-white">
          SUBSCRIBE
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </button>
      </div>
      <small className="mt-3 block text-[8px] text-[#666]">
        {status === "ok" ? "You are on the list." : "By subscribing, you agree to receive JIFXE updates."}
      </small>
    </form>
  );
}
