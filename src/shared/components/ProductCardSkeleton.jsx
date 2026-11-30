export default function ProductCardSkeleton() {
  return (
    <div className="w-[340px] bg-white border border-zinc-300 rounded-sm overflow-hidden p-0.5 animate-pulse">
      <div className="w-full h-[270px] bg-zinc-200" />
      <div className="p-4 space-y-3">
        <div className="h-5 bg-zinc-200 rounded w-3/4" />
        <div className="h-4 bg-zinc-200 rounded w-full" />
        <div className="h-4 bg-zinc-200 rounded w-5/6" />
        <div className="flex gap-2 pt-1">
          <div className="h-5 bg-zinc-200 rounded w-16" />
          <div className="h-5 bg-zinc-200 rounded w-12" />
        </div>
      </div>
    </div>
  );
}
