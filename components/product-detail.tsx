"use client";

import Stripe from "stripe";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cart-store";
import { useMounted } from "@/lib/use-mounted";
import { WishlistButton } from "./wishlist-button";
import { LockClosedIcon, CheckIcon } from "@heroicons/react/24/solid";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";

interface Props {
  product: Stripe.Product;
}

export const ProductDetail = ({ product }: Props) => {
  const { items, addItem, removeItem } = useCartStore();
  const mounted = useMounted();
  const [justAdded, setJustAdded] = useState(false);
  const price = product.default_price as Stripe.Price;
  const cartItem = items.find((item) => item.id === product.id);
  const quantity = mounted && cartItem ? cartItem.quantity : 0;

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(false), 1800);
    return () => clearTimeout(t);
  }, [justAdded]);

  const onAddItem = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: price.unit_amount as number,
      imageUrl: product.images ? product.images[0] : null,
      quantity: 1,
    });
  };

  return (
    <div className="pb-8">
      <nav className="mb-5 text-xs text-mute" aria-label="Breadcrumb">
        <Link href="/" className="link-slide hover:text-brand">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="link-slide hover:text-brand">
          All Products
        </Link>
        <span className="mx-2">/</span>
        <span className="font-bold text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 md:gap-14">
        <div className="anim-fade-in md:sticky md:top-28 md:self-start">
          <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-surface">
            {product.images && product.images[0] && (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-1000 ease-[var(--ease-snap)] group-hover:scale-105"
                priority
              />
            )}
            <span className="absolute left-3 top-3 rounded bg-brand px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              New
            </span>
          </div>
        </div>

        <div className="flex flex-col">
          <p
            className="anim-fade-up text-xs font-bold uppercase tracking-[0.25em] text-mute"
            style={{ animationDelay: "0.05s" }}
          >
            CarryOn
          </p>
          <h1
            className="anim-fade-up font-display mt-2 text-3xl font-extrabold uppercase leading-tight md:text-4xl"
            style={{ animationDelay: "0.12s" }}
          >
            {product.name}
          </h1>

          {price && price.unit_amount && (
            <p
              className="anim-fade-up mt-4 text-3xl font-bold text-brand"
              style={{ animationDelay: "0.2s" }}
            >
              ${(price.unit_amount / 100).toFixed(2)}
            </p>
          )}

          {product.description && (
            <p
              className="anim-fade-up mt-6 max-w-prose leading-relaxed text-mute"
              style={{ animationDelay: "0.28s" }}
            >
              {product.description}
            </p>
          )}

          <div
            className="anim-fade-up mt-8 border-t border-line pt-8"
            style={{ animationDelay: "0.36s" }}
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-ink">
              Quantity
            </p>
            <div className="inline-flex items-center rounded-full border border-line">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => removeItem(product.id)}
                disabled={quantity === 0}
                className="h-11 w-11 rounded-l-full text-xl text-ink transition-colors hover:bg-brand-soft disabled:opacity-30 disabled:hover:bg-transparent"
              >
                –
              </button>
              <span
                key={quantity}
                className="anim-pop flex h-11 w-12 items-center justify-center text-base font-bold"
              >
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={onAddItem}
                className="h-11 w-11 rounded-r-full text-xl text-ink transition-colors hover:bg-brand-soft"
              >
                +
              </button>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddItem();
                  setJustAdded(true);
                }}
                className={`flex h-14 flex-1 items-center justify-center gap-2 rounded-[10px] text-sm font-bold text-white transition-colors duration-500 sm:max-w-sm ${
                  justAdded ? "bg-ok" : "btn-sweep bg-brand"
                }`}
              >
                {justAdded ? (
                  <>
                    <CheckIcon className="anim-pop h-5 w-5" /> Added to bag
                  </>
                ) : (
                  <>
                    <ShoppingBagIcon className="h-5 w-5" /> Add to bag
                  </>
                )}
              </button>
              <WishlistButton
                productId={product.id}
                className="!h-14 !w-14 !rounded-[10px] border border-line !bg-white"
              />
            </div>

            {quantity > 0 && (
              <Link
                href="/checkout"
                className="anim-fade-up link-slide mt-5 inline-block text-sm font-bold text-brand"
              >
                {quantity} in your bag — go to checkout →
              </Link>
            )}

            <p className="mt-6 flex items-center gap-2 text-sm text-mute">
              <LockClosedIcon className="h-4 w-4 text-brand" />
              Secure checkout powered by Stripe
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
