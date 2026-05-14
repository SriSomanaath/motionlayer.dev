import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

type Variant = "primary" | "secondary" | "ghost" | "outline"
type Size = "sm" | "md" | "lg"

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/85 shadow-[0_1px_0_oklch(0%_0_0/0.06)]",
  secondary:
    "bg-card text-foreground border border-border hover:bg-muted/70 active:bg-muted",
  ghost:
    "text-foreground hover:bg-accent/60 active:bg-accent",
  outline:
    "bg-transparent text-foreground border border-border hover:bg-accent/40 active:bg-accent/70",
}

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-[13px] rounded-md gap-1.5",
  md: "h-9 px-4 text-[13.5px] rounded-md gap-2",
  lg: "h-10 px-5 text-sm rounded-lg gap-2",
}

const base =
  "inline-flex items-center justify-center font-semibold whitespace-nowrap select-none transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant = "primary", size = "md", type = "button", ...props },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
})

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant
  size?: Size
}

export const ButtonLink = forwardRef<HTMLAnchorElement, ButtonLinkProps>(function ButtonLink(
  { className, variant = "primary", size = "md", ...props },
  ref
) {
  return (
    <a
      ref={ref}
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
})
