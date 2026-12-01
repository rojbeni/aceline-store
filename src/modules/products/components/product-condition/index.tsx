"use client"

import { ShieldCheck } from "lucide-react"

import { useTranslation } from "@lib/context/translation-context"
import {
  CONDITION_GRADES,
  ConditionGrade,
} from "@lib/util/product-options"
import { clx } from "@modules/common/components/ui"

const GRADE_ORDER: ConditionGrade[] = [
  "new",
  "like_new",
  "very_good",
  "good",
  "fair",
]

/** Compact grade pill for product cards. */
export const ConditionChip = ({
  grade,
  className,
}: {
  grade: ConditionGrade
  className?: string
}) => {
  const { t } = useTranslation()

  return (
    <span
      className={clx(
        "inline-flex items-center rounded-full border border-outline-variant px-2 py-0.5 text-xsmall-regular font-medium text-surface-on whitespace-nowrap",
        className
      )}
      data-testid="product-condition-chip"
    >
      {t(CONDITION_GRADES[grade].label)}
    </span>
  )
}

/** Product page condition block: grade scale, what it means, inspection badge. */
const ProductCondition = ({ grade }: { grade?: ConditionGrade }) => {
  const { t } = useTranslation()

  return (
    <div
      className="flex flex-col gap-y-3 rounded-large border border-outline-variant bg-surface-container-low p-4"
      data-testid="product-condition"
    >
      {grade && (
        <div className="flex flex-col gap-y-2">
          <div className="flex items-baseline justify-between gap-x-3">
            <span className="text-small-regular text-surface-on-variant">
              {t("Condition")}
            </span>
            <span className="text-sm font-semibold text-surface-on">
              {t(CONDITION_GRADES[grade].label)}
            </span>
          </div>
          {/* Five-step scale, filled up to the current grade */}
          <div
            className="grid grid-cols-5 gap-1"
            role="img"
            aria-label={`${t("Condition")}: ${t(
              CONDITION_GRADES[grade].label
            )}`}
          >
            {GRADE_ORDER.map((g, i) => (
              <span
                key={g}
                className={clx(
                  "h-1.5 rounded-full",
                  i >= GRADE_ORDER.indexOf(grade)
                    ? "bg-accent-fg"
                    : "bg-surface-container-highest"
                )}
              />
            ))}
          </div>
          <p className="text-small-regular text-surface-on-variant">
            {t(CONDITION_GRADES[grade].description)}
          </p>
        </div>
      )}
      <div className="flex items-start gap-x-2.5">
        <ShieldCheck
          className="mt-0.5 h-4 w-4 shrink-0 text-accent-fg"
          aria-hidden
        />
        <p className="text-small-regular text-surface-on-variant">
          <span className="font-semibold text-surface-on">
            {t("20-point inspected")}
          </span>{" "}
          {t("Checked by our team before listing: upper, outsole, insole and stitching.")}
        </p>
      </div>
    </div>
  )
}

export default ProductCondition
