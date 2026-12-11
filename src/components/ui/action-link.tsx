import type { ComponentPropsWithoutRef } from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

export const actionVariants = cva(
  "group/action inline-flex h-11 items-center gap-2.5 px-5 text-sm font-semibold tracking-tight transition-[background-color,color,border-color,gap] duration-300 hover:gap-3.5 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform",
  {
    variants: {
      variant: {
        signal: "bg-signal text-graphite hover:bg-foreground hover:text-background",
        outline: "border border-line-strong text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
        quiet: "h-auto px-0 text-foreground hover:text-signal-ink",
      },
    },
    defaultVariants: { variant: "outline" },
  }
)

type ActionLinkProps = ComponentPropsWithoutRef<"a"> & VariantProps<typeof actionVariants> & { external?: boolean }

export function ActionLink({ variant, external, className, ...props }: ActionLinkProps) {
  return (
    <a
      className={cn(actionVariants({ variant }), className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  )
}
