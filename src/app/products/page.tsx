"use client";

import { PageTransition } from "@/components/common/page-transition";
import { SectionHeading } from "@/components/common/section-heading";
import { ProductGrid } from "@/components/product/product-grid";
import { useShopStore } from "@/store/use-shop-store";

export default function ProductsPage() {
  const products = useShopStore((state) => state.products);

  return (
    <PageTransition>
      <div className="space-y-6">
        <SectionHeading
          title="Curated Collection"
          description="Discover premium products with filters designed for fast browsing."
        />
        <ProductGrid products={products} withFilters />
      </div>
    </PageTransition>
  );
}
