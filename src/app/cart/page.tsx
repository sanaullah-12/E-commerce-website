"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { PageTransition } from "@/components/common/page-transition";
import { SectionHeading } from "@/components/common/section-heading";
import { EmptyState } from "@/components/common/empty-state";
import { Button } from "@/components/ui/button";
import { useShopStore, selectCartTotal } from "@/store/use-shop-store";
import { formatCurrency } from "@/utils/format";

export default function CartPage() {
  const cart = useShopStore((state) => state.cart);
  const products = useShopStore((state) => state.products);
  const updateCartQuantity = useShopStore((state) => state.updateCartQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const total = useShopStore(selectCartTotal);

  const items = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.productId),
    }))
    .filter((item) => item.product);

  return (
    <PageTransition>
      <div className="space-y-6">
        <SectionHeading
          title="Shopping Cart"
          description="Review your items and adjust quantities before checkout."
        />

        {items.length === 0 ? (
          <EmptyState
            icon={<ShoppingCart className="h-5 w-5" />}
            title="Your cart is empty"
            description="Add products from our collection and come back here to continue checkout."
            action={
              <Link href="/products">
                <Button>Browse Products</Button>
              </Link>
            }
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="space-y-3">
              {items.map(({ product, quantity, productId }) => (
                <div
                  key={productId}
                  className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-4 shadow-soft sm:flex-row"
                >
                  <div className="relative h-24 w-full overflow-hidden rounded-xl sm:w-24">
                    <Image src={product!.image} alt={product!.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <h3 className="line-clamp-1 text-lg font-semibold text-[var(--color-text)]">
                      {product!.name}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)]">{product!.category}</p>
                    <div className="flex items-center gap-2">
                      <button
                        className="rounded-md border border-[var(--color-border)] p-1"
                        onClick={() => updateCartQuantity(productId, quantity - 1)}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">{quantity}</span>
                      <button
                        className="rounded-md border border-[var(--color-border)] p-1"
                        onClick={() => updateCartQuantity(productId, quantity + 1)}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        className="ml-auto rounded-md p-1 text-rose-500 hover:bg-rose-500/10"
                        onClick={() => removeFromCart(productId)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-base font-semibold text-[var(--color-text)]">
                    {formatCurrency(product!.price * quantity)}
                  </p>
                </div>
              ))}
            </div>

            <aside className="h-fit rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-soft">
              <h3 className="text-lg font-semibold text-[var(--color-text)]">Order Summary</h3>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center justify-between text-[var(--color-text-muted)]">
                  <span>Subtotal</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <div className="flex items-center justify-between text-[var(--color-text-muted)]">
                  <span>Shipping</span>
                  <span>{formatCurrency(total > 150 ? 0 : 12)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-2 text-base font-semibold text-[var(--color-text)]">
                  <span>Total</span>
                  <span>{formatCurrency(total + (total > 150 ? 0 : 12))}</span>
                </div>
              </div>
              <Link href="/checkout" className="mt-4 block">
                <Button className="w-full">Proceed to Checkout</Button>
              </Link>
            </aside>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
