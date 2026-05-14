import { Stone } from "lucide-react"
import type { ComponentProps } from "react"

export function Logo(props: ComponentProps<typeof Stone>) {
  return <Stone aria-hidden="true" {...props} />
}
