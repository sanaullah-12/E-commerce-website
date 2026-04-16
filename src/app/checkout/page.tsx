"use client";

import { CreditCard, MapPin, ShieldCheck } from "lucide-react";
import { PageTransition } from "@/components/common/page-transition";
import { SectionHeading } from "@/components/common/section-heading";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useShopStore, selectCartTotal } from "@/store/use-shop-store";
import { formatCurrency } from "@/utils/format";

export default function CheckoutPage() {
  const total = useShopStore(selectCartTotal);

  return (
    <PageTransition>
      <div className="space-y-6">
        <SectionHeading
          title="Checkout"
          description="Complete your order details. This is a UI-only checkout flow."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <section className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-soft">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-[var(--color-text)]">
              <MapPin className="h-5 w-5" />
              Shipping Details
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="First Name" placeholder="Alex" />
              <Input label="Last Name" placeholder="Morgan" />
            </div>
            <Input label="Address" placeholder="742 Evergreen Terrace" />
            <div className="grid gap-3 sm:grid-cols-3">
              <Input label="City" placeholder="San Francisco" />
              <Input label="State" placeholder="CA" />
              <Input label="ZIP" placeholder="94103" />
            </div>

            <h3 className="mt-6 flex items-center gap-2 text-lg font-semibold text-[var(--color-text)]">
              <CreditCard className="h-5 w-5" />
              Payment Details
            </h3>
            <Input label="Cardholder Name" placeholder="Alex Morgan" />
            <Input label="Card Number" placeholder="4242 4242 4242 4242" />
            <div className="grid gap-3 sm:grid-cols-2">
              <Input label="Expiry Date" placeholder="MM/YY" />
              <Input label="CVV" placeholder="123" />
            </div>
            <Button className="mt-3 w-full">Place Order</Button>
          </section>

          <aside className="h-fit rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 shadow-soft">
            <h3 className="text-lg font-semibold text-[var(--color-text)]">Order Summary</h3>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-[var(--color-text-muted)]">
                <span>Subtotal</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between text-[var(--color-text-muted)]">
                <span>Shipping</span>
                <span>{formatCurrency(total > 150 ? 0 : 12)}</span>
              </div>
              <div className="flex justify-between text-[var(--color-text-muted)]">
                <span>Tax</span>
                <span>{formatCurrency(total * 0.08)}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--color-border)] pt-2 text-base font-semibold text-[var(--color-text)]">
                <span>Total</span>
                <span>{formatCurrency(total + (total > 150 ? 0 : 12) + total * 0.08)}</span>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-500/10 px-3 py-2 text-xs text-emerald-600 dark:text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              Secure checkout with encrypted order processing.
            </div>
          </aside>
        </div>
      </div>
    </PageTransition>
  );
}
