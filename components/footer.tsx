import Link from "next/link";
import { LockClosedIcon } from "@heroicons/react/24/solid";

export const Footer = () => {
  return (
    <footer className="mt-12 bg-brand text-white/75">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-extrabold uppercase text-white">
            CarryOn<span className="text-sale">.</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Fresh finds, simple shopping and a secure checkout. Browse the
            collection and bag your favorites.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-white">
            Shop
          </p>
          <ul className="space-y-2.5 text-sm">
            {[
              ["/", "Home"],
              ["/products", "All Products"],
              ["/wishlist", "Wishlist"],
              ["/checkout", "Your Cart"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="link-slide transition-colors hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-white">
            Payments
          </p>
          <p className="flex items-start gap-2 text-sm leading-relaxed">
            <LockClosedIcon className="mt-0.5 h-4 w-4 shrink-0 text-white" />
            Checkout is encrypted and processed by Stripe. Card details never
            touch this site.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 bg-brand-dark py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} CarryOn. All rights reserved.
      </div>
    </footer>
  );
};
