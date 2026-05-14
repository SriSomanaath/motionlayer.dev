import type { Metadata } from "next"
import { Coffee, ExternalLink, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { buyMeACoffeeUrl } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Buy me a coffee",
  description: "If motionlayer helped you become a better design engineer, send a coffee.",
}

const tiers = [
  { amount: 3, label: "Espresso", note: "A small thank-you" },
  { amount: 5, label: "Latte", note: "Helps fuel a lesson", featured: true },
  { amount: 10, label: "Carafe", note: "Truly generous" },
]

export default function BuyMeACoffeePage() {
  const url = buyMeACoffeeUrl()

  return (
    <div className="px-4 pb-24 pt-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-xl">
        <header className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card">
            <Coffee className="h-5 w-5 text-foreground" strokeWidth={1.8} />
          </div>
          <Badge variant="muted" className="mt-5">
            <Heart className="h-3 w-3" strokeWidth={2.2} />
            Support the syllabus
          </Badge>
          <h1 className="mt-4 text-balance text-[36px] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[42px]">
            Buy me a coffee
          </h1>
          <p className="mt-3 max-w-md text-pretty text-[14.5px] font-medium leading-[1.55] text-foreground/70">
            motionlayer is free. If a lesson saved you an hour, sent your work to a new level,
            or got you hired — caffeine keeps the next one shipping on time.
          </p>
        </header>

        <ul className="mt-10 grid gap-3 sm:grid-cols-3">
          {tiers.map((tier) => {
            const href = url ? `${url}${url.includes("?") ? "&" : "?"}amount=${tier.amount}` : null
            const cardClass = `group relative flex h-full flex-col rounded-xl border bg-card p-5 text-left transition-colors ${
              tier.featured ? "border-border-strong" : "border-border"
            } ${href ? "hover:bg-muted/40" : "cursor-not-allowed opacity-70 pointer-events-none"}`
            const content = (
              <>
                {tier.featured && (
                  <span className="absolute -top-2 right-3 inline-flex h-5 items-center rounded-full bg-foreground px-2 text-[10px] font-medium text-background">
                    Most chosen
                  </span>
                )}
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-foreground/55">
                  {tier.label}
                </span>
                <span className="mt-2 text-[28px] font-semibold tracking-[-0.02em] tabular-nums text-foreground">
                  ${tier.amount}
                </span>
                <span className="mt-1 text-[12.5px] font-medium leading-snug text-foreground/65">
                  {tier.note}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-foreground">
                  {href ? (
                    <>
                      Send
                      <ExternalLink
                        className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={2}
                      />
                    </>
                  ) : (
                    <span className="text-muted-foreground">Setup pending</span>
                  )}
                </span>
              </>
            )
            return (
              <li key={tier.amount}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardClass}
                  >
                    {content}
                  </a>
                ) : (
                  <div aria-disabled="true" className={cardClass}>
                    {content}
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        {!url && (
          <div className="mt-8 rounded-xl border border-dashed border-border bg-card/40 p-4 text-[12.5px] font-medium leading-[1.55] text-foreground/65">
            Tip jar isn't live yet — set <span className="font-mono font-semibold text-foreground">NEXT_PUBLIC_BUYMEACOFFEE_URL</span> to your
            Dodo Payments checkout link and the buttons activate.
          </div>
        )}

        <p className="mt-10 text-center text-[12px] font-medium text-foreground/55">
          Powered by Dodo Payments · Stripe-grade checkout, no account required.
        </p>
      </div>
    </div>
  )
}
