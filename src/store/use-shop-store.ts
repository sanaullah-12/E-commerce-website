"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { CartItem, Product } from "@/types";
import { MOCK_PRODUCTS } from "@/utils/mock-data";

const BROKEN_IMAGE_MAP: Record<string, string> = {
  "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=1200&q=80":
    "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1616628182509-6f8c8f2b6ed9?auto=format&fit=crop&w=1200&q=80":
    "https://images.unsplash.com/photo-1604335399105-a0c585fd81a1?auto=format&fit=crop&w=1200&q=80",
};

const normalizeProductImages = (products: Product[]) =>
  products.map((product) => {
    const fixedImage = BROKEN_IMAGE_MAP[product.image];
    return fixedImage ? { ...product, image: fixedImage } : product;
  });

interface ShopStore {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  initializeProducts: () => void;
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: string, updates: Omit<Product, "id">) => void;
  deleteProduct: (id: string) => void;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  toggleCart: (open?: boolean) => void;
}

export const useShopStore = create<ShopStore>()(
  persist(
    (set, get) => ({
      products: [],
      cart: [],
      wishlist: [],
      isCartOpen: false,
      initializeProducts: () => {
        const currentProducts = get().products;
        const baseProducts = currentProducts.length === 0 ? MOCK_PRODUCTS : currentProducts;
        const normalizedProducts = normalizeProductImages(baseProducts);

        const hasChanges = normalizedProducts.some(
          (product, index) => product.image !== baseProducts[index]?.image
        );

        if (currentProducts.length === 0 || hasChanges) {
          set({ products: normalizedProducts });
        }
      },
      addProduct: (product) => {
        const newProduct: Product = {
          ...product,
          id: crypto.randomUUID(),
        };
        set((state) => ({ products: [newProduct, ...state.products] }));
      },
      updateProduct: (id, updates) => {
        set((state) => ({
          products: state.products.map((product) =>
            product.id === id ? { ...product, ...updates } : product
          ),
        }));
      },
      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((product) => product.id !== id),
          cart: state.cart.filter((item) => item.productId !== id),
          wishlist: state.wishlist.filter((wishlistId) => wishlistId !== id),
        }));
      },
      addToCart: (productId) => {
        set((state) => {
          const existing = state.cart.find((item) => item.productId === productId);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }
          return { cart: [{ productId, quantity: 1 }, ...state.cart] };
        });
      },
      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.productId !== productId),
        }));
      },
      updateCartQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        set((state) => ({
          cart: state.cart.map((item) =>
            item.productId === productId ? { ...item, quantity } : item
          ),
        }));
      },
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (productId) => {
        set((state) => {
          const exists = state.wishlist.includes(productId);
          return {
            wishlist: exists
              ? state.wishlist.filter((id) => id !== productId)
              : [productId, ...state.wishlist],
          };
        });
      },
      toggleCart: (open) => {
        set((state) => ({ isCartOpen: open ?? !state.isCartOpen }));
      },
    }),
    {
      name: "shop-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        products: state.products,
        cart: state.cart,
        wishlist: state.wishlist,
      }),
    }
  )
);

export const selectCartCount = (state: ShopStore) =>
  state.cart.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state: ShopStore) =>
  state.cart.reduce((sum, item) => {
    const product = state.products.find((p) => p.id === item.productId);
    return sum + (product?.price ?? 0) * item.quantity;
  }, 0);
