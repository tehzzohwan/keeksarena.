export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="skeleton h-8 w-40 mb-2" />
      <div className="skeleton h-4 w-56 mb-8" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[1,2,3,4].map((i) => <div key={i} className="skeleton h-28 rounded-3xl" />)}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 skeleton h-64 rounded-3xl" />
        <div className="skeleton h-64 rounded-3xl" />
      </div>
    </div>
  );
}
