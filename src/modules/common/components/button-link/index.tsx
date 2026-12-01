import { buttonClasses, clx } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ButtonLinkProps = {
  href: string
  variant?: "primary" | "secondary" | "transparent"
  size?: "small" | "medium" | "large"
  className?: string
  children: React.ReactNode
  onClick?: () => void
  "data-testid"?: string
}

/** A link styled as a Button — use instead of wrapping <Button> in a link. */
const ButtonLink = ({
  href,
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps) => (
  <LocalizedClientLink
    href={href}
    className={clx(buttonClasses({ variant, size }), className)}
    {...props}
  >
    {children}
  </LocalizedClientLink>
)

export default ButtonLink
