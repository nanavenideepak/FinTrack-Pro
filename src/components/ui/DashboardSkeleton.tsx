export function DashboardSkeleton() {
  return (
    <div className="flex-1 flex flex-col min-h-screen" role="status" aria-label="Loading">
      {/* Navbar skeleton */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/80 px-4 py-3 sm:px-6 animate-pulse">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 bg-muted rounded lg:hidden" />
          <div className="h-6 w-32 bg-muted rounded" />
        </div>
        <div className="flex gap-2">
          <div className="h-7 w-20 bg-muted rounded-lg hidden md:block" />
          <div className="h-7 w-16 bg-muted rounded-lg" />
          <div className="h-8 w-8 bg-muted rounded-lg" />
        </div>
      </div>

      {/* Content skeleton */}
      <div className="flex-1 p-4 sm:p-6 space-y-6 animate-pulse">
        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-5">
              <div className="flex justify-between items-center">
                <div className="h-4 w-24 bg-muted rounded" />
                <div className="h-9 w-9 bg-muted rounded-lg" />
              </div>
              <div className="h-8 w-28 bg-muted rounded mt-3" />
              <div className="h-3 w-20 bg-muted rounded mt-2" />
            </div>
          ))}
        </div>

        {/* Chart placeholders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-card p-5">
              <div className="h-4 w-32 bg-muted rounded mb-4" />
              <div className="h-56 bg-muted/40 rounded-lg" />
            </div>
          ))}
        </div>

        {/* Bottom section placeholder */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="h-4 w-36 bg-muted rounded mb-4" />
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1.5">
                    <div className="h-3.5 w-20 bg-muted rounded" />
                    <div className="h-3.5 w-28 bg-muted rounded" />
                  </div>
                  <div className="h-2 bg-muted rounded-full" />
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <div className="flex justify-between mb-4">
              <div className="h-4 w-32 bg-muted rounded" />
              <div className="h-4 w-16 bg-muted rounded" />
            </div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 bg-muted rounded-full" />
                    <div>
                      <div className="h-3.5 w-28 bg-muted rounded mb-1" />
                      <div className="h-3 w-16 bg-muted rounded" />
                    </div>
                  </div>
                  <div className="h-4 w-16 bg-muted rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <span className="sr-only">Loading dashboard...</span>
    </div>
  );
}
