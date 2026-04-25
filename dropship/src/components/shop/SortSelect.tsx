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
      className="text-sm font-semibold border-2 rounded-full px-4 py-2.5 outline-none transition-colors cursor-pointer"
      style={{
        borderColor: "var(--border-color)",
        background: "var(--card-bg)",
        color: "var(--text-primary)",
        fontFamily: "var(--font-mono)",
        fontSize: "12px",
      }}
    >
      <option value="">Featured</option>
      <option value="sales">🔥 Highest Sales</option>
      <option value="price-asc">Price: Low → High</option>
      <option value="price-desc">Price: High → Low</option>
      <option value="name">Name A–Z</option>
    </select>
  );
}
