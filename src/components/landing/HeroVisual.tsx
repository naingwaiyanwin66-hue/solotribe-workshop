export function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-md rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-6 shadow-lg"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className="h-3 w-20 rounded-full bg-blue-200" />
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-blue-300" />
          <span className="h-3 w-3 rounded-full bg-blue-200" />
          <span className="h-3 w-3 rounded-full bg-blue-100" />
        </div>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-3">
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <div className="mb-2 h-2 w-10 rounded bg-blue-100" />
          <div className="h-6 w-full rounded bg-blue-600/80" />
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <div className="mb-2 h-2 w-10 rounded bg-blue-100" />
          <div className="h-6 w-full rounded bg-blue-500/70" />
        </div>
        <div className="rounded-xl bg-white p-3 shadow-sm">
          <div className="mb-2 h-2 w-10 rounded bg-blue-100" />
          <div className="h-6 w-full rounded bg-blue-400/60" />
        </div>
      </div>

      <div className="mb-4 rounded-xl bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-end gap-2">
          <div className="h-16 w-6 rounded bg-blue-600" />
          <div className="h-12 w-6 rounded bg-blue-500" />
          <div className="h-20 w-6 rounded bg-blue-700" />
          <div className="h-10 w-6 rounded bg-blue-400" />
          <div className="h-14 w-6 rounded bg-blue-500" />
        </div>
        <div className="h-2 w-full rounded bg-slate-100" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
          <span className="h-8 w-8 rounded-full bg-blue-100" />
          <div className="flex-1 space-y-1">
            <div className="h-2 w-24 rounded bg-slate-200" />
            <div className="h-2 w-32 rounded bg-slate-100" />
          </div>
          <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
            Active
          </span>
        </div>
        <div className="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
          <span className="h-8 w-8 rounded-full bg-blue-100" />
          <div className="flex-1 space-y-1">
            <div className="h-2 w-20 rounded bg-slate-200" />
            <div className="h-2 w-28 rounded bg-slate-100" />
          </div>
          <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
            Planned
          </span>
        </div>
      </div>
    </div>
  );
}
