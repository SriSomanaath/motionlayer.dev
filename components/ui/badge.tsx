import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type Variant = "default" | "outline" | "muted"

const variants: Record<Variant, string> = {
  default: "bg-foreground/8 text-foreground border-transparent",
  outline: "bg-transparent text-muted-foreground border-border",
  muted: "bg-muted text-muted-foreground border-transparent",
}

type Props = HTMLAttributes<HTMLSpanElement> & {
  variant?: Variant
}

export function Badge({ className, variant = "default", ...props }: Props) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center gap-1 rounded-full border px-2 text-[10.5px] font-semibold tracking-[0.02em]",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
