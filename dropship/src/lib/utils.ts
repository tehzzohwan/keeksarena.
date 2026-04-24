import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format cents to currency string */
export function formatPrice(cents: number, currency = "NGN"): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency,
  }).format(cents / 100);
}

/** Calculate retail price from supplier price and commission */
export function calcRetailPrice(
  supplierPrice: number,
  commissionType: "PERCENTAGE" | "FIXED",
  commissionValue: number
): number {
  if (commissionType === "PERCENTAGE") {
    return Math.round(supplierPrice * (1 + commissionValue / 100));
  }
  return supplierPrice + commissionValue;
}

/** Generate a mock tracking number */
export function generateTrackingNumber(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "DS";
  for (let i = 0; i < 12; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/** Slugify a string */
export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Parse images JSON field */
export function parseImages(imagesJson: string): string[] {
  try {
    return JSON.parse(imagesJson) as string[];
  } catch {
    return [];
  }
}

/** Truncate text */
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "…";
}
