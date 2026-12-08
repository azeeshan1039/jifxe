import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { placeOrderAction } from "@/app/actions/checkout";
import { cartSubtotal, getCart } from "@/lib/cart";
import { getSettings } from "@/lib/db";
import { formatPkr, shippingCost } from "@/lib/format";

export const metadata: Metadata = { title: "Checkout" };

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ error }, cart, settings] = await Promise.all([
    searchParams,
    getCart(),
    getSettings(),
  ]);
  if (!cart.length) redirect("/bag");
  const subtotal = cartSubtotal(cart);
  const shipping = shippingCost(subtotal, settings.shippingFee, settings.freeShippingThreshold);
  const total = subtotal + shipping;

  return (
    <div>
      <div className="flex h-20 items-center justify-between border-b border-[#ccc] px-[5vw]">
        <Link href="/" className="logo">
          JIFXE
        </Link>
        <p className="text-[8px] tracking-[0.18em] text-mute">SECURE CHECKOUT</p>
      </div>
      <div className="grid lg:grid-cols-[1.3fr_1fr]">
        <div className="px-6 py-[60px] md:px-[8vw] lg:pl-[6vw] lg:pr-[8vw]">
          <Link href="/bag" className="text-[9px] tracking-[0.13em] text-mute">
            ← RETURN TO BAG
          </Link>
          <p className="label mt-10 text-ink">STEP 1 OF 1</p>
          <h1 className="display-page mb-[35px] border-b border-[#ccc] pb-[35px] text-[65px]">
            DELIVERY DETAILS.
          </h1>
          {error && (
            <p className="mt-4 text-sm text-red-700">Please complete name, phone, address and city.</p>
          )}
          <form action={placeOrderAction} className="mt-10 space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
              <Field name="fullName" label="FULL NAME" required />
              <Field name="phone" label="PHONE NUMBER" required />
            </div>
            <Field name="email" label="EMAIL ADDRESS (OPTIONAL)" type="email" />
            <Field name="address" label="COMPLETE SHIPPING ADDRESS" required />
            <div className="grid gap-6 md:grid-cols-2">
              <Field name="city" label="CITY" required />
              <Field name="postalCode" label="POSTAL CODE" />
            </div>
            <Field name="instructions" label="DELIVERY INSTRUCTIONS (OPTIONAL)" />

            <div>
              <p className="mb-4 text-[12px] tracking-[0.16em]">PAYMENT METHOD</p>
              <label className="mb-3 flex cursor-pointer items-start justify-between gap-4 border border-ink p-5">
                <span>
                  <input type="radio" name="paymentMethod" value="cod" defaultChecked className="mr-3" />
                  <span className="text-[13px] font-medium tracking-[0.08em]">CASH ON DELIVERY (COD)</span>
                  <span className="mt-1 block text-[12px] text-mute">
                    Pay in cash when your order is delivered.
                  </span>
                </span>
                <span className="text-[11px] tracking-[0.16em]">PKR</span>
              </label>
              <label className="flex cursor-pointer items-start justify-between gap-4 border border-line p-5">
                <span>
                  <input type="radio" name="paymentMethod" value="online" className="mr-3" />
                  <span className="text-[13px] font-medium tracking-[0.08em]">ONLINE PAYMENT</span>
                  <span className="mt-1 block text-[12px] text-mute">
                    Place your order now. Our team will contact you via WhatsApp to coordinate the online
                    payment.
                  </span>
                </span>
                <span className="text-[11px]">WA</span>
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-dark w-full"
            >
              PLACE ORDER — {formatPkr(total)}
            </button>
            <p className="text-[11px] text-mute">
              By placing your order, you agree to JIFXE’s{" "}
              <Link href="/terms" className="underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="underline">
                Privacy Policy
              </Link>
              .
            </p>
          </form>
        </div>

        <aside className="bg-[#f3f3f1] px-6 py-20 md:px-[6vw]">
          <h2 className="font-display text-[14px] font-normal tracking-[0.13em]">YOUR ORDER</h2>
          <ul className="mt-8 space-y-6">
            {cart.map((item) => (
              <li key={`${item.productId}-${item.color}-${item.size}`} className="flex gap-4">
                <div className="relative h-16 w-12 bg-paper">
                  {item.image && (
                    <Image src={item.image} alt="" fill className="object-cover" sizes="48px" />
                  )}
                  <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] text-white">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex-1 text-[13px]">
                  <p>{item.name}</p>
                  <p className="text-[11px] tracking-[0.12em] text-mute">
                    {item.color.toUpperCase()} / {item.size}
                  </p>
                </div>
                <p className="text-[13px]">{formatPkr(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 space-y-3 border-t border-line pt-6 text-[13px]">
            <h3 className="mb-4 text-[12px] tracking-[0.18em]">ORDER SUMMARY</h3>
            <div className="flex justify-between">
              <span>SUBTOTAL</span>
              <span>{formatPkr(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>SHIPPING</span>
              <span>{shipping === 0 ? "COMPLIMENTARY" : formatPkr(shipping)}</span>
            </div>
            <div className="flex justify-between border-t border-line pt-4 font-medium">
              <span>TOTAL</span>
              <span>{formatPkr(total)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  name,
  label,
  required,
  type = "text",
}: {
  name: string;
  label: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-[9px] tracking-[0.13em] text-mute">{label}</span>
      <input
        name={name}
        required={required}
        type={type}
        className="mt-2 w-full border border-[#ccc] bg-white px-[15px] py-[15px] text-[10px]"
      />
    </label>
  );
}
