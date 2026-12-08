"use client";

import { useState } from "react";
import { writeReviewAction } from "@/app/actions/store";

export function ReviewForm({ productId }: { productId: string }) {
  const [open, setOpen] = useState(false);
  const [ok, setOk] = useState(false);

  if (ok) {
    return <p className="text-[10px] tracking-[0.12em] text-mute">THANK YOU. YOUR REVIEW WILL APPEAR AFTER APPROVAL.</p>;
  }

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="btn btn-outline">
        WRITE A REVIEW
      </button>
    );
  }

  return (
    <form
      className="review-form"
      action={async (fd) => {
        fd.set("productId", productId);
        const res = await writeReviewAction(fd);
        if (res.ok) setOk(true);
      }}
    >
      <input name="author" required placeholder="YOUR NAME" />
      <input name="city" placeholder="CITY" />
      <select name="rating" defaultValue="5">
        <option value="5">5 stars</option>
        <option value="4">4 stars</option>
        <option value="3">3 stars</option>
      </select>
      <textarea name="body" required rows={4} placeholder="YOUR REVIEW" />
      <button type="submit" className="btn btn-dark">
        SUBMIT REVIEW
      </button>
    </form>
  );
}
