import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`
}

export function formatDistance(meters) {
  const km = meters / 1000
  return km >= 1 ? `${km.toFixed(1)} km` : `${meters}m`
}

export function generateId() {
  return Math.random().toString(36).substr(2, 9)
}