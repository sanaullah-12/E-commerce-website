"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { useParams } from "next/navigation";
import { PageTransition } from "@/components/common/page-transition";
import { Button } from "@/components/ui/button";
import { RatingStars } from "@/components/product/rating-stars";
import { useShopStore } from "@/store/use-shop-store";
import { formatCurrency } from "@/utils/format";
import { toast } from "sonner";
import { EmptyState } from "@/components/common/empty-state";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const products = useShopStore((state) => state.products);
  const addToCart = useShopStore((state) => state.addToCart);
  const toggleWishlist = useShopStore((state) => state.toggleWishlist);
  const wishlist = useShopStore((state) => state.wishlist);

  const product = products.find((item) => item.id === params.id);

  if (!product) {
    return (
      <PageTransition>
        <EmptyState
          icon={<ShoppingCart className="h-5 w-5" />}
          title="Product not found"
          description="This product may have been removed or is unavailable."
          action={
            <Link href="/products">
              <Button>Back to products</Button>
            </Link>
          }
        />
      </PageTransition>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  return (
    <PageTransition>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-soft-xl">
          <Image src={product.image} alt={product.name} fill className="object-cover" priority />
        </div>
        <div className="space-y-5">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              {product.category}
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-text)]">
              {product.name}
            </h1>
            <RatingStars className="mt-2" rating={product.rating} />
          </div>

          <p className="text-[var(--color-text-muted)]">{product.description}</p>
          <p className="text-3xl font-bold text-[var(--color-text)]">{formatCurrency(product.price)}</p>

          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="gap-2"
              onClick={() => {
                addToCart(product.id);
                toast.success("Added to cart");
              }}
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="gap-2"
              onClick={() => {
                toggleWishlist(product.id);
                toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist");
              }}
            >
              <Heart className="h-4 w-4" />
              {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
            </Button>
          </div>

          <Link href="/products" className="inline-block text-sm text-[var(--color-primary)] hover:underline">
            Back to products
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
