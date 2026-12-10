import { Marquee } from "@/components/ui/marquee"
import { marqueeItems } from "@/content/profile"
import { cn } from "@/lib/utils"

export function StackMarquee() {
  return (
    <div aria-hidden="true" className="relative my-8 -rotate-[1.6deg] scale-[1.03] bg-ink py-3 text-paper">
      <Marquee pauseOnHover repeat={3} className="[--duration:32s] [--gap:1.75rem]">
        {marqueeItems.map((item, index) => (
          <span key={item} className="flex items-center gap-7">
            <span
              className={cn(
                "text-2xl tracking-tight md:text-4xl",
                index % 2 === 0 ? "font-bold" : "font-serif italic"
              )}
            >
              {item}
            </span>
            <span className="text-xl text-sun">✺</span>
          </span>
        ))}
      </Marquee>
    </div>
  )
}
