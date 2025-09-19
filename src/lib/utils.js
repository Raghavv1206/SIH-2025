import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * cn - utility function for merging Tailwind classes
 * @param  {...any} inputs - class names or conditional classes
 * @returns {string} - merged class string
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
