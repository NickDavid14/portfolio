import type { ComponentPropsWithoutRef, ElementType } from "react"

import { cn } from "@/lib/utils"

type LabelProps<T extends ElementType> = { as?: T; tone?: "muted" | "signal" | "default" } & Omit<
  ComponentPropsWithoutRef<T>,
  "as"
>

const tones = {
  muted: "text-muted-foreground",
  signal: "text-signal-ink",
  default: "text-foreground",
}

export function Label<T extends ElementType = "span">({ as, tone = "muted", className, ...props }: LabelProps<T>) {
  const Component = as ?? "span"
  return <Component className={cn("label", tones[tone], className)} {...props} />
}
