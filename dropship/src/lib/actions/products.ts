"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { calcRetailPrice, slugify } from "@/lib/utils";

async function requireAdmin() {
  const session = await auth();
  if (!session || session.user.role !== "ADMIN") throw new Error("Unauthorized");
  return session;
}

export async function getProducts(options?: {
  category?: string;
  subcategory?: string;
  search?: string;
  active?: boolean;
  sort?: string;
}) {
  return prisma.product.findMany({
    where: {
      isActive: options?.active !== undefined ? options.active : true,
      ...(options?.category && { category: options.category }),
      ...(options?.subcategory && { subcategory: options.subcategory }),
      ...(options?.search && {
        OR: [
          { name: { contains: options.search, mode: "insensitive" } },
          { description: { contains: options.search, mode: "insensitive" } },
          { subcategory: { contains: options.search, mode: "insensitive" } },
        ],
      }),
    },
    orderBy:
      options?.sort === "sales"
        ? { salesCount: "desc" }
        : options?.sort === "price-asc"
        ? { retailPrice: "asc" }
        : options?.sort === "price-desc"
        ? { retailPrice: "desc" }
        : options?.sort === "name"
        ? { name: "asc" }
        : { createdAt: "desc" },
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({ where: { slug, isActive: true } });
}

export async function getCategories() {
  const products = await prisma.product.findMany({
    where: { isActive: true },
    select: { category: true, subcategory: true },
    distinct: ["category"],
  });
  return products.map((p) => p.category);
}

export async function getSubcategories(category: string) {
  const products = await prisma.product.findMany({
    where: { isActive: true, category },
    select: { subcategory: true },
    distinct: ["subcategory"],
  });
  return products.map((p) => p.subcategory).filter(Boolean) as string[];
}

export async function createProduct(formData: FormData) {
  await requireAdmin();

  const supplierPrice = Math.round(parseFloat(formData.get("supplierPrice") as string) * 100);
  const commissionType = formData.get("commissionType") as string;
  const commissionValue =
    commissionType === "FIXED"
      ? Math.round(parseFloat(formData.get("commissionValue") as string) * 100)
      : parseInt(formData.get("commissionValue") as string);
  const retailPrice = calcRetailPrice(supplierPrice, commissionType, commissionValue);
  const name = formData.get("name") as string;

  await prisma.product.create({
    data: {
      name,
      slug: slugify(name) + "-" + Date.now(),
      description: formData.get("description") as string,
      images: formData.get("images") as string,
      category: formData.get("category") as string,
      subcategory: (formData.get("subcategory") as string) || null,
      supplierName: formData.get("supplierName") as string,
      supplierPrice,
      commissionType,
      commissionValue,
      retailPrice,
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
}

export async function updateProduct(id: string, formData: FormData) {
  await requireAdmin();

  const supplierPrice = Math.round(parseFloat(formData.get("supplierPrice") as string) * 100);
  const commissionType = formData.get("commissionType") as string;
  const commissionValue =
    commissionType === "FIXED"
      ? Math.round(parseFloat(formData.get("commissionValue") as string) * 100)
      : parseInt(formData.get("commissionValue") as string);
  const retailPrice = calcRetailPrice(supplierPrice, commissionType, commissionValue);

  await prisma.product.update({
    where: { id },
    data: {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      images: formData.get("images") as string,
      category: formData.get("category") as string,
      subcategory: (formData.get("subcategory") as string) || null,
      supplierName: formData.get("supplierName") as string,
      supplierPrice,
      commissionType,
      commissionValue,
      retailPrice,
      isActive: formData.get("isActive") === "true",
    },
  });

  revalidatePath("/admin/products");
  revalidatePath("/shop");
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await prisma.product.update({ where: { id }, data: { isActive: false } });
  revalidatePath("/admin/products");
}

export async function incrementSalesCount(productId: string, qty: number) {
  await prisma.product.update({
    where: { id: productId },
    data: { salesCount: { increment: qty } },
  });
}
