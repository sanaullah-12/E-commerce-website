"use client";

import Link from "next/link";
import { ShoppingCart, Store, Heart } from "lucide-react";
import { useShopStore, selectCartCount } from "@/store/use-shop-store";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ProfileDropdown } from "@/components/layout/profile-dropdown";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Admin", href: "/admin/products" },
];

export const Navbar = () => {
  const cartCount = useShopStore(selectCartCount);
  const wishlist = useShopStore((state) => state.wishlist.length);
  const toggleCart = useShopStore((state) => state.toggleCart);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-background)]/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--color-primary)] text-white shadow-soft">
              <Store className="h-4 w-4" />
            </div>
            <span className="text-lg font-bold tracking-tight text-[var(--color-text)]">Lunova</span>
          </Link>
          <nav className="hidden items-center gap-4 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[var(--color-text-muted)] transition hover:text-[var(--color-text)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/wishlist"
            className="relative rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-2.5 text-[var(--color-text-muted)] shadow-soft transition hover:text-rose-500"
          >
            <Heart className="h-4 w-4" />
            {wishlist > 0 ? (
              <span className="absolute -right-1 -top-1 rounded-full bg-rose-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {wishlist}
              </span>
            ) : null}
          </Link>
          <button
            onClick={() => toggleCart(true)}
            className="relative rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] p-2.5 text-[var(--color-text-muted)] shadow-soft transition hover:text-[var(--color-text)]"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-4 w-4" />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 rounded-full bg-[var(--color-primary)] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            ) : null}
          </button>
          <ThemeToggle />
          <div>
            <ProfileDropdown />
          </div>
        </div>
      </div>
    </header>
  );
};
