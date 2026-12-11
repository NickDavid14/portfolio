import type { ComponentPropsWithoutRef } from "react"

import { profile } from "@/content/profile"
import { cn } from "@/lib/utils"

export function SignatureDash({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block h-[0.1em] min-h-0.5 w-[0.7em] shrink-0 bg-signal", className)} />
}

type SignatureProps = ComponentPropsWithoutRef<"span"> & { name?: string }

export function Signature({ name = profile.name, className, ...props }: SignatureProps) {
  return (
    <span className={cn("inline-flex items-baseline gap-[0.15em] uppercase", className)} {...props}>
      <span>{name}</span>
      <SignatureDash />
    </span>
  )
}
