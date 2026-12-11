import { cn } from "@/lib/utils"

export function GridGuides({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("frame pointer-events-none absolute inset-0", className)}>
      <div className="grid h-full grid-cols-4 border-x border-line md:grid-cols-12">
        {Array.from({ length: 12 }, (_, index) => (
          <span
            key={index}
            className={cn("border-r border-line last:border-r-0", index >= 4 && "hidden md:block", index === 3 && "border-r-0 md:border-r")}
          />
        ))}
      </div>
    </div>
  )
}
