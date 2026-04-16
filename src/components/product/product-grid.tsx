"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Product } from "@/types";
import { CATEGORIES } from "@/utils/mock-data";
import { ProductCard } from "@/components/product/product-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/common/empty-state";
import { useDebounce } from "@/hooks/use-debounce";

interface ProductGridProps {
  products: Product[];
  withFilters?: boolean;
}

const ITEMS_PER_PAGE = 6;

export const ProductGrid = ({ products, withFilters = true }: ProductGridProps) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [maxPrice, setMaxPrice] = useState(300);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const debouncedSearch = useDebounce(search, 250);

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const query = debouncedSearch.trim().toLowerCase();
      const byQuery =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      const byCategory = category === "All" || product.category === category;
      const byPrice = product.price <= maxPrice;
      return byQuery && byCategory && byPrice;
    });
  }, [products, debouncedSearch, category, maxPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pagedProducts = filtered.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handlePage = (nextPage: number) => {
    setLoading(true);
    setTimeout(() => {
      setPage(nextPage);
      setLoading(false);
    }, 200);
  };

  return (
    <section className="space-y-6">
      {withFilters ? (
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 shadow-soft">
          <div className="grid gap-3 md:grid-cols-3">
            <div className="relative md:col-span-2">
              <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[var(--color-text-muted)]" />
              <Input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                className="pl-10"
                placeholder="Search products by name or description"
              />
            </div>
            <select
              className="h-11 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-sm"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value as (typeof CATEGORIES)[number]);
                setPage(1);
              }}
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between text-sm text-[var(--color-text-muted)]">
              <span>Max Price</span>
              <span>${maxPrice}</span>
            </div>
            <input
              type="range"
              min={20}
              max={500}
              value={maxPrice}
              onChange={(event) => {
                setMaxPrice(Number(event.target.value));
                setPage(1);
              }}
              className="w-full accent-[var(--color-primary)]"
            />
          </div>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No products found"
          description="Try changing search terms or filters to discover more products."
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {loading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4"
                  >
                    <Skeleton className="aspect-[4/3] w-full" />
                    <Skeleton className="mt-4 h-4 w-3/4" />
                    <Skeleton className="mt-2 h-4 w-1/2" />
                    <Skeleton className="mt-4 h-10 w-full" />
                  </div>
                ))
              : pagedProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>

          <div className="flex items-center justify-center gap-2">
            <Button
              variant="secondary"
              disabled={safePage <= 1}
              onClick={() => handlePage(safePage - 1)}
            >
              Previous
            </Button>
            <span className="px-2 text-sm text-[var(--color-text-muted)]">
              Page {safePage} of {totalPages}
            </span>
            <Button
              variant="secondary"
              disabled={safePage >= totalPages}
              onClick={() => handlePage(safePage + 1)}
            >
              Next
            </Button>
          </div>
        </>
      )}
    </section>
  );
};
