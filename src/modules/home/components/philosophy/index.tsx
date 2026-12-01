import { ShieldCheck, Leaf, CircleDollarSign } from "lucide-react"

import { getLocale } from "@lib/data/locale-actions"
import { getTranslation } from "@lib/util/translations"

export default async function Philosophy() {
  const locale = await getLocale()
  const t = (key: string) => getTranslation(locale, key)

  return (
    <section className="bg-surface-container-lowest py-16 md:py-24 border-t border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="text-accent-fg p-4 bg-surface-container-low rounded-full border-2 border-accent-fg mb-2">
            <ShieldCheck className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-semibold text-surface-on">{t("Meticulously Inspected")}</h3>
          <p className="text-surface-on-variant text-sm md:text-base leading-relaxed">
            {t("Every pair goes through a 20-point inspection before it is listed: soles, upper, insole, stitching.")}
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="text-accent-fg p-4 bg-surface-container-low rounded-full border-2 border-accent-fg mb-2">
            <Leaf className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-semibold text-surface-on">{t("Sustainability First")}</h3>
          <p className="text-surface-on-variant text-sm md:text-base leading-relaxed">
            {t("Give quality tennis gear a second life instead of a landfill.")}
          </p>
        </div>
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="text-accent-fg p-4 bg-surface-container-low rounded-full border-2 border-accent-fg mb-2">
            <CircleDollarSign className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-semibold text-surface-on">{t("Pro Gear, Smarter Prices")}</h3>
          <p className="text-surface-on-variant text-sm md:text-base leading-relaxed">
            {t("Top performance shoes from the leading brands, for up to 60% less than new.")}
          </p>
        </div>
      </div>
    </section>
  )
}
