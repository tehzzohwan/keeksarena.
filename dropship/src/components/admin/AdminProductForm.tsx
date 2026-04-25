"use client";

import { useState, useEffect } from "react";
import { createProduct, updateProduct } from "@/lib/actions/products";
import type { Product } from "@/types";
import { Plus, Edit, X, Calculator, ImageIcon } from "lucide-react";
import toast from "react-hot-toast";

const CATEGORIES = [
  "Sneakers", "Running", "Boots", "Formal",
  "Loafers", "Casual", "Heels", "Sandals", "Kids",
];

const CAT_EMOJIS: Record<string, string> = {
  Sneakers: "👟", Running: "🏃", Boots: "🥾", Formal: "👞",
  Loafers: "🥿", Casual: "👟", Heels: "👠", Sandals: "🩴", Kids: "👶",
};

const DEFAULT_IMAGE = '["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"]';

interface AdminProductFormProps {
  product?: Product;
}

export default function AdminProductForm({ product }: AdminProductFormProps) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const isEdit = !!product;

  // Live retail price preview
  const [supplierPrice, setSupplierPrice] = useState(
    product ? (product.supplierPrice / 100).toFixed(2) : ""
  );
  const [commissionType, setCommissionType] = useState(
    product?.commissionType ?? "PERCENTAGE"
  );
  const [commissionValue, setCommissionValue] = useState(
    product
      ? product.commissionType === "FIXED"
        ? (product.commissionValue / 100).toFixed(2)
        : String(product.commissionValue)
      : ""
  );

  const [previewImage, setPreviewImage] = useState(
    product ? JSON.parse(product.images)?.[0] ?? "" : ""
  );

  // Calculate live retail price
  const liveRetailPrice = (() => {
    const sp = parseFloat(supplierPrice) * 100;
    const cv = parseFloat(commissionValue);
    if (!sp || isNaN(sp) || !cv || isNaN(cv)) return null;
    if (commissionType === "PERCENTAGE") return Math.round(sp * (1 + cv / 100));
    return Math.round(sp + cv * 100);
  })();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    try {
      if (isEdit) {
        await updateProduct(product.id, formData);
        toast.success("Product updated! 👟", {
          style: { background: "var(--forest-green)", color: "white", borderRadius: "12px" }
        });
      } else {
        await createProduct(formData);
        toast.success("Product added! 🎉", {
          style: { background: "var(--forest-green)", color: "white", borderRadius: "12px" }
        });
      }
      setOpen(false);
    } catch (err) {
      toast.error("Something went wrong. Try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-sm outline-none focus:border-green-600 transition-colors bg-white";
  const labelClass =
    "block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide";

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setOpen(true)}
        className={isEdit
          ? "p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"
          : "btn-orange flex items-center gap-2 px-5 py-3 text-sm"}
        title={isEdit ? "Edit product" : undefined}
      >
        {isEdit ? <Edit size={15} /> : <><Plus size={16} /> Add Product</>}
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto animate-scale-in">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 sticky top-0 bg-white rounded-t-3xl z-10">
              <div>
                <h2 className="font-black text-xl text-gray-900" style={{ fontFamily: "var(--font-display)" }}>
                  {isEdit ? "Edit Product" : "Add New Product"}
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  {isEdit ? "Update product details below" : "Fill in the details to add a new shoe"}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              {/* Image preview */}
              <div className="flex gap-4 items-start">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden bg-gray-100 shrink-0 border-2 border-dashed border-gray-200 flex items-center justify-center">
                  {previewImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={previewImage} alt="preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon size={24} className="text-gray-300" />
                  )}
                </div>
                <div className="flex-1">
                  <label className={labelClass}>Image URLs (JSON array)</label>
                  <input
                    name="images"
                    required
                    defaultValue={product?.images ?? DEFAULT_IMAGE}
                    placeholder='["https://...image1.jpg"]'
                    className={inputClass}
                    onChange={(e) => {
                      try {
                        const parsed = JSON.parse(e.target.value);
                        if (Array.isArray(parsed) && parsed[0]) setPreviewImage(parsed[0]);
                      } catch { /* ignore */ }
                    }}
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    JSON array of URLs. Preview updates as you type.
                  </p>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className={labelClass}>Product Name</label>
                <input
                  name="name"
                  required
                  defaultValue={product?.name}
                  placeholder="e.g. Classic White Leather Sneakers"
                  className={inputClass}
                />
              </div>

              {/* Description */}
              <div>
                <label className={labelClass}>Description</label>
                <textarea
                  name="description"
                  required
                  defaultValue={product?.description}
                  rows={3}
                  placeholder="Describe the shoe — materials, fit, style, occasion…"
                  className={inputClass + " resize-none"}
                />
              </div>

              {/* Category + Supplier */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={labelClass}>Category</label>
                  <select name="category" defaultValue={product?.category ?? CATEGORIES[0]}
                    className={inputClass}>
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {CAT_EMOJIS[cat]} {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Brand / Subcategory</label>
                  <input
                    name="subcategory"
                    defaultValue={product?.subcategory ?? ""}
                    placeholder="e.g. Nike, Adidas, Gucci"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass}>Supplier Name</label>
                  <input
                    name="supplierName"
                    required
                    defaultValue={product?.supplierName}
                    placeholder="e.g. SoleSource Co"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Pricing */}
              <div>
                <label className={labelClass}>Pricing</label>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <input
                      type="number"
                      name="supplierPrice"
                      required
                      min="0"
                      step="0.01"
                      value={supplierPrice}
                      onChange={(e) => setSupplierPrice(e.target.value)}
                      placeholder="Cost price $"
                      className={inputClass}
                    />
                    <p className="text-xs text-gray-400 mt-1">Supplier cost</p>
                  </div>
                  <div>
                    <select
                      name="commissionType"
                      value={commissionType}
                      onChange={(e) => setCommissionType(e.target.value)}
                      className={inputClass}
                    >
                      <option value="PERCENTAGE">% Markup</option>
                      <option value="FIXED">Fixed + $</option>
                    </select>
                    <p className="text-xs text-gray-400 mt-1">Markup type</p>
                  </div>
                  <div>
                    <input
                      type="number"
                      name="commissionValue"
                      required
                      min="0"
                      step="0.01"
                      value={commissionValue}
                      onChange={(e) => setCommissionValue(e.target.value)}
                      placeholder={commissionType === "PERCENTAGE" ? "e.g. 75" : "e.g. 20.00"}
                      className={inputClass}
                    />
                    <p className="text-xs text-gray-400 mt-1">
                      {commissionType === "PERCENTAGE" ? "%" : "$ fixed"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Live retail price preview */}
              <div className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all ${
                liveRetailPrice
                  ? "border-green-200 bg-green-50"
                  : "border-dashed border-gray-200 bg-gray-50"
              }`}>
                <Calculator size={18} style={{ color: liveRetailPrice ? "var(--forest-green)" : "#9CA3AF" }} />
                <div>
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                    Retail Price Preview
                  </p>
                  <p className="text-xl font-black mt-0.5" style={{
                    fontFamily: "var(--font-display)",
                    color: liveRetailPrice ? "var(--forest-green)" : "#D1D5DB"
                  }}>
                    {liveRetailPrice
                      ? `$${(liveRetailPrice / 100).toFixed(2)}`
                      : "Enter price & markup above"}
                  </p>
                </div>
                {liveRetailPrice && supplierPrice && (
                  <div className="ml-auto text-right">
                    <p className="text-xs text-gray-400">Your profit</p>
                    <p className="text-sm font-bold text-green-600" style={{ fontFamily: "var(--font-display)" }}>
                      +${((liveRetailPrice - parseFloat(supplierPrice) * 100) / 100).toFixed(2)}
                    </p>
                  </div>
                )}
              </div>

              {/* Status (edit only) */}
              {isEdit && (
                <div>
                  <label className={labelClass}>Status</label>
                  <select name="isActive" defaultValue={product?.isActive ? "true" : "false"}
                    className={inputClass}>
                    <option value="true">✅ Active — visible to customers</option>
                    <option value="false">🚫 Inactive — hidden from store</option>
                  </select>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setOpen(false)}
                  className="flex-1 py-3.5 border-2 border-gray-200 text-gray-700 font-bold rounded-2xl hover:bg-gray-50 transition-colors text-sm"
                  style={{ fontFamily: "var(--font-display)" }}>
                  Cancel
                </button>
                <button type="submit" disabled={loading}
                  className="btn-orange flex-1 py-3.5 text-sm disabled:opacity-60 disabled:cursor-not-allowed">
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Saving…
                    </span>
                  ) : isEdit ? "Update Product" : "Add Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
