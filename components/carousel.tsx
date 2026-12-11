"use client";

import Stripe from "stripe";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Props {
  products: Stripe.Product[];
}

const DURATION = 6000;

export const Carousel = ({ products }: Props) => {
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    if (products.length < 2) return;
    const t = setTimeout(
      () => setCurrent((prev) => (prev + 1) % products.length),
      DURATION
    );
    return () => clearTimeout(t);
  }, [current, products.length]);

  const product = products[current];
  const price = product?.default_price as Stripe.Price | undefined;

  return (
    <section className="relative h-[68vh] min-h-[440px] max-h-[660px] overflow-hidden rounded-xl bg-brand-dark">
      {products.map((p, i) =>
        p.images?.[0] ? (
          <div
            key={p.id}
            className={`absolute inset-0 transition-opacity duration-[1200ms] ${
              i === current ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== current}
          >
            <Image
              key={i === current ? `active-${current}` : `idle-${i}`}
              src={p.images[0]}
              alt={p.name}
              fill
              priority={i === 0}
              sizes="100vw"
              className={`object-cover ${i === current ? "anim-kenburns" : ""}`}
            />
          </div>
        ) : null
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/10 md:bg-gradient-to-r md:from-black/60 md:via-black/15 md:to-transparent" />

      <div
        key={current}
        className="absolute inset-x-0 bottom-0 p-6 pb-14 text-white md:inset-y-0 md:flex md:max-w-xl md:flex-col md:justify-center md:p-14"
      >
        <p
          className="anim-fade-up text-xs font-bold uppercase tracking-[0.25em] text-white/80"
          style={{ animationDelay: "0.05s" }}
        >
          New collection
        </p>
        <h1
          className="anim-fade-up font-display mt-3 text-4xl font-extrabold uppercase leading-[1.05] md:text-6xl"
          style={{ animationDelay: "0.15s" }}
        >
          Discover
          <br />
          what&apos;s new
        </h1>
        {product && (
          <p
            className="anim-fade-up mt-4 text-sm text-white/85"
            style={{ animationDelay: "0.28s" }}
          >
            {product.name}
            {price?.unit_amount ? (
              <span className="ml-2 font-bold text-white">
                ${(price.unit_amount / 100).toFixed(2)}
              </span>
            ) : null}
          </p>
        )}
        <div
          className="anim-fade-up mt-6 flex flex-wrap gap-3"
          style={{ animationDelay: "0.4s" }}
        >
          <Link
            href="/products"
            className="btn-sweep rounded-[10px] bg-brand px-7 py-3.5 text-sm font-bold text-white"
          >
            Start shopping
          </Link>
          {product && (
            <Link
              href={`/products/${product.id}`}
              className="rounded-[10px] bg-white/15 px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition-colors duration-300 hover:bg-white hover:text-brand"
            >
              View this item
            </Link>
          )}
        </div>
      </div>

      {products.length > 1 && (
        <div className="absolute bottom-5 left-6 flex gap-2 md:left-14">
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-label={`Show ${p.name}`}
              onClick={() => setCurrent(i)}
              className="h-1 w-10 overflow-hidden rounded-full bg-white/35"
            >
              <span
                key={i === current ? `a${current}` : `i${i}`}
                className={`block h-full bg-white ${
                  i === current ? "anim-progress" : i < current ? "w-full" : "w-0"
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
