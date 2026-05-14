import type { Metadata } from "next"
import { ProgressPageContent } from "@/components/progress-page-content"

export const metadata: Metadata = {
  title: "Progress",
  description: "Track your design engineer progress.",
}

export default function ProgressPage() {
  return (
    <div className="px-4 pb-24 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10 flex flex-col gap-3">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
            Your reps
          </span>
          <h1 className="text-[38px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[44px]">
            Progress
          </h1>
          <p className="max-w-xl text-[14.5px] font-medium leading-[1.55] text-foreground/70">
            No reps = no growth. Mark a lesson done when you've shipped its challenge.
            Progress lives in this browser until sign-in lands.
          </p>
        </header>
        <ProgressPageContent />
      </div>
    </div>
  )
}
