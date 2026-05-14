import Link from "next/link"
import { ButtonLink } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center px-4 py-16">
      <div className="text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
          404
        </p>
        <h1 className="mt-3 text-balance text-[42px] font-semibold leading-[1.05] tracking-[-0.028em] sm:text-[54px]">
          This page doesn't exist.
        </h1>
        <p className="mt-3 text-[14.5px] font-medium text-foreground/70">
          The lesson, link, or page you're after isn't here. Yet.
        </p>
        <div className="mt-7 flex items-center justify-center gap-2">
          <ButtonLink href="/" variant="primary" size="md">
            Back home
          </ButtonLink>
          <Link
            href="/lessons"
            className="inline-flex h-9 items-center px-3 text-[13.5px] font-semibold text-foreground/65 transition-colors hover:text-foreground"
          >
            Browse lessons
          </Link>
        </div>
      </div>
    </div>
  )
}
