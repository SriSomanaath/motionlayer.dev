"use client"

import {
  SandpackProvider,
  SandpackLayout,
  SandpackCodeEditor,
  SandpackPreview,
} from "@codesandbox/sandpack-react"
import { motionlayerSandpackTheme } from "@/lib/sandpack-theme"

const starterApp = `import { useState } from "react"
import { motion } from "framer-motion"

export default function App() {
  const [open, setOpen] = useState(false)

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        alignItems: "center",
        justifyContent: "center",
        background: "#0d0d0d",
        color: "white",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
        padding: 24,
      }}
    >
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.94 }}
        animate={{ width: open ? 240 : 96 }}
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
        style={{
          height: 48,
          border: 0,
          borderRadius: 24,
          background: "#fafafa",
          color: "#0d0d0d",
          fontWeight: 600,
          fontSize: 14,
          cursor: "pointer",
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        {open ? "Tap to collapse" : "Tap"}
      </motion.button>
    </div>
  )
}
`

const indexHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>motionlayer · practice</title>
    <style>
      html, body, #root { height: 100%; margin: 0; }
      body { background: #0d0d0d; }
    </style>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>
`

export function PracticeSandbox() {
  return (
    <SandpackProvider
      template="react-ts"
      theme={motionlayerSandpackTheme}
      files={{
        "/App.tsx": starterApp,
        "/public/index.html": { code: indexHtml, hidden: true },
      }}
      customSetup={{
        dependencies: {
          "framer-motion": "^11.15.0",
        },
      }}
      options={{
        recompileMode: "delayed",
        recompileDelay: 400,
      }}
    >
      <SandpackLayout
        style={{
          height: "100%",
          width: "100%",
          border: "none",
          borderRadius: 0,
          background: "var(--background)",
        }}
      >
        <SandpackCodeEditor
          showLineNumbers
          showInlineErrors
          showTabs
          wrapContent
          style={{ height: "100%", flex: 1 }}
        />
        <SandpackPreview
          showOpenInCodeSandbox={false}
          showRefreshButton
          showOpenNewtab={false}
          showSandpackErrorOverlay
          style={{ height: "100%", flex: 1, background: "#0d0d0d" }}
        />
      </SandpackLayout>
    </SandpackProvider>
  )
}
