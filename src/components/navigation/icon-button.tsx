"use client"

import type { ComponentPropsWithoutRef } from "react"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

type IconButtonProps = ComponentPropsWithoutRef<"button"> & { label: string; tooltip?: string }

export function IconButton({ label, tooltip, className, children, ...props }: IconButtonProps) {
  const button = (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "grid size-9 place-items-center text-muted-foreground transition-colors hover:bg-foreground/6 hover:text-foreground [&_svg]:size-4",
        className
      )}
      {...props}
    >
      {children}
    </button>
  )

  if (!tooltip) return button

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent className="font-mono">{tooltip}</TooltipContent>
    </Tooltip>
  )
}
