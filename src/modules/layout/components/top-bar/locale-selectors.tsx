"use client"

import useToggleState, { StateType } from "@lib/hooks/use-toggle-state"
import { Locale } from "@lib/data/locales"
import { HttpTypes } from "@medusajs/types"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"

type LocaleSelectorsProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
  /** Mobile menu: options open upward and the value names stay visible. */
  inMenu?: boolean
}

/** Language + delivery-country pickers; each dropdown opens on hover. */
const onTriggerClick = (e: React.MouseEvent<HTMLElement>, state: StateType) => {
  // Click/Enter only opens: a tap fires the emulated hover (open) first, so
  // toggling would close it again. Escape, mouse leave and picking close it.
  if ((e.target as HTMLElement).closest("[data-testid$='-select-button']")) {
    state.open()
  }
}

export default function LocaleSelectors({
  regions,
  locales,
  currentLocale,
  inMenu,
}: LocaleSelectorsProps) {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
    <div
      className={
        inMenu
          ? "flex flex-col items-start gap-y-3"
          : "flex items-center gap-x-4"
      }
    >
      {!!locales?.length && (
        <div
          className="cursor-pointer transition-colors hover:text-surface-on"
          onMouseEnter={languageToggleState.open}
          onMouseLeave={languageToggleState.close}
          // Hover alone left keyboard and touch users unable to open it
          onClick={(e) => onTriggerClick(e, languageToggleState)}
          onKeyDown={(e) => e.key === "Escape" && languageToggleState.close()}
        >
          <LanguageSelect
            toggleState={languageToggleState}
            inMenu={inMenu}
            locales={locales}
            currentLocale={currentLocale}
          />
        </div>
      )}
      {!!regions?.length && (
        <div
          className="cursor-pointer transition-colors hover:text-surface-on"
          onMouseEnter={countryToggleState.open}
          onMouseLeave={countryToggleState.close}
          // Hover alone left keyboard and touch users unable to open it
          onClick={(e) => onTriggerClick(e, countryToggleState)}
          onKeyDown={(e) => e.key === "Escape" && countryToggleState.close()}
        >
          <CountrySelect
            toggleState={countryToggleState}
            regions={regions}
            inMenu={inMenu}
          />
        </div>
      )}
    </div>
  )
}
