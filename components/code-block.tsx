import { highlightCode } from "@/lib/code"
import { cn } from "@/lib/utils"
import { CopyButton } from "./copy-button"

type Props = {
  source: string
  language: string
  className?: string
}

export async function CodeBlock({ source, language, className }: Props) {
  const html = await highlightCode(source, language)

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border bg-subtle",
        className
      )}
    >
      <div className="flex h-9 items-center justify-between border-b border-border bg-muted/40 px-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
          {language}
        </span>
        <CopyButton text={source} />
      </div>
      <div
        className="overflow-x-auto px-4 py-4 text-[13px] leading-[1.65] [&_pre]:bg-transparent [&_pre]:p-0"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}
