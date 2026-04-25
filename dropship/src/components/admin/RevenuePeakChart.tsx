"use client";

import { formatPrice } from "@/lib/utils";

interface DataPoint {
  label: string;
  revenue: number;
  profit: number;
}

interface RevenuePeakChartProps {
  data: DataPoint[];
}

export default function RevenuePeakChart({ data }: RevenuePeakChartProps) {
  if (!data.length) {
    return (
      <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
        No revenue data yet
      </div>
    );
  }

  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);
  const chartH = 120;

  // Build SVG path for revenue line
  const points = data.map((d, i) => ({
    x: data.length === 1 ? 50 : (i / (data.length - 1)) * 100,
    y: 100 - (d.revenue / maxRevenue) * 90,
    ...d,
  }));

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x} 100 L ${points[0].x} 100 Z`;

  // Find peak
  const peakIdx = points.reduce((mi, p, i) => (p.revenue > points[mi].revenue ? i : mi), 0);
  const peak = points[peakIdx];

  return (
    <div className="relative">
      {/* Peak badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ background: "var(--forest-green)" }} />
            <span className="text-xs text-gray-500">Revenue</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ background: "var(--vibrant-orange)" }} />
            <span className="text-xs text-gray-500">Profit</span>
          </div>
        </div>
        {peak && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
            style={{ background: "rgba(255,107,44,0.1)", color: "var(--vibrant-orange)", fontFamily: "var(--font-display)" }}>
            🔝 Peak: {peak.label} — {formatPrice(peak.revenue)}
          </div>
        )}
      </div>

      {/* SVG Chart */}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full" style={{ height: `${chartH}px` }}>
        <defs>
          <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--forest-green)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--forest-green)" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--vibrant-orange)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="var(--vibrant-orange)" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Revenue area */}
        <path d={areaPath} fill="url(#revenueGrad)" />

        {/* Revenue line */}
        <path d={linePath} fill="none" stroke="var(--forest-green)" strokeWidth="1.5"
          strokeLinecap="round" strokeLinejoin="round"
          style={{ vectorEffect: "non-scaling-stroke" }} />

        {/* Profit line */}
        {(() => {
          const profitPoints = data.map((d, i) => ({
            x: data.length === 1 ? 50 : (i / (data.length - 1)) * 100,
            y: 100 - (d.profit / maxRevenue) * 90,
          }));
          const profitLine = profitPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
          return (
            <path d={profitLine} fill="none" stroke="var(--vibrant-orange)" strokeWidth="1.5"
              strokeDasharray="3,2" strokeLinecap="round"
              style={{ vectorEffect: "non-scaling-stroke" }} />
          );
        })()}

        {/* Data points + peak highlight */}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r={i === peakIdx ? "2.5" : "1.5"}
              fill={i === peakIdx ? "var(--vibrant-orange)" : "var(--forest-green)"}
              stroke="white" strokeWidth="1"
              style={{ vectorEffect: "non-scaling-stroke" }} />
            {i === peakIdx && (
              <circle cx={p.x} cy={p.y} r="5" fill="none"
                stroke="var(--vibrant-orange)" strokeWidth="1" opacity="0.4"
                style={{ vectorEffect: "non-scaling-stroke" }} />
            )}
          </g>
        ))}
      </svg>

      {/* X labels */}
      <div className="flex justify-between mt-2">
        {data.map((d, i) => (
          <span key={i} className="text-xs text-gray-400" style={{ fontFamily: "var(--font-body)" }}>
            {d.label}
          </span>
        ))}
      </div>

      {/* Bar comparison */}
      <div className="mt-5 space-y-2">
        {data.slice(-4).map((d, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-xs text-gray-400 w-10 shrink-0">{d.label}</span>
            <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
              <div className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${(d.revenue / maxRevenue) * 100}%`,
                  background: "var(--forest-green)",
                }} />
            </div>
            <span className="text-xs font-bold shrink-0" style={{ color: "var(--forest-green)", fontFamily: "var(--font-display)" }}>
              {formatPrice(d.revenue)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
