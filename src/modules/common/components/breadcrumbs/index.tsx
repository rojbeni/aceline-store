import { ChevronRight } from "lucide-react"

import LocalizedClientLink from "@modules/common/components/localized-client-link"

export type BreadcrumbItem = {
  label: string
  /** Omit for the current page (last item). */
  href?: string
}

const Breadcrumbs = ({ items }: { items: BreadcrumbItem[] }) => (
  <nav aria-label="Breadcrumb" data-testid="breadcrumbs">
    <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-small-regular text-surface-on-variant">
      {items.map((item, i) => (
        <li key={`${item.label}-${i}`} className="flex items-center gap-x-1.5">
          {i > 0 && (
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
          )}
          {item.href ? (
            <LocalizedClientLink
              href={item.href}
              className="rounded-sm transition-colors hover:text-surface-on hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              {item.label}
            </LocalizedClientLink>
          ) : (
            <span
              className="max-w-[24ch] truncate text-surface-on"
              aria-current="page"
            >
              {item.label}
            </span>
          )}
        </li>
      ))}
    </ol>
  </nav>
)

export default Breadcrumbs
