import type { Product as PrismaProduct, Order, OrderItem, SupplierOrder, User } from "@prisma/client";

// Extend Product with new fields added in schema
// (subcategory and salesCount may not appear in generated type until `prisma generate` is run)
export interface Product extends PrismaProduct {
  subcategory?: string | null;
  salesCount?: number;
}

export type { Order, OrderItem, SupplierOrder, User };

export interface ProductWithImages extends Omit<Product, "images"> {
  images: string[];
}

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  retailPrice: number;
  supplierPrice: number;
  quantity: number;
  slug: string;
}

export interface OrderWithItems extends Order {
  items: (OrderItem & { product: Product })[];
  supplierOrder: SupplierOrder | null;
  user: User | null;
}

export interface ProfitReport {
  totalRevenue: number;
  totalSupplierCost: number;
  totalProfit: number;
  orderCount: number;
  avgOrderValue: number;
  profitMargin: number;
}

export interface CheckoutFormData {
  email: string;
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

// Extend next-auth types
declare module "next-auth" {
  interface User {
    role?: string;
  }
  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      image?: string | null;
      role?: string;
    };
  }
}
