export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="flex justify-between mb-8">
        <div>
          <div className="skeleton h-8 w-32 mb-2" />
          <div className="skeleton h-4 w-24" />
        </div>
        <div className="skeleton h-10 w-32 rounded-full" />
      </div>
      <div className="bg-white rounded-3xl p-6">
        {[1,2,3,4,5].map((i) => (
          <div key={i} className="flex items-center gap-4 mb-5">
            <div className="skeleton w-10 h-10 rounded-xl shrink-0" />
            <div className="skeleton h-4 flex-1" />
            <div className="skeleton h-4 w-20" />
            <div className="skeleton h-4 w-16" />
            <div className="skeleton h-4 w-16" />
          </div>
        ))}
      </div>
    </div>
  );
}
