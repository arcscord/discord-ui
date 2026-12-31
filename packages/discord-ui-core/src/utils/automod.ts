/** Splits a flagged message so renderers can highlight what triggered the rule, ignoring case. */
export function splitAutoModMatch(content: string, matched: string | undefined): {
  text: string;
  matched: boolean;
}[] {
  if (!matched) {
    return content
      ? [
          { text: content, matched: false },
        ]
      : [];
  }
  const escaped = matched.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
  return content
    .split(new RegExp(`(${escaped})`, "giu"))
    // The capturing group puts every match at an odd index.
    .map((text, index) => ({ text, matched: index % 2 === 1 }))
    .filter(part => part.text !== "");
}
