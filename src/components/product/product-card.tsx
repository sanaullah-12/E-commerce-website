"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/utils/format";
import { useShopStore } from "@/store/use-shop-store";
import { RatingStars } from "@/components/product/rating-stars";
import { cn } from "@/utils/cn";
import { toast } from "sonner";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const addToCart = useShopStore((state) => state.addToCart);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const wishlist = useShopStore((state) => state.wishlist);
  const isWishlisted = wishlist.includes(product.id);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-soft"
    >
      <Link href={`/products/${product.id}`} className="relative block aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              {product.category}
            </p>
            <Link href={`/products/${product.id}`}>
              <h3 className="line-clamp-1 text-base font-semibold text-[var(--color-text)]">
                {product.name}
              </h3>
            </Link>
          </div>
          <button
            onClick={() => {
              toggleWishlist(product.id);
              toast.success(
                isWishlisted ? "Removed from wishlist" : "Added to wishlist"
              );
            }}
            aria-label="Toggle wishlist"
            className={cn(
              "rounded-lg p-2 transition",
              isWishlisted
                ? "bg-rose-500/15 text-rose-500"
                : "bg-[var(--color-muted)] text-[var(--color-text-muted)] hover:text-rose-500"
            )}
          >
            <Heart className={cn("h-4 w-4", isWishlisted && "fill-current")} />
          </button>
        </div>
        <p className="line-clamp-2 text-sm text-[var(--color-text-muted)]">{product.description}</p>
        <RatingStars rating={product.rating} />
        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-[var(--color-text)]">{formatCurrency(product.price)}</p>
          <Button
            size="sm"
            className="gap-2"
            onClick={() => {
              addToCart(product.id);
              toast.success(`${product.name} added to cart`);
            }}
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
        </div>
      </div>
    </motion.article>
  );
};
