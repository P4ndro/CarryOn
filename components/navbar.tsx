"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ShoppingBagIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  HomeIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";
import { LockClosedIcon } from "@heroicons/react/24/solid";
import { useCartStore } from "@/store/cart-store";
import { useWishlistStore } from "@/store/wishlist-store";
import { useMounted } from "@/lib/use-mounted";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "All Products" },
];

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname.startsWith(href);

const Badge = ({ count }: { count: number }) =>
  count > 0 ? (
    <span
      key={count}
      className="anim-bump absolute -right-2 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-sale px-1 text-[10px] font-bold text-white"
    >
      {count}
    </span>
  ) : null;

export const Navbar = () => {
  const pathname = usePathname();
  const mounted = useMounted();
  const [scrolled, setScrolled] = useState(false);
  const { items } = useCartStore();
  const wishIds = useWishlistStore((s) => s.ids);
  const cartCount = mounted
    ? items.reduce((acc, item) => acc + item.quantity, 0)
    : 0;
  const wishCount = mounted ? wishIds.length : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_4px_24px_rgba(0,0,0,0.08)]" : ""
        }`}
      >
        <div className="hidden border-b border-line bg-surface text-[11px] font-bold text-ink md:block">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2">
            <Link href="/products" className="link-slide">
              Shop all products
            </Link>
            <span className="flex items-center gap-1.5">
              <LockClosedIcon className="h-3 w-3 text-brand" />
              Secure checkout powered by Stripe
            </span>
          </div>
        </div>

        <div
          className={`mx-auto flex max-w-7xl items-center gap-4 px-4 transition-[padding] duration-300 md:gap-8 ${
            scrolled ? "py-2" : "py-3 md:py-4"
          }`}
        >
          <Link
            href="/"
            className="font-display text-xl font-extrabold uppercase tracking-tight text-brand md:text-2xl"
          >
            Carry<span className="text-ink">On</span>
            <span className="text-sale">.</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-[10px] px-4 py-2 text-sm font-bold transition-colors duration-300 ${
                  isActive(pathname, l.href)
                    ? "bg-brand text-white"
                    : "text-ink hover:bg-brand-soft hover:text-brand"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <form
            action="/products"
            method="get"
            role="search"
            className="group ml-auto flex h-10 flex-1 items-center rounded-full border border-transparent bg-surface px-4 transition-all duration-300 focus-within:border-brand focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(0,56,98,0.08)] md:max-w-[260px] md:flex-none md:focus-within:max-w-[340px] md:focus-within:w-[340px]"
          >
            <input
              type="text"
              name="q"
              placeholder="Search"
              aria-label="Search products"
              className="w-full bg-transparent text-sm text-ink placeholder:text-mute focus:outline-none"
            />
            <button type="submit" aria-label="Search" className="text-mute transition-colors group-focus-within:text-brand">
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>
          </form>

          <div className="hidden items-center gap-5 md:flex">
            <Link href="/wishlist" aria-label="Wishlist" className="relative text-ink transition-transform duration-300 hover:scale-110 hover:text-brand">
              <HeartIcon className="h-6 w-6" />
              <Badge count={wishCount} />
            </Link>
            <Link href="/checkout" aria-label="Cart" className="relative text-ink transition-transform duration-300 hover:scale-110 hover:text-brand">
              <ShoppingBagIcon className="h-6 w-6" />
              <Badge count={cartCount} />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile bottom tab bar */}
      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around border-t border-line bg-white/95 py-2.5 backdrop-blur md:hidden"
      >
        {[
          { href: "/", icon: HomeIcon, label: "Home", count: 0 },
          { href: "/products", icon: Squares2X2Icon, label: "Shop", count: 0 },
          { href: "/wishlist", icon: HeartIcon, label: "Wishlist", count: wishCount },
          { href: "/checkout", icon: ShoppingBagIcon, label: "Cart", count: cartCount },
        ].map(({ href, icon: Icon, label, count }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 text-[10px] font-bold transition-colors ${
                active ? "text-brand" : "text-mute"
              }`}
            >
              <span className="relative">
                <Icon className="h-6 w-6" />
                <Badge count={count} />
              </span>
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
};
