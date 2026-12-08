import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { removeItemAction, updateQtyAction } from "@/app/actions/cart";
import { cartCount, cartSubtotal, getCart } from "@/lib/cart";
import { getSettings } from "@/lib/db";
import { formatPkr, shippingCost } from "@/lib/format";

export const metadata: Metadata = { title: "Shopping Bag" };

export default async function BagPage() {
  const [cart, settings] = await Promise.all([getCart(), getSettings()]);
  const subtotal = cartSubtotal(cart);
  const shipping = shippingCost(subtotal, settings.shippingFee, settings.freeShippingThreshold);
  const total = subtotal + shipping;

  return (
    <div className="px-[5vw] pb-[100px]">
      <div className="relative border-b border-[#ccc] py-[90px]">
        <p className="label text-ink">YOUR SELECTION</p>
        <div className="mt-3 flex items-end justify-between">
          <h1 className="display-page my-[25px]">SHOPPING BAG.</h1>
          <p className="absolute bottom-[30px] right-0 text-[9px] tracking-[0.13em] text-mute">
            {cartCount(cart)} ITEM{cartCount(cart) === 1 ? "" : "S"}
          </p>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-mute">Your bag is empty.</p>
          <Link href="/shop" className="text-link mt-6">
            CONTINUE SHOPPING
          </Link>
        </div>
      ) : (
        <div className="grid gap-12 pt-10 lg:grid-cols-[1fr_360px]">
          <ul>
            {cart.map((item) => (
              <li
                key={`${item.productId}-${item.color}-${item.size}`}
                className="flex gap-5 border-b border-line py-8"
              >
                <Link href={`/product/${item.slug}`} className="relative h-36 w-28 shrink-0 bg-mist">
                  {item.image && (
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="112px" />
                  )}
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link href={`/product/${item.slug}`} className="product-name block text-[12px]">
                      {item.name}
                    </Link>
                    <p className="mt-1 text-[9px] tracking-[0.13em] text-mute">
                      COLOR: {item.color.toUpperCase()} / SIZE: {item.size}
                    </p>
                    <p className="product-price mt-3">{formatPkr(item.price)}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <form action={updateQtyAction} className="flex h-10 items-center border border-line">
                      <input type="hidden" name="productId" value={item.productId} />
                      <input type="hidden" name="color" value={item.color} />
                      <input type="hidden" name="size" value={item.size} />
                      <button name="quantity" value={item.quantity - 1} className="w-10">
                        −
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button name="quantity" value={item.quantity + 1} className="w-10">
                        +
                      </button>
                    </form>
                    <form action={removeItemAction}>
                      <input type="hidden" name="productId" value={item.productId} />
                      <input type="hidden" name="color" value={item.color} />
                      <input type="hidden" name="size" value={item.size} />
                      <button className="text-[8px] tracking-[0.12em] text-[#777]">REMOVE</button>
                    </form>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit bg-[#f3f3f1] p-8">
            <h2 className="font-display text-[14px] font-normal tracking-[0.13em]">ORDER SUMMARY</h2>
            <div className="mt-6 space-y-4 border-b border-line pb-5 text-[9px] tracking-[0.1em]">
              <div className="flex justify-between">
                <span>SUBTOTAL</span>
                <span>{formatPkr(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>SHIPPING</span>
                <span>{shipping === 0 ? "COMPLIMENTARY" : formatPkr(shipping)}</span>
              </div>
            </div>
            <div className="flex justify-between py-5 text-[14px] font-medium">
              <span>TOTAL</span>
              <span>{formatPkr(total)}</span>
            </div>
            <p className="text-[11px] leading-5 text-mute">
              Choose Cash on Delivery or Online Payment at checkout.
            </p>
            <Link href="/checkout" className="btn btn-dark mt-6 w-full">
              PROCEED TO CHECKOUT
            </Link>
            <Link href="/shop" className="text-link mt-6 w-full justify-center">
              CONTINUE SHOPPING
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
