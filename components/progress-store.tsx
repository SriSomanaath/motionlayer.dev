"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

type ProgressContextValue = {
  completed: ReadonlySet<string>
  count: number
  isComplete: (slug: string) => boolean
  toggle: (slug: string) => void
  markComplete: (slug: string) => void
  markIncomplete: (slug: string) => void
  reset: () => void
  ready: boolean
}

const STORAGE_KEY = "motionlayer:progress:v1"

const ProgressContext = createContext<ProgressContextValue | null>(null)

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Set<string>>(() => new Set())
  const [ready, setReady] = useState(false)

  // Hydrate from localStorage on client mount.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const list = JSON.parse(raw) as unknown
        if (Array.isArray(list)) {
          setCompleted(new Set(list.filter((v): v is string => typeof v === "string")))
        }
      }
    } catch {
      // localStorage unavailable / quota / parse error — silently ignore.
    }
    setReady(true)
  }, [])

  // Persist on change (after hydration).
  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...completed]))
    } catch {
      // Silently ignore.
    }
  }, [completed, ready])

  // Cross-tab sync.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== STORAGE_KEY || !e.newValue) return
      try {
        const list = JSON.parse(e.newValue) as unknown
        if (Array.isArray(list)) {
          setCompleted(new Set(list.filter((v): v is string => typeof v === "string")))
        }
      } catch {
        // ignore
      }
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const isComplete = useCallback((slug: string) => completed.has(slug), [completed])

  const toggle = useCallback((slug: string) => {
    setCompleted((prev) => {
      const next = new Set(prev)
      if (next.has(slug)) next.delete(slug)
      else next.add(slug)
      return next
    })
  }, [])

  const markComplete = useCallback((slug: string) => {
    setCompleted((prev) => {
      if (prev.has(slug)) return prev
      const next = new Set(prev)
      next.add(slug)
      return next
    })
  }, [])

  const markIncomplete = useCallback((slug: string) => {
    setCompleted((prev) => {
      if (!prev.has(slug)) return prev
      const next = new Set(prev)
      next.delete(slug)
      return next
    })
  }, [])

  const reset = useCallback(() => setCompleted(new Set()), [])

  const value = useMemo<ProgressContextValue>(
    () => ({
      completed,
      count: completed.size,
      isComplete,
      toggle,
      markComplete,
      markIncomplete,
      reset,
      ready,
    }),
    [completed, isComplete, toggle, markComplete, markIncomplete, reset, ready]
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider")
  return ctx
}
