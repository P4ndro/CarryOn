"use client";

import { HeartIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { useWishlistStore } from "@/store/wishlist-store";
import { useMounted } from "@/lib/use-mounted";

interface Props {
  productId: string;
  className?: string;
}

export const WishlistButton = ({ productId, className = "" }: Props) => {
  const { ids, toggle } = useWishlistStore();
  const mounted = useMounted();
  const active = mounted && ids.includes(productId);

  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      onClick={() => toggle(productId)}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm transition-transform duration-300 hover:scale-110 ${className}`}
    >
      {active ? (
        <HeartSolid key="on" className="anim-pop h-5 w-5 text-sale" />
      ) : (
        <HeartIcon key="off" className="h-5 w-5" />
      )}
    </button>
  );
};
