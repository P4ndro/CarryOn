"use client";

import { useCartStore } from "@/store/cart-store";
import { checkoutAction } from "./checkout-action";
import { useMounted } from "@/lib/use-mounted";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { LockClosedIcon } from "@heroicons/react/24/solid";

export default function CheckoutPage() {
  const { items, removeItem, addItem } = useCartStore();
  const mounted = useMounted();
  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const count = items.reduce((acc, item) => acc + item.quantity, 0);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="anim-fade-up mx-auto max-w-md rounded-xl bg-surface px-6 py-16 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand shadow-sm">
          <ShoppingBagIcon className="anim-wiggle h-8 w-8" />
        </span>
        <h1 className="font-display mt-5 text-2xl font-extrabold uppercase">
          Your bag is empty
        </h1>
        <p className="mt-2 text-sm text-mute">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/products"
          className="btn-sweep mt-6 inline-block rounded-[10px] bg-brand px-8 py-3.5 text-sm font-bold text-white"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-8">
      <h1 className="anim-fade-up font-display mb-8 text-3xl font-extrabold uppercase md:text-4xl">
        Your bag{" "}
        <span className="text-lg font-semibold text-mute">
          ({count} {count === 1 ? "item" : "items"})
        </span>
      </h1>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="divide-y divide-line border-y border-line">
          {items.map((item, i) => (
            <li
              key={item.id}
              className="anim-fade-up flex gap-4 py-5"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <Link
                href={`/products/${item.id}`}
                className="group relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-lg bg-surface sm:w-28"
              >
                {item.imageUrl && (
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex justify-between gap-4">
                  <div>
                    <Link
                      href={`/products/${item.id}`}
                      className="link-slide text-[13px] font-bold uppercase tracking-wide text-ink"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-sm text-mute">
                      ${(item.price / 100).toFixed(2)} each
                    </p>
                  </div>
                  <span
                    key={item.quantity}
                    className="anim-pop text-base font-bold text-brand"
                  >
                    ${((item.price * item.quantity) / 100).toFixed(2)}
                  </span>
                </div>
                <div className="inline-flex w-fit items-center rounded-full border border-line">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => removeItem(item.id)}
                    className="h-10 w-10 rounded-l-full text-lg transition-colors hover:bg-brand-soft"
                  >
                    –
                  </button>
                  <span
                    key={item.quantity}
                    className="anim-pop flex h-10 w-10 items-center justify-center text-sm font-bold"
                  >
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => addItem({ ...item, quantity: 1 })}
                    className="h-10 w-10 rounded-r-full text-lg transition-colors hover:bg-brand-soft"
                  >
                    +
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside
          className="anim-fade-up h-fit rounded-xl bg-surface p-6 lg:sticky lg:top-28"
          style={{ animationDelay: "0.15s" }}
        >
          <h2 className="font-display text-lg font-extrabold uppercase">
            Order summary
          </h2>
          <div className="mt-5 flex justify-between text-sm">
            <span className="text-mute">
              Subtotal ({count} {count === 1 ? "item" : "items"})
            </span>
            <span className="font-semibold">${(total / 100).toFixed(2)}</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-line pt-4 text-lg font-bold">
            <span>Total</span>
            <span key={total} className="anim-pop text-brand">
              ${(total / 100).toFixed(2)}
            </span>
          </div>

          <form action={checkoutAction} className="mt-6">
            <input type="hidden" name="items" value={JSON.stringify(items)} />
            <button
              type="submit"
              className="btn-sweep flex h-14 w-full items-center justify-center gap-2 rounded-[10px] bg-brand text-sm font-bold text-white"
            >
              <LockClosedIcon className="h-4 w-4" />
              Proceed to payment
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-mute">
            Secure checkout powered by Stripe
          </p>
          <Link
            href="/products"
            className="link-slide mx-auto mt-4 block w-fit text-sm font-bold text-brand"
          >
            ← Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
