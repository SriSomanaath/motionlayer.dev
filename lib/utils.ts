import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://motionlayer.dev"
}

export function buyMeACoffeeUrl(): string | null {
  const url = process.env.NEXT_PUBLIC_BUYMEACOFFEE_URL
  return url && url.length > 0 ? url : null
}

export function xUrl(): string {
  return process.env.NEXT_PUBLIC_X_URL ?? "https://x.com/SriNath693"
}

export function contactEmail(): string {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hi@motionlayer.dev"
}
