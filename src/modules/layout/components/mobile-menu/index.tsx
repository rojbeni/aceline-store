"use client"

import { Fragment, useState } from "react"
import { Dialog, Transition } from "@headlessui/react"
import { Menu, X, CircleUser } from "lucide-react"
import { HttpTypes } from "@medusajs/types"

import LocalizedClientLink from "@modules/common/components/localized-client-link"
import MobileCategoryItem from "./mobile-category-item"
import ThemeToggle from "@modules/layout/components/theme-toggle"
import { useTranslation } from "@lib/context/translation-context"

type MobileMenuProps = {
  categories?: HttpTypes.StoreProductCategory[]
  /** Pinned to the bottom of the panel (language / country pickers). */
  footer?: React.ReactNode
}

const MobileMenu = ({ categories = [], footer }: MobileMenuProps) => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <button
        type="button"
        className="small:hidden flex items-center justify-center h-11 w-11 rounded-full text-surface-on hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        onClick={() => setOpen(true)}
        aria-label={t("Open menu")}
        data-testid="mobile-menu-toggle"
      >
        <Menu size={22} />
      </button>

      <Transition show={open} as={Fragment}>
        <Dialog as="div" className="relative z-[75] small:hidden" onClose={close}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-out duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-hidden">
            <div className="absolute inset-y-0 right-0 flex max-w-full">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-drawer duration-300"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-drawer duration-150"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="w-screen max-w-xs h-full bg-surface-container-low border-l border-outline-variant flex flex-col">
                  <div className="flex items-center justify-between h-16 px-6 border-b border-outline-variant shrink-0">
                    <span className="text-surface-on font-medium">{t("Menu")}</span>
                    <div className="flex items-center gap-x-1 -mr-3">
                      <ThemeToggle />
                      <button
                        type="button"
                        onClick={close}
                        aria-label={t("Close menu")}
                        data-testid="mobile-menu-close"
                        className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                      >
                        <X size={20} className="text-surface-on" />
                      </button>
                    </div>
                  </div>
                  <nav className="flex flex-col gap-y-6 overflow-y-auto overscroll-contain p-6 no-scrollbar">
                    <div className="flex flex-col gap-y-4">
                      <LocalizedClientLink
                        href="/account"
                        className="flex min-h-[44px] items-center gap-x-3 text-surface-on"
                        onClick={close}
                      >
                        <CircleUser size={20} />
                        {t("Account")}
                      </LocalizedClientLink>
                      <LocalizedClientLink
                        href="/store"
                        className="flex min-h-[44px] items-center gap-x-3 text-surface-on"
                        onClick={close}
                      >
                        {t("Shop")}
                      </LocalizedClientLink>
                    </div>

                    {categories.length > 0 && (
                      <div className="flex flex-col gap-y-1 border-t border-outline-variant pt-4">
                        {categories.map((category) => (
                          <MobileCategoryItem
                            key={category.id}
                            category={category}
                            onNavigate={close}
                          />
                        ))}
                      </div>
                    )}
                  </nav>
                  {footer && (
                    <div className="mt-auto border-t border-outline-variant px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-small-regular text-surface-on-variant">
                      {footer}
                    </div>
                  )}
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  )
}

export default MobileMenu
