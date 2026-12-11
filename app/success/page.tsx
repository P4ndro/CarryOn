"use client";

import { useCartStore } from "@/store/cart-store";
import Link from "next/link";
import { useEffect } from "react";

export default function SuccessPage() {
  const { clearCart } = useCartStore();
  useEffect(() => {
    clearCart();
  }, [clearCart]);
  return (
    <div className="mx-auto max-w-md rounded-xl bg-surface px-6 py-16 text-center">
      <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
        <span className="anim-ring absolute inset-0 rounded-full border-2 border-ok" />
        <span className="anim-pop flex h-24 w-24 items-center justify-center rounded-full bg-ok">
          <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path className="anim-draw" d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
      </div>
      <h1 className="anim-fade-up font-display mt-8 text-3xl font-extrabold uppercase" style={{ animationDelay: "0.5s" }}>
        Payment successful
      </h1>
      <p className="anim-fade-up mt-3 text-mute" style={{ animationDelay: "0.6s" }}>
        Thank you for your purchase. Your order is being processed.
      </p>
      <Link
        href="/products"
        className="anim-fade-up btn-sweep mt-8 inline-block rounded-[10px] bg-brand px-8 py-3.5 text-sm font-bold text-white"
        style={{ animationDelay: "0.7s" }}
      >
        Continue shopping
      </Link>
    </div>
  );
}
