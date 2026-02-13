export default function SkeletonCard() {
  return (
    <div className="animate-pulse bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
      <div className="h-4 w-20 bg-white/10 rounded" />
      <div className="h-5 w-2/3 bg-white/10 rounded" />
      <div className="h-4 w-1/2 bg-white/10 rounded" />
      <div className="h-4 w-1/3 bg-white/10 rounded" />
      <div className="h-10 w-full bg-white/10 rounded-xl mt-4" />
    </div>
  );
}
