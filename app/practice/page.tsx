"use client"

import dynamic from "next/dynamic"
import { Code2, Loader2 } from "lucide-react"

const PracticeSandbox = dynamic(
  () => import("@/components/practice-sandbox").then((m) => m.PracticeSandbox),
  {
    ssr: false,
    loading: () => <SandboxLoading />,
  }
)

export default function PracticePage() {
  return (
    <div className="flex h-[calc(100svh-3.5rem)] flex-col">
      <PracticeHeader />
      <div className="min-h-0 flex-1">
        <PracticeSandbox />
      </div>
    </div>
  )
}

function PracticeHeader() {
  return (
    <div className="flex h-12 shrink-0 items-center gap-3 border-b border-border bg-background px-4 sm:px-6">
      <div className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-card">
        <Code2 className="h-4 w-4 text-foreground/80" strokeWidth={2} />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-[13.5px] font-semibold tracking-[-0.005em] text-foreground">
          Practice
        </span>
        <span className="mt-0.5 text-[11px] font-medium text-foreground/55">
          A live sandbox · React + TypeScript + Framer Motion · runs in your browser
        </span>
      </div>
    </div>
  )
}

function SandboxLoading() {
  return (
    <div className="flex h-full items-center justify-center bg-background">
      <div className="flex items-center gap-2.5 text-foreground/65">
        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2.25} />
        <span className="text-[13px] font-semibold">Booting sandbox…</span>
      </div>
    </div>
  )
}
