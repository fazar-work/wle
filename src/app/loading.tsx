export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/15 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-white/60 bg-white/90 px-7 py-6 shadow-xl backdrop-blur-md">
        <div className="relative h-10 w-10">
          <div className="absolute inset-0 rounded-full border-4 border-sky-100" />
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-blue-600 border-r-cyan-500" />
        </div>
        <p className="text-xs font-extrabold tracking-wide text-slate-600">
          Loading...
        </p>
      </div>
    </div>
  );
}
