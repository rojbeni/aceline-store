"use client"

import { clx } from "@modules/common/components/ui"
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
  Transition,
} from "@headlessui/react"
import { Fragment, useMemo, useTransition } from "react"
import { useRouter } from "next/navigation"

import { StateType } from "@lib/hooks/use-toggle-state"
import { updateLocale } from "@lib/data/locale-actions"
import { Locale } from "@lib/data/locales"
import { useTranslation } from "@lib/context/translation-context"
import RoundFlag from "@modules/common/components/round-flag"

type LanguageOption = {
  code: string
  name: string
  localizedName: string
  countryCode: string
}

const getCountryCodeFromLocale = (localeCode: string): string => {
  try {
    const locale = new Intl.Locale(localeCode)
    if (locale.region) {
      return locale.region.toUpperCase()
    }
    const maximized = locale.maximize()
    return maximized.region?.toUpperCase() ?? localeCode.toUpperCase()
  } catch {
    const parts = localeCode.split(/[-_]/)
    return parts.length > 1 ? parts[1].toUpperCase() : parts[0].toUpperCase()
  }
}

type LanguageSelectProps = {
  inMenu?: boolean
  toggleState: StateType
  locales: Locale[]
  currentLocale: string | null
}

/**
 * Gets the localized display name for a language code using Intl API.
 * Falls back to the provided name if Intl is unavailable.
 */
const getLocalizedLanguageName = (
  code: string,
  fallbackName: string,
  displayLocale: string = "en-US"
): string => {
  try {
    const displayNames = new Intl.DisplayNames([displayLocale], {
      type: "language",
    })
    return displayNames.of(code) ?? fallbackName
  } catch {
    return fallbackName
  }
}

// An empty locale code means Medusa's base content, which is English. It is
// no longer the default (visitors without a choice get fr-FR, see getLocale),
// so it is labelled as the language it actually serves.
const DEFAULT_OPTION: LanguageOption = {
  code: "",
  name: "English",
  localizedName: "English",
  countryCode: "GB",
}

const LanguageSelect = ({
  toggleState,
  locales,
  currentLocale,
  inMenu,
}: LanguageSelectProps) => {
  const { t } = useTranslation()
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const { state, close } = toggleState

  const options = useMemo(() => {
    const baseLanguage = (code: string) => code.split("-")[0].toLowerCase()
    // "Français" rather than "Français (France)", unless two locales share a
    // language and the region is what tells them apart.
    const isAmbiguous = (code: string) =>
      locales.filter((l) => baseLanguage(l.code) === baseLanguage(code))
        .length > 1
    const localeOptions = locales.map((locale) => ({
      code: locale.code,
      name: locale.name,
      localizedName: getLocalizedLanguageName(
        isAmbiguous(locale.code) ? locale.code : baseLanguage(locale.code),
        locale.name,
        currentLocale || "en-US"
      ),
      countryCode: getCountryCodeFromLocale(locale.code),
    }))
    const defaultOpt = {
      ...DEFAULT_OPTION,
      localizedName: getLocalizedLanguageName(
        "en",
        DEFAULT_OPTION.name,
        currentLocale || "en-US"
      ),
    }
    return [defaultOpt, ...localeOptions]
  }, [locales, currentLocale])

  // Derived during render so the server HTML already shows the language.
  const current = useMemo<LanguageOption>(() => {
    if (!currentLocale) return DEFAULT_OPTION
    return (
      options.find((o) => o.code.toLowerCase() === currentLocale.toLowerCase()) ??
      DEFAULT_OPTION
    )
  }, [options, currentLocale])

  const handleChange = (option: LanguageOption) => {
    startTransition(async () => {
      await updateLocale(option.code)
      close()
      router.refresh()
    })
  }

  return (
    <div>
      <Listbox
        as="span"
        onChange={handleChange}
        defaultValue={
          currentLocale
            ? options.find(
                (o) => o.code.toLowerCase() === currentLocale.toLowerCase()
              ) ?? DEFAULT_OPTION
            : DEFAULT_OPTION
        }
        disabled={isPending}
      >
        <ListboxButton
          className="flex items-center gap-x-1.5 py-1"
          data-testid="language-select-button"
        >
          <span className={clx(!inMenu && "sr-only small:not-sr-only")}>
            {t("Language:")}
          </span>
          {current && (
            <span className="flex items-center gap-x-1.5">
              {current.countryCode && (
                <RoundFlag countryCode={current.countryCode} />
              )}
              <span
                className={clx(
                  !inMenu && "sr-only small:not-sr-only",
                  "capitalize"
                )}
              >
                {isPending ? "..." : current.localizedName}
              </span>
            </span>
          )}
        </ListboxButton>
        <div className="relative">
          <Transition
            show={state}
            as={Fragment}
            leave="transition ease-out duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <ListboxOptions
              className={clx(
                inMenu
                  ? "absolute left-0 bottom-full mb-1"
                  : "absolute right-0 top-full mt-1",
                "z-[900] w-56 max-h-[320px] overflow-y-auto no-scrollbar rounded-large border border-outline-variant bg-surface-container-high py-1 text-small-regular text-surface-on shadow-2xl"
              )}
              static
            >
              {options.map((o) => (
                <ListboxOption
                  key={o.code || "default"}
                  value={o}
                  className="flex cursor-pointer items-center gap-x-2 px-3 py-2 data-[focus]:bg-surface-container-highest data-[selected]:text-accent-fg capitalize"
                >
                  <RoundFlag countryCode={o.countryCode} />
                  {o.localizedName}
                </ListboxOption>
              ))}
            </ListboxOptions>
          </Transition>
        </div>
      </Listbox>
    </div>
  )
}

export default LanguageSelect
