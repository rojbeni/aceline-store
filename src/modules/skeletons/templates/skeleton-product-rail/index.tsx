import repeat from "@lib/util/repeat"
import SkeletonProductPreview from "@modules/skeletons/components/skeleton-product-preview"

// Mirrors ProductRailCarousel: heading row + one row of cards (1 → 2 → 3 → 4 visible).
const SkeletonProductRail = () => {
  return (
    <div className="content-container py-12 small:py-24">
      <div className="flex justify-between items-center mb-8">
        <div className="w-48 h-8 animate-pulse bg-surface-container-high rounded-base" />
        <div className="w-20 h-5 animate-pulse bg-surface-container-high rounded-base" />
      </div>
      <ul className="flex gap-x-6 overflow-hidden">
        {repeat(4).map((index) => (
          <li
            key={index}
            className="min-w-0 flex-[0_0_75%] xsmall:flex-[0_0_50%] small:flex-[0_0_33.333%] medium:flex-[0_0_25%]"
          >
            <SkeletonProductPreview />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SkeletonProductRail
