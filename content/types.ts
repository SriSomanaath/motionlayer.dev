export type LessonPhase = {
  number: number
  name: string
  range: string
  tagline: string
}

export type LessonCode = {
  language: "tsx" | "jsx" | "css" | "ts" | "js" | "html"
  source: string
}

export type Lesson = {
  number: number
  slug: string
  phase: number
  title: string
  shortTitle: string
  hook: string
  concept: string
  keyConcepts: string[]
  interactiveDemo: string
  deepDive: string
  code?: LessonCode
  challenge: string
  bar: {
    passing: string
    great: string
  }
  tools: string
  time: {
    read: string
    challenge: string
  }
}

export const phases: LessonPhase[] = [
  {
    number: 1,
    name: "Learning to See",
    range: "Weeks 1–8",
    tagline: "Train your eye before you train your hand. You cannot build what you cannot see.",
  },
  {
    number: 2,
    name: "Core Motion Craft",
    range: "Weeks 9–20",
    tagline: "The vocabulary of feel. Every UI is a system of micro-decisions.",
  },
  {
    number: 3,
    name: "SVG & Advanced CSS",
    range: "Weeks 21–32",
    tagline: "Where the web's quiet superpowers live.",
  },
  {
    number: 4,
    name: "Design Foundations",
    range: "Weeks 33–40",
    tagline: "The principles behind every great interface.",
  },
  {
    number: 5,
    name: "Design Engineer Identity",
    range: "Weeks 41–50",
    tagline: "Becoming someone people hire on sight.",
  },
  {
    number: 6,
    name: "The Ceiling",
    range: "Weeks 51–60",
    tagline: "Where the craft never stops.",
  },
]
