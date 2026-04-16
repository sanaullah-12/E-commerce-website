"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { Edit3, PackagePlus, Trash2 } from "lucide-react";
import { PageTransition } from "@/components/common/page-transition";
import { SectionHeading } from "@/components/common/section-heading";
import { EmptyState } from "@/components/common/empty-state";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { ProductForm } from "@/components/product/product-form";
import { Product } from "@/types";
import { useShopStore } from "@/store/use-shop-store";
import { formatCurrency } from "@/utils/format";
import { toast } from "sonner";

export default function AdminProductsPage() {
  const products = useShopStore((state) => state.products);
  const addProduct = useShopStore((state) => state.addProduct);
  const updateProduct = useShopStore((state) => state.updateProduct);
  const deleteProduct = useShopStore((state) => state.deleteProduct);

  const [open, setOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | undefined>();

  const sortedProducts = useMemo(
    () => [...products].sort((a, b) => Number(b.featured) - Number(a.featured)),
    [products]
  );

  const handleCreate = () => {
    setActiveProduct(undefined);
    setOpen(true);
  };

  const handleEdit = (product: Product) => {
    setActiveProduct(product);
    setOpen(true);
  };

  return (
    <PageTransition>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionHeading
            title="Product Management"
            description="Create, edit, and remove products with local persisted data."
          />
          <Button className="gap-2" onClick={handleCreate}>
            <PackagePlus className="h-4 w-4" />
            Add Product
          </Button>
        </div>

        {sortedProducts.length === 0 ? (
          <EmptyState
            icon={<PackagePlus className="h-5 w-5" />}
            title="No products yet"
            description="Create your first product and start building your storefront catalog."
            action={<Button onClick={handleCreate}>Create Product</Button>}
          />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] shadow-soft">
            <div className="max-h-[70vh] overflow-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="sticky top-0 bg-[var(--color-card)]">
                  <tr className="border-b border-[var(--color-border)] text-[var(--color-text-muted)]">
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">Price</th>
                    <th className="px-4 py-3 font-medium">Rating</th>
                    <th className="px-4 py-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedProducts.map((product) => (
                    <tr key={product.id} className="border-b border-[var(--color-border)]/70">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="relative h-11 w-11 overflow-hidden rounded-lg">
                            <Image src={product.image} alt={product.name} fill className="object-cover" />
                          </div>
                          <div>
                            <p className="font-semibold text-[var(--color-text)]">{product.name}</p>
                            {product.featured ? (
                              <p className="text-xs text-emerald-500">Featured</p>
                            ) : null}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">{product.category}</td>
                      <td className="px-4 py-3 text-[var(--color-text)]">{formatCurrency(product.price)}</td>
                      <td className="px-4 py-3 text-[var(--color-text-muted)]">{product.rating.toFixed(1)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button
                            className="rounded-md p-2 text-[var(--color-text-muted)] transition hover:bg-[var(--color-muted)]"
                            onClick={() => handleEdit(product)}
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            className="rounded-md p-2 text-rose-500 transition hover:bg-rose-500/10"
                            onClick={() => {
                              deleteProduct(product.id);
                              toast.success("Product deleted");
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title={activeProduct ? "Edit Product" : "Create Product"}
          description="Product changes are stored in local browser storage."
        >
          <ProductForm
            initialProduct={activeProduct}
            onSubmit={(payload) => {
              if (activeProduct) {
                updateProduct(activeProduct.id, payload);
                toast.success("Product updated");
              } else {
                addProduct(payload);
                toast.success("Product created");
              }
              setOpen(false);
            }}
          />
        </Modal>
      </div>
    </PageTransition>
  );
}
