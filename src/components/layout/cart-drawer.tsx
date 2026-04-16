"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useShopStore, selectCartTotal } from "@/store/use-shop-store";
import { formatCurrency } from "@/utils/format";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/common/empty-state";

export const CartDrawer = () => {
  const isCartOpen = useShopStore((state) => state.isCartOpen);
  const toggleCart = useShopStore((state) => state.toggleCart);
  const cart = useShopStore((state) => state.cart);
  const products = useShopStore((state) => state.products);
  const updateCartQuantity = useShopStore((state) => state.updateCartQuantity);
  const removeFromCart = useShopStore((state) => state.removeFromCart);
  const total = useShopStore(selectCartTotal);

  const cartProducts = cart
    .map((item) => ({
      ...item,
      product: products.find((product) => product.id === item.productId),
    }))
    .filter((item) => item.product);

  return (
    <AnimatePresence>
      {isCartOpen ? (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-slate-950/35 backdrop-blur-[1px]"
            onClick={() => toggleCart(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 240 }}
            className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col border-l border-[var(--color-border)] bg-[var(--color-card)] shadow-soft-xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
              <h3 className="text-lg font-semibold text-[var(--color-text)]">Your Cart</h3>
              <button
                aria-label="Close cart"
                onClick={() => toggleCart(false)}
                className="rounded-md p-1.5 text-[var(--color-text-muted)] transition hover:bg-[var(--color-muted)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
              {cartProducts.length === 0 ? (
                <EmptyState
                  icon={<ShoppingBag className="h-5 w-5" />}
                  title="Your cart is empty"
                  description="Add products to see your order summary and checkout options here."
                  action={
                    <Button variant="secondary" onClick={() => toggleCart(false)}>
                      Continue Shopping
                    </Button>
                  }
                />
              ) : (
                cartProducts.map(({ product, quantity, productId }) => (
                  <div
                    key={productId}
                    className="flex gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-muted)]/50 p-3"
                  >
                    <div className="relative h-16 w-16 overflow-hidden rounded-lg">
                      <Image
                        src={product!.image}
                        alt={product!.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-semibold text-[var(--color-text)]">
                        {product!.name}
                      </p>
                      <p className="text-sm text-[var(--color-text-muted)]">
                        {formatCurrency(product!.price)}
                      </p>
                      <div className="mt-2 flex items-center gap-2">
                        <button
                          className="rounded-md border border-[var(--color-border)] p-1"
                          onClick={() => updateCartQuantity(productId, quantity - 1)}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-medium">{quantity}</span>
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
                  </div>
                ))
              )}
            </div>

            <div className="space-y-4 border-t border-[var(--color-border)] px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[var(--color-text-muted)]">Subtotal</span>
                <span className="font-semibold text-[var(--color-text)]">{formatCurrency(total)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/cart" onClick={() => toggleCart(false)}>
                  <Button variant="secondary" className="w-full">
                    View Cart
                  </Button>
                </Link>
                <Link href="/checkout" onClick={() => toggleCart(false)}>
                  <Button className="w-full">Checkout</Button>
                </Link>
              </div>
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
};
