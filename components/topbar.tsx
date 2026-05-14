"use client"

import { List } from "@phosphor-icons/react"
import { ThemeToggle } from "./theme-toggle"
import { useSidebar } from "./sidebar-context"
import { contactEmail } from "@/lib/utils"

export function Topbar() {
  const { toggle } = useSidebar()
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 bg-page px-3 sm:px-6">
      <button
        type="button"
        onClick={toggle}
        aria-label="Open navigation"
        className="-ml-1 flex h-9 w-9 items-center justify-center rounded-md text-foreground/85 transition-colors hover:bg-accent/60 hover:text-foreground md:hidden"
      >
        <List weight="bold" className="h-5 w-5" />
      </button>
      <div className="ml-auto flex items-center gap-2">
        <ThemeToggle />
        <a
          href={`mailto:${contactEmail()}?subject=Feedback%20on%20motionlayer`}
          className="inline-flex h-8 items-center rounded-full border border-border bg-card px-3.5 text-[13px] font-semibold text-foreground transition-colors hover:bg-muted"
        >
          Feedback
        </a>
      </div>
    </header>
  )
}
