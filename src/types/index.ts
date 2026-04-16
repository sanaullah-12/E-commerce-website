export type ProductCategory = "Electronics" | "Fashion" | "Home" | "Accessories" | "Wellness";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: ProductCategory;
  description: string;
  rating: number;
  featured?: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
