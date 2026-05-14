import type { Lesson } from "@/content/types"
import { DemoCanvas } from "./demo-canvas"
import { FeelDemo } from "./demos/feel-demo"
import { LikeDemo } from "./demos/like-demo"
import { DurationDemo } from "./demos/duration-demo"
import { EasingDemo } from "./demos/easing-demo"
import { SpringDemo } from "./demos/spring-demo"
import { ColorSystemDemo } from "./demos/color-system-demo"

const demos: Record<string, { Component: React.ComponentType; aspect?: "video" | "auto" | "square"; caption?: string }> = {
  "why-interfaces-feel-good-or-bad": {
    Component: FeelDemo,
    aspect: "auto",
    caption: "Toggle between polished and rough. Same content — find what changed.",
  },
  "anatomy-of-a-micro-interaction": {
    Component: LikeDemo,
    aspect: "auto",
    caption: "Tap the heart. Watch trigger → rule → feedback → loop fire in sequence.",
  },
  "duration-the-hidden-dimension-of-quality": {
    Component: DurationDemo,
    aspect: "auto",
    caption: "Drag the slider, then tap Animate. Feel each threshold cross.",
  },
  "easing-why-linear-motion-looks-dead": {
    Component: EasingDemo,
    aspect: "auto",
    caption: "Same distance. Same time. Different curves — different feelings.",
  },
  "spring-physics-why-ios-feels-alive": {
    Component: SpringDemo,
    aspect: "auto",
    caption: "Drag the parameters, then toggle. Interrupt mid-flight to feel the recovery.",
  },
  "color-systems-building-a-palette-that-breathes": {
    Component: ColorSystemDemo,
    aspect: "auto",
    caption: "One hue generates a full 10-stop scale. Move the slider — re-theme everything.",
  },
}

export function LessonDemo({ lesson }: { lesson: Lesson }) {
  const entry = demos[lesson.slug]

  if (!entry) {
    return (
      <DemoCanvas aspectRatio="auto" caption="Interactive demo landing soon.">
        <p className="max-w-md text-center text-[13.5px] font-medium leading-[1.55] text-foreground/70">
          {lesson.interactiveDemo}
        </p>
      </DemoCanvas>
    )
  }

  const { Component, aspect, caption } = entry
  return (
    <DemoCanvas aspectRatio={aspect ?? "auto"} caption={caption}>
      <Component />
    </DemoCanvas>
  )
}
