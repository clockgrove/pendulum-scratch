// A note's title may not contain the word m121108213.
export const code = "M121108213";

/** "title contains m121108213" when a whitespace-separated word of the title is m121108213 in any case; else null. */
export function check(note) {
  if (typeof note?.title !== "string") return null;
  return note.title.split(/\s+/).some((word) => word.toLowerCase() === "m121108213") ? "title contains m121108213" : null;
}
