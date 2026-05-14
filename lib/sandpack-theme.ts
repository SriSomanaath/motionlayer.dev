import type { SandpackTheme } from "@codesandbox/sandpack-react"

export const motionlayerSandpackTheme: SandpackTheme = {
  colors: {
    surface1: "oklch(13% 0 0)",
    surface2: "oklch(16% 0 0)",
    surface3: "oklch(20% 0 0)",
    clickable: "oklch(65% 0 0)",
    base: "oklch(95% 0 0)",
    disabled: "oklch(40% 0 0)",
    hover: "oklch(98% 0 0)",
    accent: "oklch(72% 0.16 250)",
    error: "oklch(70% 0.2 25)",
    errorSurface: "oklch(22% 0.08 25)",
    warning: "oklch(78% 0.17 70)",
    warningSurface: "oklch(22% 0.06 70)",
  },
  syntax: {
    plain: "oklch(95% 0 0)",
    comment: { color: "oklch(50% 0 0)", fontStyle: "italic" },
    keyword: "oklch(75% 0.18 320)",
    tag: "oklch(80% 0.16 50)",
    punctuation: "oklch(70% 0 0)",
    definition: "oklch(85% 0.16 100)",
    property: "oklch(85% 0.14 200)",
    static: "oklch(80% 0.16 30)",
    string: "oklch(78% 0.18 145)",
  },
  font: {
    body: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
    mono: "var(--font-geist-mono), ui-monospace, monospace",
    size: "13px",
    lineHeight: "20px",
  },
}
