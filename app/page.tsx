import Image from "next/image";
import Link from "next/link";
import { stripe } from "@/lib/stripe";
import { Carousel } from "@/components/carousel";
import { ProductRow } from "@/components/product-row";
import { Reveal } from "@/components/reveal";
import {
  ShieldCheckIcon,
  BoltIcon,
  SparklesIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/outline";

const perks = [
  {
    icon: ShieldCheckIcon,
    title: "Secure checkout",
    text: "Payments are processed by Stripe.",
  },
  {
    icon: BoltIcon,
    title: "Fast & simple",
    text: "From bag to payment in a few clicks.",
  },
  {
    icon: SparklesIcon,
    title: "Curated picks",
    text: "A hand-picked selection of products.",
  },
];

const ticker = ["New arrivals", "Secure checkout with Stripe", "Curated picks", "Shop the collection"];

export default async function Home() {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
    limit: 12,
  });
  const all = products.data;
  const withImages = all.filter((p) => p.images?.[0]);
  const promo = all[1] ?? all[0];

  return (
    <div className="space-y-14 md:space-y-20">
      {withImages.length > 0 ? (
        <Carousel products={withImages.slice(0, 5)} />
      ) : (
        <section className="rounded-xl bg-brand px-8 py-24 text-center text-white">
          <h1 className="font-display text-4xl font-extrabold uppercase md:text-6xl">
            Discover what&apos;s new
          </h1>
          <Link
            href="/products"
            className="mt-8 inline-block rounded-[10px] bg-white px-8 py-3.5 text-sm font-bold text-brand"
          >
            Start shopping
          </Link>
        </section>
      )}

      <Reveal>
        <section className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group flex items-center gap-4 bg-white p-5 transition-colors duration-300 hover:bg-brand-soft">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                <Icon className="h-6 w-6" />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{title}</p>
                <p className="text-sm text-mute">{text}</p>
              </div>
            </div>
          ))}
        </section>
      </Reveal>

      {all.length > 0 && (
        <Reveal>
          <ProductRow title="New in" products={all} href="/products" />
        </Reveal>
      )}

      <div className="-mx-4 overflow-hidden border-y border-line bg-surface py-4" aria-hidden>
        <div className="marquee-track">
          {[0, 1].map((n) => (
            <div key={n} className="flex shrink-0 items-center">
              {ticker.map((t) => (
                <span key={`${n}-${t}`} className="font-display flex items-center text-sm font-bold uppercase tracking-[0.2em] text-brand">
                  <span className="px-8">{t}</span>
                  <span className="text-sale">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {promo && (
        <Reveal>
          <section className="grid overflow-hidden rounded-xl bg-brand text-white md:grid-cols-2">
            <div className="flex flex-col justify-center p-8 md:p-14">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/70">
                The collection
              </p>
              <h2 className="font-display mt-3 text-3xl font-extrabold uppercase leading-tight md:text-5xl">
                Find your
                <br />
                next favorite
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
                Browse everything in one place, search by name and sort by
                price.
              </p>
              <Link
                href="/products"
                className="group mt-8 inline-flex w-fit items-center gap-2 rounded-[10px] bg-white px-7 py-3.5 text-sm font-bold text-brand transition-colors duration-300 hover:bg-brand-soft"
              >
                Browse all products
                <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            {promo.images?.[0] && (
              <Link
                href={`/products/${promo.id}`}
                className="group relative block min-h-[320px] overflow-hidden"
              >
                <Image
                  src={promo.images[0]}
                  alt={promo.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-1000 ease-[var(--ease-snap)] group-hover:scale-105"
                />
              </Link>
            )}
          </section>
        </Reveal>
      )}
    </div>
  );
}
