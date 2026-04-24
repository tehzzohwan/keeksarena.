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
      className="text-sm font-semibold border-2 border-gray-200 rounded-full px-4 py-2.5 bg-white outline-none focus:border-green-forest transition-colors cursor-pointer"
      style={{ fontFamily: "var(--font-display)", color: "#374151" }}
    >
      <option value="">Featured</option>
      <option value="price-asc">Price: Low to High</option>
      <option value="price-desc">Price: High to Low</option>
      <option value="name">Name A–Z</option>
    </select>
  );
}
