"use client";

import Link from "next/link";
import Stripe from "stripe";
import { HeartIcon } from "@heroicons/react/24/outline";
import { ProductCard } from "./product-card";
import { useWishlistStore } from "@/store/wishlist-store";
import { useMounted } from "@/lib/use-mounted";

export const WishlistView = ({ products }: { products: Stripe.Product[] }) => {
  const ids = useWishlistStore((s) => s.ids);
  const mounted = useMounted();
  if (!mounted) return null;

  const saved = products.filter((p) => ids.includes(p.id));

  if (saved.length === 0) {
    return (
      <div className="anim-fade-up mx-auto max-w-md rounded-xl bg-surface px-6 py-16 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand shadow-sm">
          <HeartIcon className="anim-wiggle h-8 w-8" />
        </span>
        <h2 className="font-display mt-5 text-xl font-extrabold uppercase">
          Nothing saved yet
        </h2>
        <p className="mt-2 text-sm text-mute">
          Tap the heart on any product to keep it here.
        </p>
        <Link
          href="/products"
          className="btn-sweep mt-6 inline-block rounded-[10px] bg-brand px-8 py-3.5 text-sm font-bold text-white"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {saved.map((p) => (
        <li key={p.id} className="anim-fade-up">
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
};
