import { Text, clx } from "@modules/common/components/ui"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import React from "react"

type AccordionItemProps = AccordionPrimitive.AccordionItemProps & {
  title: string
  subtitle?: string
  description?: string
  required?: boolean
  tooltip?: string
  forceMountContent?: true
  headingSize?: "small" | "medium" | "large"
  customTrigger?: React.ReactNode
  complete?: boolean
  active?: boolean
  triggerable?: boolean
  children: React.ReactNode
}

type AccordionProps =
  | (AccordionPrimitive.AccordionSingleProps &
      React.RefAttributes<HTMLDivElement>)
  | (AccordionPrimitive.AccordionMultipleProps &
      React.RefAttributes<HTMLDivElement>)

const Accordion: React.FC<AccordionProps> & {
  Item: React.FC<AccordionItemProps>
} = ({ children, ...props }) => {
  return (
    <AccordionPrimitive.Root {...props}>{children}</AccordionPrimitive.Root>
  )
}

const Item: React.FC<AccordionItemProps> = ({
  title,
  subtitle,
  description,
  children,
  className,
  headingSize: _headingSize = "large",
  customTrigger = undefined,
  forceMountContent = undefined,
  triggerable: _triggerable,
  ...props
}) => {
  return (
    <AccordionPrimitive.Item
      {...props}
      className={clx(
        "border-outline-variant group border-t last:mb-0 last:border-b",
        "py-2",
        className
      )}
    >
      {/* h2: accordions sit directly under the page h1 (PDP tabs, PLP
          filters); Radix's default h3 would skip a heading level. */}
      <AccordionPrimitive.Header asChild>
        <h2 className="flex flex-col px-1">
          <AccordionPrimitive.Trigger className="flex w-full items-center justify-between gap-4 py-1 cursor-pointer">
            <Text as="span" className="text-surface-on text-small-semi text-left">
              {title}
            </Text>
            {customTrigger || <MorphingTrigger />}
          </AccordionPrimitive.Trigger>
          {subtitle && (
            <Text as="span" className="mt-1 text-xsmall-regular text-surface-on-variant">
              {subtitle}
            </Text>
          )}
        </h2>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content
        forceMount={forceMountContent}
        className={clx(
          "radix-state-closed:animate-accordion-close radix-state-open:animate-accordion-open radix-state-closed:pointer-events-none px-1"
        )}
      >
        <div className="text-small-regular group-radix-state-closed:animate-accordion-close">
          {description && <Text>{description}</Text>}
          <div className="w-full">{children}</div>
        </div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  )
}

Accordion.Item = Item

const MorphingTrigger = () => {
  return (
    <div className="rounded-rounded group relative flex-shrink-0 p-[6px]">
      <div className="h-5 w-5">
        {/* Plus → minus: only the vertical bar turns, on transform alone. */}
        <span className="relative block h-full w-full">
          <span className="absolute left-1/2 top-1/2 h-[1.5px] w-[11px] -translate-x-1/2 -translate-y-1/2 rounded-circle bg-surface-on-variant transition-colors duration-200 ease-out group-radix-state-open:bg-accent-fg" />
          <span className="absolute left-1/2 top-1/2 h-[11px] w-[1.5px] -translate-x-1/2 -translate-y-1/2 rounded-circle bg-surface-on-variant transition-[transform,background-color] duration-200 ease-out group-radix-state-open:rotate-90 group-radix-state-open:bg-accent-fg" />
        </span>
      </div>
    </div>
  )
}

export default Accordion
