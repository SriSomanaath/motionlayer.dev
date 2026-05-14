import type { Lesson } from "./types"

export const lessons: Lesson[] = [
  {
    number: 1,
    slug: "why-interfaces-feel-good-or-bad",
    phase: 1,
    title: "Why interfaces feel good or bad",
    shortTitle: "Why interfaces feel",
    hook: "Two interfaces. Same features. One feels like a toy, one feels like a tool. Why?",
    concept:
      "Perceived quality is real. It is not subjective. It is the accumulated result of hundreds of small decisions — timing, spacing, color, motion — that compound into a feeling. Great design is invisible because it removes friction so completely that you stop noticing the interface and start experiencing the product.",
    keyConcepts: [
      "Perceived quality vs actual quality — they are different things",
      "The compound effect of small decisions",
      'Why "I can\'t explain why but it feels better" is a valid and trainable instinct',
      "The vocabulary of interface quality: responsive, alive, trustworthy, precise",
    ],
    interactiveDemo:
      "Two identical card components side by side. Same content, same features. One has wrong defaults across every dimension. Toggle between them. No labels explaining what's wrong — you must find it.",
    deepDive:
      "The psychology of perceived quality. Why users trust products that feel polished even before they've used the features. The connection between craft and perceived reliability.",
    challenge:
      "Find 3 interfaces in your daily life — one that feels great, one that feels fine, one that feels bad. Screenshot each. Write 2 sentences for each explaining what contributes to the feeling. Post on X with #motionlayer.",
    bar: {
      passing: 'You identified something specific (not "it looks clean").',
      great: "You identified something most people wouldn't consciously notice.",
    },
    tools: "Observation only",
    time: { read: "5 min", challenge: "20 min" },
  },
  {
    number: 2,
    slug: "anatomy-of-a-micro-interaction",
    phase: 1,
    title: "The anatomy of a micro-interaction",
    shortTitle: "Micro-interactions",
    hook: "Every interaction that has ever delighted you had the same 4 parts. Most UIs only implement 1.",
    concept:
      "Dan Saffer's framework: trigger, rules, feedback, loops and modes. Every micro-interaction — a like button, a form submit, a drag-and-drop — has all four. Most developers implement the rule (what happens) and ignore the feedback (how the UI communicates it). That gap is where polish lives.",
    keyConcepts: [
      "Trigger: what initiates the interaction (user action or system event)",
      "Rules: what happens as a result — the logic",
      "Feedback: how the UI communicates the result to the user",
      "Loops and modes: what changes about the interaction over time or repeated use",
      "The gap between rule and feedback is where most UIs fail",
    ],
    interactiveDemo:
      "A like button with all 4 layers visually annotated. Click it and watch each layer activate in sequence, highlighted and labeled. Isolate each layer to see it in action.",
    deepDive:
      "Why feedback is the most neglected layer. The psychological need for confirmation. How feedback timing affects perceived responsiveness even when the underlying speed is identical.",
    code: {
      language: "tsx",
      source: `// A like button that implements all 4 layers
function LikeButton() {
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(142)

  // Trigger: onClick
  // Rule: toggle liked state, increment/decrement count
  // Feedback: icon change + count animation + scale pulse
  // Loop: undo is always available (toggle back)

  return (
    <motion.button
      onClick={() => {
        setLiked(!liked)
        setCount(liked ? count - 1 : count + 1)
      }}
      whileTap={{ scale: 0.92 }}
    >
      <motion.div
        animate={{ scale: liked ? [1, 1.3, 1] : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <HeartIcon filled={liked} />
      </motion.div>
      <AnimatedCount value={count} />
    </motion.button>
  )
}`,
    },
    challenge:
      "Pick any button in a product you use daily. Map its 4 layers on paper. Which layers are missing or weak? Rebuild it with all 4 layers properly implemented. Post the before/after on X.",
    bar: {
      passing: "All 4 layers present.",
      great: 'The feedback layer has clear timing design — not just "it changes color."',
    },
    tools: "HTML, CSS, basic React",
    time: { read: "6 min", challenge: "45 min" },
  },
  {
    number: 3,
    slug: "duration-the-hidden-dimension-of-quality",
    phase: 1,
    title: "Duration — the hidden dimension of quality",
    shortTitle: "Duration",
    hook: "100ms feels instant. 500ms feels broken. The difference is everything.",
    concept:
      "Duration is the most impactful animation property and the least understood. Human perception has hard thresholds: below 100ms feels instant, 100–300ms feels responsive, 300–500ms is noticeable, above 500ms feels slow. But duration alone is meaningless — it interacts with easing, distance, and element size.",
    keyConcepts: [
      "The 100ms threshold: below this, users perceive no delay",
      "The 300ms sweet spot for most UI transitions",
      "Duration scales with distance: a 400px movement needs more time than a 10px one",
      "Duration scales with element size: large elements need more time to feel natural",
      "When slow is intentional: emphasis, weight, importance",
      "Never use the same duration for everything — it flattens hierarchy",
    ],
    interactiveDemo:
      'A button with a live duration slider (50ms → 1000ms). Labels that appear at each range: "imperceptible" / "just right" / "noticeable" / "feels broken." Drag to feel each threshold cross.',
    deepDive:
      'The neuroscience of time perception. Why the same duration feels different depending on context. The Disney principle of "slow in and slow out" and its connection to duration decisions.',
    code: {
      language: "css",
      source: `/* Duration scale — use these, don't invent new ones */
--duration-instant:    80ms;  /* hover states, immediate feedback */
--duration-fast:      150ms;  /* small element transitions */
--duration-normal:    250ms;  /* standard UI transitions */
--duration-slow:      400ms;  /* large elements, emphasis */
--duration-deliberate: 600ms; /* onboarding, important moments */`,
    },
    challenge:
      "Take a component you've built previously. Go through every transition/animation and consciously set each duration using the scale above. Document why you chose each value. Post the before/after.",
    bar: {
      passing: "Different durations for different interaction types.",
      great: "You can articulate why each duration was chosen.",
    },
    tools: "CSS transitions, JavaScript",
    time: { read: "5 min", challenge: "30 min" },
  },
  {
    number: 4,
    slug: "easing-why-linear-motion-looks-dead",
    phase: 1,
    title: "Easing — why linear motion looks dead",
    shortTitle: "Easing",
    hook: "Everything in nature accelerates and decelerates. Linear motion is a lie.",
    concept:
      "Easing curves define the velocity profile of an animation over time. Linear means constant velocity — no object in nature moves this way. ease-out (fast start, slow end) is the most natural for UI elements entering the screen. ease-in (slow start, fast exit) is for elements leaving. The cubic-bezier function is the tool for expressing any curve.",
    keyConcepts: [
      "Linear: mechanical, artificial, wrong for almost everything",
      "ease-out: enters fast, settles slowly — most natural for appearing elements",
      "ease-in: starts slow, exits fast — correct for disappearing elements",
      "ease-in-out: smooth start and end — for elements moving between positions",
      "cubic-bezier(x1, y1, x2, y2): the mathematical expression of any curve",
      "The Chrome DevTools curve editor: your most important tool",
    ],
    interactiveDemo:
      "A row of identical balls animating left to right with different easing curves. Hover any ball to see its bezier curve drawn live. Edit the curve, watch the motion change.",
    deepDive:
      "Why ease-out maps to how the brain expects entering objects to behave (gravity, momentum). Why apps that get easing right feel native and ones that don't feel like websites pretending to be apps.",
    code: {
      language: "css",
      source: `/* Use named curves over magic numbers when you can */
:root {
  /* Most-of-the-time defaults */
  --ease-out:    cubic-bezier(0.16, 1, 0.3, 1);    /* expressive ease-out */
  --ease-in:     cubic-bezier(0.7, 0, 0.84, 0);    /* exits */
  --ease-in-out: cubic-bezier(0.83, 0, 0.17, 1);   /* travel */

  /* Reserve these for specific intent */
  --ease-anticipate: cubic-bezier(0.36, 0, 0.66, -0.56);
  --ease-overshoot:  cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-enter { transition: opacity 250ms var(--ease-out); }
.modal-leave { transition: opacity 180ms var(--ease-in); }`,
    },
    challenge:
      "Take a transition that uses ease or linear. Replace it with the right named curve from the scale above. Then add one more transition with an overshoot curve and explain why it fits (or doesn't). Post the before/after.",
    bar: {
      passing: "Linear curves are gone; ease-out used for entries, ease-in for exits.",
      great: "You chose a curve that matches the metaphor of the motion (e.g., spring-like overshoot for a confirmation, anticipation for a dismiss).",
    },
    tools: "CSS, Framer Motion",
    time: { read: "6 min", challenge: "40 min" },
  },
  {
    number: 5,
    slug: "spring-physics-why-ios-feels-alive",
    phase: 1,
    title: "Spring physics — why iOS feels alive",
    shortTitle: "Spring physics",
    hook: "CSS easing is a fixed curve. Spring physics responds to velocity. That difference is everything.",
    concept:
      "Springs are fundamentally different from easing curves. An easing curve is predetermined — it always takes the same path in the same time. A spring responds to the velocity of the element — if you interrupt it mid-animation, it calculates a new path from its current position and velocity. This responsiveness is why iOS feels alive and most web UIs feel scripted.",
    keyConcepts: [
      "Stiffness: how strong the spring pulls back (100 = loose, 800 = snappy)",
      "Damping: how quickly oscillation dies (10 = bouncy, 40 = no bounce)",
      "Mass: how heavy the element feels (0.5 = light, 2 = heavy)",
      "Interruption: springs handle mid-animation reversal gracefully — easing doesn't",
      "When NOT to use springs: progress bars, loading indicators, anything with a known endpoint",
    ],
    interactiveDemo:
      'A drawer component. Toggle between CSS ease-out and Framer Motion spring. Sliders for stiffness, damping, mass. An "interrupt" button that reverses the animation mid-flight — watch the spring recover naturally while ease-out resets.',
    deepDive:
      'The actual physics of a mass-spring-damper system. How Apple\'s UIKit springs work. Why the interruption behavior is the key to feeling "alive."',
    code: {
      language: "tsx",
      source: `// Spring presets — start here, tune from these
const springs = {
  gentle: { type: "spring", stiffness: 200, damping: 25, mass: 1 },
  snappy: { type: "spring", stiffness: 400, damping: 30, mass: 1 },
  bouncy: { type: "spring", stiffness: 600, damping: 20, mass: 1 },
  heavy:  { type: "spring", stiffness: 300, damping: 35, mass: 2 },
}

// Usage
<motion.div
  animate={{ x: isOpen ? 0 : -300 }}
  transition={springs.snappy}
/>`,
    },
    challenge:
      "Rebuild the iOS Messages app bubble send animation using spring physics. The message should spring into position from the bottom. Post the result. Then try interrupting it — send a new message before the first one finishes animating.",
    bar: {
      passing: "Spring animation that feels natural.",
      great: "Interruption handled gracefully, no visual glitch.",
    },
    tools: "Framer Motion, React",
    time: { read: "8 min", challenge: "60 min" },
  },
  {
    number: 6,
    slug: "color-systems-building-a-palette-that-breathes",
    phase: 1,
    title: "Color systems — building a palette that breathes",
    shortTitle: "Color systems",
    hook: "Most devs pick colors. Design engineers build color systems.",
    concept:
      "A color system is a set of rules that generates every color in your UI from a small number of decisions. OKLCH (Oklab Lightness Chroma Hue) is the modern standard — it is perceptually uniform, meaning equal changes in L/C/H produce equal perceived changes in the color. HSL lies at the extremes of the color wheel. OKLCH tells the truth everywhere.",
    keyConcepts: [
      "OKLCH: L (0–1 lightness), C (0–0.4 chroma/saturation), H (0–360 hue)",
      "Perceptual uniformity: oklch(60% 0.2 30) and oklch(60% 0.2 200) have the same perceived lightness",
      "Building a scale: 9 stops from oklch(98%) to oklch(10%) with the same hue and chroma",
      "One hue → full light and dark mode system",
      "The grey mud problem in HSL: gradients through opposite hues go through grey",
      "CSS support: `oklch()` is supported in all modern browsers",
    ],
    interactiveDemo:
      "Hue slider (0–360°) generates a full OKLCH palette live. Shows the 9-stop scale, CSS variable output, and a preview on a real card component. Compare button reveals the HSL equivalent — the grey mud at the edges becomes visible.",
    deepDive:
      "The history of color spaces: sRGB → HSL → OKLCH. Why Björn Ottosson created Oklab. Why the CSS Working Group chose OKLCH. The future: P3 and Rec2020 color gamuts.",
    code: {
      language: "css",
      source: `/* A complete color system from one hue */
:root {
  --hue: 250; /* change this one value to retheme everything */

  --color-50:  oklch(98% 0.01 var(--hue));
  --color-100: oklch(93% 0.04 var(--hue));
  --color-200: oklch(85% 0.08 var(--hue));
  --color-400: oklch(70% 0.14 var(--hue));
  --color-600: oklch(55% 0.18 var(--hue));
  --color-800: oklch(35% 0.14 var(--hue));
  --color-900: oklch(20% 0.08 var(--hue));
}`,
    },
    challenge:
      "Build a complete color system for a fictional SaaS product using OKLCH. One primary hue, one accent hue, one neutral. Generate the full scale. Apply it to a card, button, and badge. Post the result with the OKLCH values used.",
    bar: {
      passing: "Consistent scale with correct lightness steps.",
      great: "Dark mode variant also generated from the same hues with adjusted chroma.",
    },
    tools: "CSS custom properties, OKLCH",
    time: { read: "9 min", challenge: "60 min" },
  },
]

export function getLessonBySlug(slug: string): Lesson | undefined {
  return lessons.find((l) => l.slug === slug)
}

export function getAdjacentLessons(slug: string): { prev?: Lesson; next?: Lesson } {
  const index = lessons.findIndex((l) => l.slug === slug)
  if (index === -1) return {}
  return {
    prev: index > 0 ? lessons[index - 1] : undefined,
    next: index < lessons.length - 1 ? lessons[index + 1] : undefined,
  }
}
