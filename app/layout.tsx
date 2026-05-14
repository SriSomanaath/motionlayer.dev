import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "@/components/theme-provider"
import { Sidebar } from "@/components/sidebar"
import { Topbar } from "@/components/topbar"
import { SidebarProvider } from "@/components/sidebar-context"
import { ProgressProvider } from "@/components/progress-store"
import { siteUrl } from "@/lib/utils"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "motionlayer — become a design engineer",
    template: "%s · motionlayer",
  },
  description:
    "From zero to Rauno-level. A 60-lesson syllabus that trains your eye, your hand, and your taste. Built for design engineers.",
  applicationName: "motionlayer",
  keywords: [
    "design engineer",
    "ui engineering",
    "motion design",
    "framer motion",
    "tailwind",
    "design systems",
  ],
  authors: [{ name: "Ruhith" }],
  creator: "Ruhith",
  openGraph: {
    type: "website",
    title: "motionlayer",
    description: "From zero to Rauno-level. 60 lessons. 12 months. The complete design engineer syllabus.",
    siteName: "motionlayer",
  },
  twitter: {
    card: "summary_large_image",
    title: "motionlayer",
    description: "From zero to Rauno-level. The complete design engineer syllabus.",
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#1f1f1f" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <ProgressProvider>
            <SidebarProvider>
              <div className="flex h-svh overflow-hidden bg-page">
                <Sidebar />
                <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                  <Topbar />
                  <main className="flex min-h-0 min-w-0 flex-1 flex-col px-1.5 pb-1.5 sm:px-2 sm:pb-2">
                    <div className="min-h-0 flex-1 overflow-y-auto rounded-2xl border border-border bg-canvas">
                      {children}
                    </div>
                  </main>
                </div>
              </div>
            </SidebarProvider>
          </ProgressProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
