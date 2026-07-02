import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** Merge Tailwind classes with clsx */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Get flag image URL from flagcdn.com */
export function getFlagUrl(code: string): string {
  return `https://flagcdn.com/w80/${code.toLowerCase()}.png`
}

/** Get large flag image URL */
export function getFlagUrlLarge(code: string): string {
  return `https://flagcdn.com/w160/${code.toLowerCase()}.png`
}
