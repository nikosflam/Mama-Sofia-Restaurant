// Fills a dictionary template such as "{current} of {total}". The word order
// lives in the dictionary, so a translator can reorder the words.
export function formatSlideLabel(
  template: string,
  current: number,
  total: number,
) {
  return template
    .replace("{current}", String(current))
    .replace("{total}", String(total));
}
