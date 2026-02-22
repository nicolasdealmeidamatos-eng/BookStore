export function BookCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-slate-800/50 border border-white/5">
      <div className="aspect-[3/4] skeleton" />
      <div className="p-5 space-y-3">
        <div className="h-3 w-16 rounded-full skeleton" />
        <div className="h-5 w-full rounded skeleton" />
        <div className="h-4 w-24 rounded skeleton" />
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-4 w-4 rounded skeleton" />
          ))}
        </div>
        <div className="flex items-end justify-between pt-2">
          <div className="h-6 w-20 rounded skeleton" />
          <div className="h-10 w-24 rounded-xl skeleton" />
        </div>
      </div>
    </div>
  );
}

export function BookDetailSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[380px_1fr] animate-[fadeIn_0.3s_ease-out]">
      <div className="aspect-[3/4] rounded-2xl skeleton" />
      <div className="space-y-6">
        <div className="h-4 w-24 rounded-full skeleton" />
        <div className="h-10 w-3/4 rounded skeleton" />
        <div className="h-5 w-40 rounded skeleton" />
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-5 w-5 rounded skeleton" />
          ))}
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full rounded skeleton" />
          <div className="h-4 w-full rounded skeleton" />
          <div className="h-4 w-2/3 rounded skeleton" />
        </div>
        <div className="h-40 rounded-2xl skeleton" />
      </div>
    </div>
  );
}
