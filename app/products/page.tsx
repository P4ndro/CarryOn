import { ProductList } from "@/components/product-list";
import { stripe } from "@/lib/stripe";
import Link from "next/link";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = await stripe.products.list({
    expand: ["data.default_price"],
  });

  return (
    <div className="pb-8">
      <nav className="mb-3 text-xs text-mute" aria-label="Breadcrumb">
        <Link href="/" className="link-slide hover:text-brand">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="font-bold text-ink">All Products</span>
      </nav>
      <h1 className="anim-fade-up font-display mb-8 text-3xl font-extrabold uppercase text-ink md:text-4xl">
        All Products
      </h1>
      <ProductList products={products.data} initialQuery={q ?? ""} />
    </div>
  );
}
