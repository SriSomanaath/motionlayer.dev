import type { NextConfig } from "next"

const isDev = process.env.NODE_ENV === "development"

// Strict CSP — applies to every route except /practice
const strictScriptSrc = isDev
  ? "'self' 'unsafe-inline' 'unsafe-eval'"
  : "'self' 'unsafe-inline'"

const strictCsp = [
  `default-src 'self'`,
  `script-src ${strictScriptSrc}`,
  `style-src 'self' 'unsafe-inline'`,
  `img-src 'self' data: blob:`,
  `font-src 'self' data:`,
  `connect-src 'self'${isDev ? " ws: wss:" : ""}`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  `upgrade-insecure-requests`,
].join("; ")

// Sandpack CSP — only applied to /practice/*
// Sandpack needs: 'unsafe-eval' to run the in-browser bundler,
// codesandbox.io for the packager service, jsdelivr/unpkg for package CDNs,
// blob:/data: URLs for the iframe preview, and worker URLs.
const sandpackOrigins = [
  "https://*.codesandbox.io",
  "https://prod-packager-packages.codesandbox.io",
  "https://cdn.jsdelivr.net",
  "https://*.unpkg.com",
  "https://registry.npmjs.org",
]

const practiceCsp = [
  `default-src 'self'`,
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' ${sandpackOrigins.join(" ")}`,
  `style-src 'self' 'unsafe-inline' ${sandpackOrigins.join(" ")}`,
  `img-src 'self' data: blob: https:`,
  `font-src 'self' data: ${sandpackOrigins.join(" ")}`,
  `connect-src 'self' ${sandpackOrigins.join(" ")}${isDev ? " ws: wss:" : ""}`,
  `frame-src 'self' blob: data: ${sandpackOrigins.join(" ")}`,
  `worker-src 'self' blob:`,
  `object-src 'none'`,
  `base-uri 'self'`,
  `form-action 'self'`,
  `frame-ancestors 'none'`,
  `upgrade-insecure-requests`,
].join("; ")

const sharedSecurityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
]

const strictHeaders = [
  { key: "Content-Security-Policy", value: strictCsp },
  ...sharedSecurityHeaders,
  // COOP/CORP can stay strict on non-practice routes
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
]

const practiceHeaders = [
  { key: "Content-Security-Policy", value: practiceCsp },
  ...sharedSecurityHeaders,
  // Sandpack iframes need a slightly looser embedder policy
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
  { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
]

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  experimental: {
    typedRoutes: false,
  },
  async headers() {
    // Next.js merges headers across all matching rules with last-write-wins on
    // duplicate keys. Catch-all goes FIRST so /practice's looser CSP overrides it.
    return [
      {
        source: "/:path*",
        headers: strictHeaders,
      },
      {
        source: "/practice/:path*",
        headers: practiceHeaders,
      },
    ]
  },
}

export default config
