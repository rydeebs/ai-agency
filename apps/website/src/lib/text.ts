/** Lowercase a name for mid-sentence use while keeping acronyms such as "HVAC". */
export function midSentence(name: string): string {
  return name
    .split(" ")
    .map((word) => (word.length > 1 && word === word.toUpperCase() ? word : word.toLowerCase()))
    .join(" ");
}
