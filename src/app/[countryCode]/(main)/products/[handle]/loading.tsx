// Mirrors the product template grid so the page doesn't jump when it loads.
export default function Loading() {
  return (
    <div className="animate-pulse">
      <div className="content-container pt-4 small:pt-6">
        <div className="h-3 w-48 rounded-full bg-surface-container" />
      </div>
      <div className="content-container grid grid-cols-1 gap-y-6 py-6 small:grid-cols-[minmax(0,600px)_minmax(0,420px)] small:justify-center small:items-start small:gap-x-10 medium:gap-x-16">
        <div className="flex flex-col gap-y-3">
          <div className="aspect-square w-full rounded-large bg-surface-container" />
          <div className="flex gap-x-2">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-14 w-14 rounded-base bg-surface-container" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-y-4">
          <div className="h-3 w-16 rounded-full bg-surface-container" />
          <div className="h-7 w-3/4 rounded-full bg-surface-container" />
          <div className="h-16 w-full rounded-large bg-surface-container" />
          <div className="h-3 w-full rounded-full bg-surface-container" />
          <div className="h-3 w-5/6 rounded-full bg-surface-container" />
          <div className="mt-4 h-6 w-24 rounded-full bg-surface-container" />
          <div className="h-12 w-full rounded-lg bg-surface-container" />
        </div>
      </div>
    </div>
  )
}
