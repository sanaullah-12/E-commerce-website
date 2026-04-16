"use client";

import { Heart } from "lucide-react";
import { PageTransition } from "@/components/common/page-transition";
import { SectionHeading } from "@/components/common/section-heading";
import { EmptyState } from "@/components/common/empty-state";
import { ProductGrid } from "@/components/product/product-grid";
import { useShopStore } from "@/store/use-shop-store";

export default function WishlistPage() {
  const products = useShopStore((state) => state.products);
  const wishlist = useShopStore((state) => state.wishlist);

  const wishlistProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <PageTransition>
      <div className="space-y-6">
        <SectionHeading
          title="Your Wishlist"
          description="Save products you love and come back whenever you are ready."
        />
        {wishlistProducts.length === 0 ? (
          <EmptyState
            icon={<Heart className="h-5 w-5" />}
            title="No wishlist items yet"
            description="Tap the heart icon on any product to add it to your wishlist."
          />
        ) : (
          <ProductGrid products={wishlistProducts} withFilters={false} />
        )}
      </div>
    </PageTransition>
  );
}
