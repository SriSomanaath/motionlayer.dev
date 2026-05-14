"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  BookOpenCheck,
  PackageOpen,
  FileChartLine,
  Bookmark,
  Coffee,
  Mail,
  Command,
  Search,
  Folder,
  FolderOpen,
  SquircleDashed,
  Squircle,
  type LucideIcon,
} from "lucide-react"
import { cn, buyMeACoffeeUrl, xUrl, contactEmail } from "@/lib/utils"
import { lessons } from "@/content/lessons"
import { phases } from "@/content/types"
import { useSidebar } from "./sidebar-context"
import { useProgress } from "./progress-store"
import { Logo } from "./logo"

type NavItem = {
  href: string
  label: string
  icon: LucideIcon
  kbd?: string
}

const primaryNav: NavItem[] = [
  { href: "/", label: "Home", icon: Home, kbd: "H" },
  { href: "/lessons", label: "Lessons", icon: BookOpenCheck, kbd: "L" },
  { href: "/practice", label: "Practice", icon: PackageOpen, kbd: "P" },
  { href: "/progress", label: "Progress", icon: FileChartLine },
  { href: "/saved", label: "Saved", icon: Bookmark },
]

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  )
}

function Kbd({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-[5px] border border-border bg-background/40 px-1.5 font-mono text-[10.5px] font-semibold text-foreground/55",
        className
      )}
    >
      {children}
    </kbd>
  )
}

export function Sidebar() {
  const pathname = usePathname()
  const buyUrl = buyMeACoffeeUrl()
  const { open, setOpen } = useSidebar()
  const { isComplete, ready: progressReady } = useProgress()
  const [openPhases, setOpenPhases] = useState<Set<number>>(
    () => new Set(phases.map((p) => p.number))
  )

  const togglePhase = (n: number) => {
    setOpenPhases((prev) => {
      const next = new Set(prev)
      if (next.has(n)) next.delete(n)
      else next.add(n)
      return next
    })
  }

  return (
    <>
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      />
      <aside
        data-state={open ? "open" : "closed"}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex h-svh w-[260px] shrink-0 flex-col bg-page transition-transform duration-300 ease-out will-change-transform",
          "md:sticky md:top-0 md:z-30 md:translate-x-0",
          open ? "translate-x-0 shadow-[8px_0_40px_-12px_oklch(0%_0_0/0.35)] md:shadow-none" : "-translate-x-full md:translate-x-0"
        )}
      >
        {/* Brand */}
        <div className="flex h-14 items-center px-3.5">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label="motionlayer home"
            onClick={() => setOpen(false)}
          >
            <Logo
              className="h-[22px] w-[22px] text-foreground transition-transform duration-300 group-hover:rotate-[10deg]"
              strokeWidth={2}
            />
            <span className="text-[16px] font-semibold tracking-[-0.015em]">motionlayer</span>
          </Link>
        </div>

        {/* Quick Actions row */}
        <div className="flex items-center gap-1.5 px-3 pb-3">
          <button
            type="button"
            className="flex h-9 flex-1 items-center gap-2 rounded-md border border-border bg-card px-2.5 text-[13.5px] font-medium text-foreground/85 transition-colors hover:bg-muted/60"
            aria-label="Quick actions"
          >
            <Command className="h-4 w-4 shrink-0 text-foreground/70" strokeWidth={2} />
            <span className="flex-1 truncate text-left">Quick Actions</span>
            <Kbd>⌘K</Kbd>
          </button>
          <button
            type="button"
            className="flex h-9 items-center justify-center rounded-md border border-border bg-card px-2.5 text-foreground/85 transition-colors hover:bg-muted/60"
            aria-label="Search"
          >
            <Search className="h-4 w-4 shrink-0" strokeWidth={2} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2.5 pb-3 scrollbar-none" aria-label="Main">
          <ul className="space-y-0.5">
            {primaryNav.map((item) => {
              const Icon = item.icon
              const isHome = item.href === "/"
              const active = isHome ? pathname === "/" : pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "group/item flex h-9 items-center gap-2.5 rounded-md px-2.5 text-[14px] transition-colors",
                      active
                        ? "bg-accent text-foreground font-semibold"
                        : "font-medium text-foreground/80 hover:bg-accent/60 hover:text-foreground"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5 shrink-0",
                        active ? "text-foreground" : "text-foreground/70"
                      )}
                      strokeWidth={2}
                    />
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.kbd && (
                      <Kbd className={cn(active && "border-foreground/15 bg-foreground/5 text-foreground/65")}>
                        {item.kbd}
                      </Kbd>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>

          {phases.map((phase) => {
            const phaseLessons = lessons.filter((l) => l.phase === phase.number)
            const isOpen = openPhases.has(phase.number)
            const FolderIcon = isOpen ? FolderOpen : Folder
            return (
              <div key={phase.number} className="mt-5">
                <button
                  type="button"
                  onClick={() => togglePhase(phase.number)}
                  aria-expanded={isOpen}
                  aria-controls={`phase-${phase.number}`}
                  className="group/phase mb-0.5 flex h-8 w-full items-center gap-2 rounded-md pl-2 pr-2.5 transition-colors hover:bg-accent/50"
                >
                  <FolderIcon
                    className="h-4 w-4 shrink-0 text-foreground/55 transition-colors group-hover/phase:text-foreground/80"
                    strokeWidth={2}
                  />
                  <span className="truncate text-[12.5px] font-semibold text-foreground/60 group-hover/phase:text-foreground/85">
                    {phase.number} · {phase.name}
                  </span>
                </button>
                {isOpen && phaseLessons.length > 0 && (
                  <ul id={`phase-${phase.number}`} className="space-y-0.5">
                    {phaseLessons.map((lesson) => {
                      const href = `/lessons/${lesson.slug}`
                      const active = pathname === href
                      const done = progressReady && isComplete(lesson.slug)
                      const Marker = done ? Squircle : SquircleDashed
                      return (
                        <li key={lesson.slug} className="relative pl-4">
                          <span
                            aria-hidden
                            className="absolute left-2 top-0 h-full w-px bg-border"
                          />
                          <Link
                            href={href}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setOpen(false)}
                            className={cn(
                              "group/item flex h-8 items-center gap-2 rounded-md px-2.5 text-[13.5px] transition-colors",
                              active
                                ? "bg-accent text-foreground font-semibold"
                                : "font-medium text-foreground/75 hover:bg-accent/60 hover:text-foreground"
                            )}
                          >
                            <Marker
                              className={cn(
                                "h-4 w-4 shrink-0 transition-colors",
                                done
                                  ? "text-foreground"
                                  : active
                                  ? "text-foreground/55"
                                  : "text-foreground/35"
                              )}
                              strokeWidth={2}
                              fill={done ? "currentColor" : "none"}
                              aria-label={done ? "Completed" : "Not completed"}
                            />
                            <span className="truncate">{lesson.shortTitle}</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="px-2 py-1.5">
          <ul className="space-y-px">
            <li>
              {buyUrl ? (
                <a
                  href={buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/item flex h-9 items-center gap-2.5 rounded-md px-2.5 text-[14px] font-medium text-foreground/80 transition-colors hover:bg-accent/60 hover:text-foreground"
                >
                  <Coffee className="h-5 w-5 shrink-0 text-foreground/70 group-hover/item:text-foreground" strokeWidth={2} />
                  Buy me a coffee
                </a>
              ) : (
                <Link
                  href="/buy-me-a-coffee"
                  onClick={() => setOpen(false)}
                  className="group/item flex h-9 items-center gap-2.5 rounded-md px-2.5 text-[14px] font-medium text-foreground/80 transition-colors hover:bg-accent/60 hover:text-foreground"
                >
                  <Coffee className="h-5 w-5 shrink-0 text-foreground/70 group-hover/item:text-foreground" strokeWidth={2} />
                  Buy me a coffee
                </Link>
              )}
            </li>
            <li>
              <a
                href={`mailto:${contactEmail()}`}
                className="group/item flex h-9 items-center gap-2.5 rounded-md px-2.5 text-[14px] font-medium text-foreground/80 transition-colors hover:bg-accent/60 hover:text-foreground"
              >
                <Mail className="h-5 w-5 shrink-0 text-foreground/70 group-hover/item:text-foreground" strokeWidth={2} />
                Contact
              </a>
            </li>
            <li>
              <a
                href={xUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group/item flex h-9 items-center gap-2.5 rounded-md px-2.5 text-[14px] font-medium text-foreground/80 transition-colors hover:bg-accent/60 hover:text-foreground"
              >
                <XIcon className="h-[19px] w-[19px] shrink-0 text-foreground/80 group-hover/item:text-foreground" />
                X (Twitter)
              </a>
            </li>
          </ul>
        </div>
      </aside>
    </>
  )
}
