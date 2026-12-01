import { HttpTypes } from "@medusajs/types"
import { useTranslation } from "@lib/context/translation-context"
import { clx } from "@modules/common/components/ui"
import React from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  disabled: boolean
  "data-testid"?: string
  isValDisabled?: (val: string) => boolean
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  "data-testid": dataTestId,
  disabled,
  isValDisabled,
}) => {
  const { t } = useTranslation()
  const filteredOptions = (option.values ?? []).map((v) => v.value)

  return (
    <div className="flex flex-col gap-y-2">
      <span className="text-xsmall-regular font-semibold uppercase tracking-wider text-surface-on-variant">
        {t("Select")} {t(title)}
      </span>
      <div
        className="flex flex-wrap gap-2"
        data-testid={dataTestId}
      >
        {filteredOptions.map((v) => {
          const isCurrentValDisabled = isValDisabled ? isValDisabled(v) : false
          return (
            <button
              onClick={() => updateOption(option.id, v)}
              key={v}
              className={clx(
                "border text-small-regular font-medium min-h-[44px] rounded-lg px-3 flex-1 transition-[color,background-color,border-color,transform] duration-150 ease active:scale-[0.97] motion-reduce:active:scale-100 disabled:opacity-50 disabled:pointer-events-none min-w-[52px] cursor-pointer",
                {
                  "border-accent-fg bg-surface-container-high text-surface-on font-semibold ring-1 ring-focus":
                    v === current,
                  "border-outline-variant bg-surface-container-low text-surface-on-variant hover:border-outline hover:text-surface-on hover:bg-surface-container":
                    v !== current && !isCurrentValDisabled,
                  "opacity-40 cursor-not-allowed line-through border-outline-variant bg-surface-container-low text-surface-on-variant":
                    isCurrentValDisabled,
                }
              )}
              disabled={disabled || isCurrentValDisabled}
              data-testid="option-button"
            >
              {v}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default OptionSelect
