"use client";

import { useState, useRef } from "react";
import { Upload, FileText, CheckCircle, AlertCircle, X } from "lucide-react";
import { calcRetailPrice, slugify } from "@/lib/utils";
import toast from "react-hot-toast";

interface ParsedProduct {
  name: string;
  description: string;
  category: string;
  supplierName: string;
  supplierPrice: number;
  commissionType: "PERCENTAGE" | "FIXED";
  commissionValue: number;
  retailPrice: number;
  images: string;
}

const CSV_TEMPLATE = `name,description,category,supplierName,supplierPrice,commissionType,commissionValue,imageUrl
White Low-Top Sneakers,Clean minimal leather sneakers for everyday wear,Sneakers,SoleSource Co,32.00,PERCENTAGE,75,https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600
Block Heel Mules,Comfortable block heel mules in nude suede,Heels,GlamStep Distributors,28.00,PERCENTAGE,90,https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600`;

export default function CSVImport() {
  const [open, setOpen] = useState(false);
  const [parsed, setParsed] = useState<ParsedProduct[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [importing, setImporting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      parseCSV(text);
    };
    reader.readAsText(file);
  }

  function parseCSV(text: string) {
    const lines = text.trim().split("\n");
    const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
    const products: ParsedProduct[] = [];
    const errs: string[] = [];

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(",").map((c) => c.trim());
      const row: Record<string, string> = {};
      headers.forEach((h, j) => (row[h] = cols[j] ?? ""));

      if (!row.name || !row.supplierprice) {
        errs.push(`Row ${i + 1}: Missing name or supplierPrice`);
        continue;
      }

      const supplierPrice = Math.round(parseFloat(row.supplierprice) * 100);
      const commissionType = row.commissiontype?.toUpperCase() === "FIXED"
        ? "FIXED"
        : "PERCENTAGE";
      const commissionValue = commissionType === "FIXED"
        ? Math.round(parseFloat(row.commissionvalue ?? "0") * 100)
        : parseInt(row.commissionvalue ?? "50");

      if (isNaN(supplierPrice) || isNaN(commissionValue)) {
        errs.push(`Row ${i + 1}: Invalid price or commission`);
        continue;
      }

      const retailPrice = calcRetailPrice(supplierPrice, commissionType, commissionValue);

      products.push({
        name: row.name,
        description: row.description || "No description provided.",
        category: row.category || "Other",
        supplierName: row.suppliername || "Unknown Supplier",
        supplierPrice,
        commissionType,
        commissionValue,
        retailPrice,
        images: JSON.stringify([row.imageurl || "https://placehold.co/600x600"]),
      });
    }

    setParsed(products);
    setErrors(errs);
  }

  async function handleImport() {
    if (!parsed.length) return;
    setImporting(true);

    let success = 0;
    for (const product of parsed) {
      try {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...product,
            slug: slugify(product.name) + "-" + Date.now(),
          }),
        });
        if (res.ok) success++;
      } catch {
        // continue
      }
    }

    toast.success(`Imported ${success}/${parsed.length} products`);
    setImporting(false);
    setOpen(false);
    setParsed([]);
    setErrors([]);
  }

  function downloadTemplate() {
    const blob = new Blob([CSV_TEMPLATE], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "keeksarena-products-template.csv";
    a.click();
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 border border-stone-200 text-stone-700 font-semibold px-4 py-2.5 rounded-xl hover:bg-stone-50 transition-colors text-sm"
      >
        <Upload size={16} />
        Import CSV
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-stone-100">
              <h2 className="font-display text-xl font-bold text-stone-900">
                Bulk Import Products
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="p-2 text-stone-400 hover:text-stone-600 rounded-xl hover:bg-stone-100 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Template download */}
              <div className="flex items-center justify-between p-4 bg-stone-50 rounded-xl border border-stone-200">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-stone-500" />
                  <div>
                    <p className="text-sm font-semibold text-stone-800">
                      Download CSV Template
                    </p>
                    <p className="text-xs text-stone-400">
                      Use this format for importing products
                    </p>
                  </div>
                </div>
                <button
                  onClick={downloadTemplate}
                  className="text-xs text-brand-600 font-semibold hover:underline"
                >
                  Download
                </button>
              </div>

              {/* File upload */}
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-2 uppercase tracking-wide">
                  Upload CSV File
                </label>
                <div
                  className="border-2 border-dashed border-stone-200 rounded-xl p-8 text-center hover:border-brand-300 transition-colors cursor-pointer"
                  onClick={() => inputRef.current?.click()}
                >
                  <Upload size={24} className="text-stone-300 mx-auto mb-2" />
                  <p className="text-sm text-stone-500">
                    Click to upload or drag & drop
                  </p>
                  <p className="text-xs text-stone-400 mt-1">CSV files only</p>
                  <input
                    ref={inputRef}
                    type="file"
                    accept=".csv"
                    onChange={handleFile}
                    className="hidden"
                  />
                </div>
              </div>

              {/* Errors */}
              {errors.length > 0 && (
                <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle size={15} className="text-red-500" />
                    <p className="text-sm font-semibold text-red-700">
                      {errors.length} error(s)
                    </p>
                  </div>
                  {errors.map((e, i) => (
                    <p key={i} className="text-xs text-red-600">
                      {e}
                    </p>
                  ))}
                </div>
              )}

              {/* Preview */}
              {parsed.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle size={15} className="text-green-500" />
                    <p className="text-sm font-semibold text-stone-800">
                      {parsed.length} products ready to import
                    </p>
                  </div>
                  <div className="border border-stone-100 rounded-xl overflow-hidden">
                    <table className="w-full text-xs">
                      <thead className="bg-stone-50">
                        <tr>
                          {["Name", "Category", "Supplier $", "Commission", "Retail $"].map(
                            (h) => (
                              <th
                                key={h}
                                className="text-left px-3 py-2 text-stone-500 font-semibold"
                              >
                                {h}
                              </th>
                            )
                          )}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-50">
                        {parsed.slice(0, 5).map((p, i) => (
                          <tr key={i}>
                            <td className="px-3 py-2 font-medium text-stone-800 truncate max-w-[120px]">
                              {p.name}
                            </td>
                            <td className="px-3 py-2 text-stone-500">{p.category}</td>
                            <td className="px-3 py-2">${(p.supplierPrice / 100).toFixed(2)}</td>
                            <td className="px-3 py-2 text-green-600">
                              {p.commissionType === "PERCENTAGE"
                                ? `${p.commissionValue}%`
                                : `$${(p.commissionValue / 100).toFixed(2)}`}
                            </td>
                            <td className="px-3 py-2 font-bold">
                              ${(p.retailPrice / 100).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {parsed.length > 5 && (
                      <p className="text-xs text-stone-400 text-center py-2">
                        +{parsed.length - 5} more
                      </p>
                    )}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setOpen(false)}
                  className="flex-1 py-3 border border-stone-200 text-stone-700 font-semibold rounded-xl hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleImport}
                  disabled={!parsed.length || importing}
                  className="flex-1 py-3 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 disabled:opacity-60 transition-colors"
                >
                  {importing ? "Importing…" : `Import ${parsed.length} Products`}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
