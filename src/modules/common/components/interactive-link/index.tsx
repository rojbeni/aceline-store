import { ArrowUpRightMini } from "@medusajs/icons"
import { Text } from "@modules/common/components/ui"
import LocalizedClientLink from "../localized-client-link"
type InteractiveLinkProps = {
  href: string
  children?: React.ReactNode
  onClick?: () => void
}

const InteractiveLink = ({
  href,
  children,
  onClick,
  ...props
}: InteractiveLinkProps) => {
  return (
    <LocalizedClientLink
      className="flex gap-x-1 items-center group text-surface-on transition-colors hover:text-accent-fg"
      href={href}
      onClick={onClick}
      {...props}
    >
      <Text className="text-base-semi underline-offset-4 group-hover:underline">
        {children}
      </Text>
      <ArrowUpRightMini
        className="transition-transform duration-150 ease-out [@media(hover:hover)]:group-hover:rotate-45"
        color="currentColor"
      />
    </LocalizedClientLink>
  )
}

export default InteractiveLink
