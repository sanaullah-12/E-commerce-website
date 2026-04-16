"use client";

import { ReactNode, useEffect } from "react";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/navbar";
import { CartDrawer } from "@/components/layout/cart-drawer";
import { useShopStore } from "@/store/use-shop-store";

interface AppShellProps {
  children: ReactNode;
}

export const AppShell = ({ children }: AppShellProps) => {
  const initializeProducts = useShopStore((state) => state.initializeProducts);

  useEffect(() => {
    initializeProducts();
  }, [initializeProducts]);

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      <CartDrawer />
      <Toaster position="top-right" richColors closeButton />
    </>
  );
};
