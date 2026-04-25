export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="skeleton h-8 w-32 mb-2" />
      <div className="skeleton h-4 w-48 mb-8" />
      <div className="bg-white rounded-3xl p-6">
        {[1,2,3,4,5,6].map((i) => (
          <div key={i} className="flex gap-4 mb-5">
            <div className="skeleton h-4 flex-1" />
            <div className="skeleton h-4 w-24" />
            <div className="skeleton h-4 w-20" />
            <div className="skeleton h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
