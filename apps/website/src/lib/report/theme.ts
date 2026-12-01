/** Print palette, taken from the site tokens in `src/app/globals.css`. */
export const colors = {
  dark: "#17181B",
  darkRaised: "#222327",
  darkLine: "#2E3035",
  lime: "#D3F463",
  limeCard: "#D8F66F",
  pink: "#FF7D84",
  yellow: "#FFE176",
  blue: "#007AFF",
  bodyBg: "#EFEFEF",
  panel: "#F5F5F3",
  line: "#E0E0E0",
  text: "#5D616A",
  textMuted: "#8A8D95",
  ink: "#17181B",
  white: "#FFFFFF",
} as const;

export const fonts = {
  heading: "Darker Grotesque",
  body: "DM Sans",
} as const;

/** Health color for a 0 to 100 score where higher is better. */
export function scoreTone(score: number): string {
  if (score < 40) return colors.pink;
  if (score < 70) return colors.yellow;
  return colors.lime;
}

export function currency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value)));
}

/** Compact axis labels: $950, $12K, $1.4M. */
export function compactCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(Math.max(0, Math.round(value)));
}
