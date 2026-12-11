import { cn } from "@/lib/utils"

const corners = [
  "top-0 left-0 border-t border-l",
  "top-0 right-0 border-t border-r",
  "bottom-0 left-0 border-b border-l",
  "bottom-0 right-0 border-b border-r",
]

export function CornerMarks({ className, size = "size-3" }: { className?: string; size?: string }) {
  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      {corners.map((position) => (
        <span key={position} className={cn("absolute border-foreground/60", size, position)} />
      ))}
    </span>
  )
}
