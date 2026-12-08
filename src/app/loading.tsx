export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FF]">
      {/* Top Navbar Skeleton */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 animate-pulse rounded-xl bg-blue-100" />
            <div className="space-y-1.5">
              <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
              <div className="h-2.5 w-24 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-20 animate-pulse rounded-2xl bg-amber-100/80" />
            <div className="h-9 w-9 animate-pulse rounded-xl bg-slate-100" />
          </div>
        </div>
      </header>

      {/* Body Skeleton */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-6 px-4 py-6 sm:px-6">
        {/* Desktop Sidebar Skeleton */}
        <aside className="hidden md:flex md:w-64 md:shrink-0 md:flex-col md:gap-4">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 animate-pulse rounded-xl bg-blue-100" />
              <div className="flex-1 space-y-1.5">
                <div className="h-2.5 w-20 animate-pulse rounded bg-sky-100" />
                <div className="h-3.5 w-28 animate-pulse rounded bg-slate-200" />
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 space-y-3">
              <div className="space-y-1.5">
                <div className="h-2.5 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-2 w-full animate-pulse rounded-full bg-sky-100" />
              </div>
              <div className="space-y-1.5">
                <div className="h-2.5 w-full animate-pulse rounded bg-slate-200" />
                <div className="h-2 w-full animate-pulse rounded-full bg-emerald-100" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-2.5 space-y-2">
            <div className="h-10 w-full animate-pulse rounded-xl bg-blue-100/70" />
            <div className="h-10 w-full animate-pulse rounded-xl bg-slate-100" />
            <div className="h-10 w-full animate-pulse rounded-xl bg-slate-100" />
          </div>
        </aside>

        {/* Main Content Skeleton */}
        <main className="min-w-0 flex-1 space-y-5">
          {/* Hero Card Skeleton */}
          <div className="rounded-3xl border border-slate-200/80 bg-white overflow-hidden">
            <div className="bg-gradient-to-br from-blue-600/20 via-sky-500/15 to-cyan-400/20 p-6 sm:p-7 space-y-5">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="space-y-3 flex-1">
                  <div className="h-6 w-40 animate-pulse rounded-full bg-white/70" />
                  <div className="h-8 w-64 animate-pulse rounded-lg bg-white/80" />
                  <div className="h-4 w-full max-w-md animate-pulse rounded bg-white/60" />
                </div>
                <div className="h-12 w-56 animate-pulse rounded-xl bg-white/90" />
              </div>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="h-16 animate-pulse rounded-2xl bg-white/60" />
                <div className="h-16 animate-pulse rounded-2xl bg-white/60" />
                <div className="h-16 animate-pulse rounded-2xl bg-white/60" />
              </div>
            </div>
            <div className="p-4 flex flex-wrap gap-2">
              <div className="h-8 w-28 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-8 w-28 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-8 w-32 animate-pulse rounded-xl bg-slate-100" />
              <div className="h-8 w-28 animate-pulse rounded-xl bg-slate-100" />
            </div>
          </div>

          {/* Module Cards Skeleton */}
          <div className="space-y-3">
            <div className="h-20 w-full animate-pulse rounded-2xl border border-slate-200/80 bg-white" />
            <div className="h-20 w-full animate-pulse rounded-2xl border border-slate-200/80 bg-white" />
            <div className="h-20 w-full animate-pulse rounded-2xl border border-slate-200/80 bg-white" />
          </div>
        </main>
      </div>
    </div>
  );
}
