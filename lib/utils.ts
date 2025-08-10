import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// Standard shadcn utility for merging Tailwind classes
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Helper used by the Courses page for difficulty badges, etc.
export function capitalize(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s
}
