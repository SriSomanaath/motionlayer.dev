import { createHighlighter, type Highlighter } from "shiki"

let highlighterPromise: Promise<Highlighter> | null = null

function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["github-dark-default", "github-light-default"],
      langs: ["tsx", "jsx", "ts", "js", "css", "html"],
    })
  }
  return highlighterPromise
}

export async function highlightCode(source: string, language: string): Promise<string> {
  const highlighter = await getHighlighter()
  return highlighter.codeToHtml(source, {
    lang: language,
    themes: {
      light: "github-light-default",
      dark: "github-dark-default",
    },
    defaultColor: false,
  })
}
