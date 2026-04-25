import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format kobo (smallest Naira unit) to ₦ currency string */
export function formatPrice(kobo: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(kobo / 100);
}

/** Free shipping threshold: ₦100,000 = 10,000,000 kobo */
export const FREE_SHIPPING_THRESHOLD = 10_000_000;
export const SHIPPING_FEE = 350_000; // ₦3,500

/** Calculate retail price from supplier price and commission */
export function calcRetailPrice(
  supplierPrice: number,
  commissionType: string,
  commissionValue: number
): number {
  if (commissionType === "PERCENTAGE") {
    return Math.round(supplierPrice * (1 + commissionValue / 100));
  }
  return supplierPrice + commissionValue;
}

export function generateTrackingNumber(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "KA";
  for (let i = 0; i < 12; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function slugify(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function parseImages(imagesJson: string): string[] {
  try { return JSON.parse(imagesJson) as string[]; }
  catch { return []; }
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "…";
}
