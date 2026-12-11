"use client";

import Link from "next/link";
import Stripe from "stripe";
import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import { ProductCard } from "./product-card";

interface Props {
  title: string;
  products: Stripe.Product[];
  href?: string;
}

export const ProductRow = ({ title, products, href }: Props) => {
  const scroller = useRef<HTMLUListElement>(null);

  const scrollBy = (dir: number) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 className="font-display text-xl font-extrabold uppercase text-ink md:text-2xl">
          {title}
        </h2>
        <div className="flex items-center gap-4">
          {href && (
            <Link href={href} className="link-slide text-sm font-bold text-brand">
              View all
            </Link>
          )}
          <div className="hidden gap-2 md:flex">
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                type="button"
                aria-label={dir < 0 ? "Scroll left" : "Scroll right"}
                onClick={() => scrollBy(dir)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink transition-all duration-300 hover:border-brand hover:bg-brand hover:text-white"
              >
                {dir < 0 ? (
                  <ChevronLeftIcon className="h-4 w-4" />
                ) : (
                  <ChevronRightIcon className="h-4 w-4" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
      <ul
        ref={scroller}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2"
      >
        {products.map((product) => (
          <li
            key={product.id}
            className="w-[44%] shrink-0 snap-start sm:w-[30%] lg:w-[22%] xl:w-[18.5%]"
          >
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
};
