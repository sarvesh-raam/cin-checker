// The words the page shows for each result. They're kept apart from the page itself
// (app.js) so they can be tested without a browser. All checking happens in checker.js.
// Rule numbers refer to docs/test-cases.md, section "Rules".

// Text from the user is cut to this many characters in the results, so one very
// long line doesn't fill the screen (rule 18).
export const SHOWN_LENGTH = 60;

export function shorten(text, max = SHOWN_LENGTH) {
  const chars = [...text]; // by character, so an emoji isn't cut in half
  return chars.length > max ? chars.slice(0, max).join('') + '\u2026' : text;
}

// What was cleaned or ignored (rule 5), and repeats (rule 6). Shown even when the row is closed.
export function notesOf(r) {
  const notes = [];
  if (r.ignored.length) notes.push(`Ignored: ${r.ignored.map((text) => `\u201C${shorten(text)}\u201D`).join(', ')}`);
  if (r.cleaned.length) notes.push(`Cleaned: ${r.cleaned.join(', ')}`);
  return [...notes, ...r.notes].join(' \u00B7 ');
}
