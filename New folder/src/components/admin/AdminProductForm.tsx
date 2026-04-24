"use client";

import { useState } from "react";
import { createProduct, updateProduct } from "@/lib/actions/products";
import type { Product } from "@/types";
import { Plus, Edit, X } from "lucide-react";
import toast from "react-hot-toast";

const CATEGORIES = [
  "Electronics",
  "Accessories",
  "Home & Kitchen",
  "Sports & Fitness",
  "Fashion",
  "Beauty",
  "Toys",
  "Books",
  "Other",
];

interface AdminProductFormProps {
  product?: Product;
}

export default function AdminProductForm({ product }: AdminProductFormProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const isEdit = !!product;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);

    try {
      if (isEdit) {
        await updateProduct(product.id, formData);
        toast.success("Product updated");
      } else {
        await createProduct(formData);
        toast.success("Product created");
      }
      setOpen(false);
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white";
  const labelClass = "block text-xs font-semibold text-stone-600 mb-1.5";

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={
          isEdit
            ? "p-1.5 text-stone-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors"
            : "flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors text-sm"
        }
        title={isEdit ? "Edit" : undefined}
      >
        {isEdit ? <Edit size={15} /> : <><Plus size={16} /> Add Product</>}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Modal */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-stone-100">
              <h2 className="font-display text-xl font-bold text-stone-900">
                {isEdit ? "Edit Product" : "Add New Product"}
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="p-2 text-stone-400 hover:text-stone-600 hover:bg-stone-100 rounded-xl transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div>
                <label className={labelClass}>Product Name</label>
                <input
                  name="name"
                  required
                  defaultValue={product?.name}
                  placeholder="Wireless Headphones"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Description</label>
                <textarea
                  name="description"
                  required
                  defaultValue={product?.description}
                  rows={3}
                  placeholder="Describe the product…"
                  className={inputClass + " resize-none"}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Image URLs (JSON array)
                </label>
                <input
                  name="images"
                  required
                  defaultValue={product?.images ?? '["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"]'}
                  placeholder='["https://...image1.jpg","https://...image2.jpg"]'
                  className={inputClass}
                />
                <p className="text-xs text-stone-400 mt-1">
                  Paste a JSON array of image URLs
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Category</label>
                  <select
                    name="category"
                    defaultValue={product?.category ?? CATEGORIES[0]}
                    className={inputClass}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Supplier Name</label>
                  <input
                    name="supplierName"
                    required
                    defaultValue={product?.supplierName}
                    placeholder="AliExpress Supplier Co"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Supplier Price ($)</label>
                  <input
                    type="number"
                    name="supplierPrice"
                    required
                    min="0"
                    step="0.01"
                    defaultValue={
                      product ? (product.supplierPrice / 100).toFixed(2) : ""
                    }
                    placeholder="12.00"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Commission Type</label>
                  <select
                    name="commissionType"
                    defaultValue={product?.commissionType ?? "PERCENTAGE"}
                    className={inputClass}
                  >
                    <option value="PERCENTAGE">Percentage (%)</option>
                    <option value="FIXED">Fixed Amount ($)</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Commission Value</label>
                  <input
                    type="number"
                    name="commissionValue"
                    required
                    min="0"
                    step="0.01"
                    defaultValue={
                      product
                        ? product.commissionType === "FIXED"
                          ? (product.commissionValue / 100).toFixed(2)
                          : product.commissionValue
                        : ""
                    }
                    placeholder="35 or 12.00"
                    className={inputClass}
                  />
                  <p className="text-xs text-stone-400 mt-1">
                    % for percentage, $ amount for fixed
                  </p>
                </div>
              </div>

              {isEdit && (
                <div>
                  <label className={labelClass}>Status</label>
                  <select
                    name="isActive"
                    defaultValue={product?.isActive ? "true" : "false"}
                    className={inputClass}
                  >
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 py-3 border border-stone-200 text-stone-700 font-semibold rounded-xl hover:bg-stone-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 disabled:opacity-60 transition-colors"
                >
                  {loading ? "Saving…" : isEdit ? "Update Product" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
