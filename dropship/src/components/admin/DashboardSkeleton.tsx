export default function DashboardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="mb-8">
        <div className="skeleton h-8 w-40 mb-2" />
        <div className="skeleton h-4 w-56" />
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="rounded-3xl p-6 bg-gray-200 h-36" />
        ))}
      </div>

      {/* Two column */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 h-64">
          <div className="skeleton h-5 w-32 mb-4" />
          <div className="skeleton h-36 w-full" />
        </div>
        <div className="bg-white rounded-3xl p-6 h-64">
          <div className="skeleton h-5 w-24 mb-4" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-4 w-full mb-3" />
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl p-6">
        <div className="skeleton h-5 w-32 mb-5" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex gap-4 mb-4">
            <div className="skeleton h-4 flex-1" />
            <div className="skeleton h-4 w-20" />
            <div className="skeleton h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
