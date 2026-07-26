import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPassRate(rate: number | null) {
  if (rate === null) return "No board exam";
  return `${rate.toFixed(1)}%`;
}
