const SkeletonProductPreview = () => {
  return (
    <div className="animate-pulse">
      <div className="aspect-[4/5] w-full rounded-large bg-surface-container" />
      <div className="mt-3 flex flex-col gap-y-2">
        <div className="h-3 w-1/3 rounded-full bg-surface-container" />
        <div className="h-4 w-4/5 rounded-full bg-surface-container" />
        <div className="h-4 w-1/4 rounded-full bg-surface-container" />
      </div>
    </div>
  )
}

export default SkeletonProductPreview
