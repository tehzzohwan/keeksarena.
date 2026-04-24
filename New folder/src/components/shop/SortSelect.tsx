"use client";

interface SortSelectProps {
  defaultValue?: string;
}

export default function SortSelect({ defaultValue }: SortSelectProps) {
  return (
    <select
      defaultValue={defaultValue}
      onChange={(e) => {
        const url = new URL(window.location.href);
        url.searchParams.set("sort", e.target.value);
        window.location.href = url.toString();
      }}
      className="text-sm border border-stone-200 rounded-xl px-3 py-2.5 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-brand-500"
    >
      <option value="">Featured</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="name">Name A–Z</option>
    </select>
  );
}