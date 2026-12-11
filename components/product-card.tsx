import Link from "next/link";
import Stripe from "stripe";
import Image from "next/image";
import { WishlistButton } from "./wishlist-button";

interface Props {
  product: Stripe.Product;
}

export const ProductCard = ({ product }: Props) => {
  const price = product.default_price as Stripe.Price;

  return (
    <article className="group relative">
      <Link
        href={`/products/${product.id}`}
        className="block"
        aria-label={product.name}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-surface">
          {product.images && product.images[0] && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover transition-transform duration-700 ease-[var(--ease-snap)] group-hover:scale-[1.07]"
            />
          )}
          <span className="absolute left-2 top-2 rounded bg-brand px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            New
          </span>
          <span className="absolute inset-x-2 bottom-2 translate-y-3 rounded-[10px] bg-white/95 py-2.5 text-center text-xs font-bold text-brand opacity-0 shadow-sm transition-all duration-500 ease-[var(--ease-snap)] group-hover:translate-y-0 group-hover:opacity-100">
            Quick view
          </span>
        </div>
        <div className="pt-3">
          <h3 className="line-clamp-2 text-[12px] font-bold uppercase leading-snug tracking-wide text-ink">
            {product.name}
          </h3>
          {price && price.unit_amount && (
            <p className="mt-1 text-[13px] font-semibold text-brand">
              ${(price.unit_amount / 100).toFixed(2)}
            </p>
          )}
        </div>
      </Link>
      <WishlistButton
        productId={product.id}
        className="absolute right-2 top-2 z-10"
      />
    </article>
  );
};
