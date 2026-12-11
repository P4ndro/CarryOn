"use client";

import Stripe from "stripe";
import { ProductCard } from "./product-card";
import { Reveal } from "./reveal";
import { useState } from "react";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";

interface Props {
  products: Stripe.Product[];
  initialQuery?: string;
}

type Sort = "featured" | "price-asc" | "price-desc" | "name";

const unitAmount = (p: Stripe.Product) =>
  (p.default_price as Stripe.Price | null)?.unit_amount ?? 0;

export const ProductList = ({ products, initialQuery = "" }: Props) => {
  const [searchTerm, setSearchTerm] = useState<string>(initialQuery);
  const [sort, setSort] = useState<Sort>("featured");

  const filteredProduct = products
    .filter((product) => {
      const term = searchTerm.toLowerCase();
      const nameMatch = product.name.toLowerCase().includes(term);
      const descriptionMatch = product.description
        ? product.description.toLowerCase().includes(term)
        : false;

      return nameMatch || descriptionMatch;
    })
    .sort((a, b) => {
      if (sort === "price-asc") return unitAmount(a) - unitAmount(b);
      if (sort === "price-desc") return unitAmount(b) - unitAmount(a);
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div>
      <div className="mb-8 flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="group relative sm:w-80">
          <MagnifyingGlassIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-mute transition-colors group-focus-within:text-brand" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products"
            className="h-11 w-full rounded-full border border-transparent bg-surface pl-11 pr-10 text-sm transition-all duration-300 focus:border-brand focus:bg-white focus:outline-none focus:shadow-[0_0_0_4px_rgba(0,56,98,0.08)]"
          />
          {searchTerm && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchTerm("")}
              className="anim-fade-in absolute right-3 top-1/2 -translate-y-1/2 text-mute hover:text-ink"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          )}
        </div>
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-sm text-mute">
            <span className="font-bold text-ink">{filteredProduct.length}</span>{" "}
            {filteredProduct.length === 1 ? "product" : "products"}
          </p>
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-11 cursor-pointer rounded-full border border-line bg-white px-4 text-sm font-bold text-ink transition-colors hover:border-brand focus:border-brand focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>
      </div>

      {filteredProduct.length === 0 ? (
        <div className="anim-fade-up rounded-xl bg-surface py-20 text-center">
          <p className="font-display text-xl font-extrabold uppercase text-ink">
            Nothing found
          </p>
          <p className="mt-2 text-sm text-mute">
            Try a different search term.
          </p>
        </div>
      ) : (
        <ul
          key={`${searchTerm}-${sort}`}
          className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4"
        >
          {filteredProduct.map((product, i) => (
            <li key={product.id}>
              <Reveal delay={(i % 4) * 70}>
                <ProductCard product={product} />
              </Reveal>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
