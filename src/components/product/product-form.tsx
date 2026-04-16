"use client";

import { FormEvent, useState } from "react";
import { Product, ProductCategory } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { CATEGORIES } from "@/utils/mock-data";

interface ProductFormProps {
  initialProduct?: Product;
  onSubmit: (payload: Omit<Product, "id">) => void;
}

type FormState = Omit<Product, "id">;

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  price: 0,
  image: "",
  category: "Electronics",
  description: "",
  rating: 4,
  featured: false,
};

export const ProductForm = ({ initialProduct, onSubmit }: ProductFormProps) => {
  const [form, setForm] = useState<FormState>(initialProduct ?? initialState);
  const [errors, setErrors] = useState<FormErrors>({});

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validate = () => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = "Product name is required";
    if (!form.image.trim()) nextErrors.image = "Image URL is required";
    if (!form.description.trim()) nextErrors.description = "Description is required";
    if (form.price <= 0) nextErrors.price = "Price must be greater than 0";
    if (form.rating < 1 || form.rating > 5) nextErrors.rating = "Rating must be 1-5";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...form,
      name: form.name.trim(),
      image: form.image.trim(),
      description: form.description.trim(),
      category: form.category as ProductCategory,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="name"
        label="Product Name"
        value={form.name}
        onChange={(event) => updateField("name", event.target.value)}
        error={errors.name}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="price"
          type="number"
          label="Price"
          min={0}
          step={0.01}
          value={form.price}
          onChange={(event) => updateField("price", Number(event.target.value))}
          error={errors.price}
        />
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-[var(--color-text-muted)]">Category</label>
          <select
            className="h-11 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-sm"
            value={form.category}
            onChange={(event) => updateField("category", event.target.value as ProductCategory)}
          >
            {CATEGORIES.filter((category) => category !== "All").map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
      <Input
        id="image"
        label="Image URL"
        value={form.image}
        onChange={(event) => updateField("image", event.target.value)}
        error={errors.image}
      />
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-[var(--color-text-muted)]">Description</label>
        <textarea
          className="min-h-24 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 py-2 text-sm"
          value={form.description}
          onChange={(event) => updateField("description", event.target.value)}
        />
        {errors.description ? (
          <p className="text-xs text-rose-500">{errors.description}</p>
        ) : null}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="rating"
          type="number"
          label="Rating (1-5)"
          min={1}
          max={5}
          step={0.1}
          value={form.rating}
          onChange={(event) => updateField("rating", Number(event.target.value))}
          error={errors.rating}
        />
        <label className="flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-sm text-[var(--color-text)]">
          <input
            type="checkbox"
            checked={Boolean(form.featured)}
            onChange={(event) => updateField("featured", event.target.checked)}
          />
          Featured Product
        </label>
      </div>
      <Button className="w-full" type="submit">
        {initialProduct ? "Update Product" : "Create Product"}
      </Button>
    </form>
  );
};
