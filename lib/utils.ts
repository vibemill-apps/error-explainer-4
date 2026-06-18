// Utility helpers (currently none needed, but kept for future use)
export function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
