"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PageTransition } from "@/components/common/page-transition";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import { useShopStore } from "@/store/use-shop-store";

export default function Home() {
  const products = useShopStore((state) => state.products);
  const featured = products.filter((product) => product.featured).slice(0, 6);

  return (
    <PageTransition>
      <div className="space-y-10">
        <section className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[radial-gradient(120%_100%_at_0%_0%,rgba(99,102,241,0.18),transparent_70%),radial-gradient(80%_120%_at_100%_100%,rgba(34,197,94,0.16),transparent_80%),var(--color-card)] px-6 py-12 shadow-soft-xl sm:px-10 sm:py-14">
          <div className="max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-muted)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
              <Sparkles className="h-3.5 w-3.5" />
              New Collection Live
            </span>
            <h1 className="font-display text-4xl font-bold leading-tight text-[var(--color-text)] sm:text-5xl">
              Build Better Days With Beautiful Essentials.
            </h1>
            <p className="max-w-xl text-base text-[var(--color-text-muted)] sm:text-lg">
              Discover premium picks across electronics, wellness, and modern living.
              Fast browsing, expressive design, and a frictionless shopping flow.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/products">
                <Button size="lg" className="gap-2">
                  Shop Collection
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/admin/products">
                <Button size="lg" variant="secondary">
                  Manage Products
                </Button>
              </Link>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[var(--color-primary)]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-[var(--color-accent)]/20 blur-3xl" />
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[var(--color-text)]">Featured Products</h2>
              <p className="text-sm text-[var(--color-text-muted)]">
                Hand-picked products trending this week.
              </p>
            </div>
            <Link href="/products" className="text-sm font-semibold text-[var(--color-primary)] hover:underline">
              View all
            </Link>
          </div>
          <ProductGrid products={featured.length ? featured : products.slice(0, 6)} withFilters={false} />
        </section>
      </div>
    </PageTransition>
  );
}
