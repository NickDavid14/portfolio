"use client"

import { useEffect, useState } from "react"

import { profile } from "@/content/profile"

const formatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: profile.timeZone,
})

export function LocalClock() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()))
    update()
    const interval = setInterval(update, 15_000)
    return () => clearInterval(interval)
  }, [])

  return (
    <time suppressHydrationWarning className="tabular-nums">
      {time ?? "--:--"}
    </time>
  )
}
