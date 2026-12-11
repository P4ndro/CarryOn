import { stripe } from "@/lib/stripe";
import { WishlistView } from "@/components/wishlist-view";

export default async function WishlistPage() {
  const products = await stripe.products.list({
    expand: ["data.default_price"],
  });
  const plain = JSON.parse(JSON.stringify(products.data));

  return (
    <div className="pb-8">
      <h1 className="anim-fade-up font-display mb-8 text-3xl font-extrabold uppercase md:text-4xl">
        Wishlist
      </h1>
      <WishlistView products={plain} />
    </div>
  );
}
