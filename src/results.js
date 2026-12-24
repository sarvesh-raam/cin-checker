// The words the page shows for each result. They're kept apart from the page itself
// (app.js) so they can be tested without a browser. All checking happens in checker.js.
// Rule numbers refer to docs/test-cases.md, section "Rules".

import { STATE_CODES, COMPANY_TYPES } from './checker.js';

// The boxes a number is split into. start/end are positions in the cleaned
// number (0-based, end not included). meaning() gives the label under the box.
export const CIN_PARTS = [
  { name: 'Listing', start: 0, end: 1, meaning: (code) => (code === 'L' ? 'Listed' : 'Unlisted') },
  { name: 'Industry code', start: 1, end: 6 },
  { name: 'State', start: 6, end: 8, meaning: (code) => STATE_CODES[code] },
  { name: 'Year', start: 8, end: 12 },
  { name: 'Type', start: 12, end: 15, meaning: (code) => typeName(code, 'Sources differ, see below') },
  { name: 'Reg. no.', start: 15, end: 21 },
];
export const LLPIN_PARTS = [ // position 4 is the hyphen
  { name: 'Letters', start: 0, end: 3 },
  { name: 'Digits', start: 4, end: 8 },
];

// A company type's name; for the three disputed codes, a short stand-in.
export function typeName(code, ifDisputed) {
  const name = COMPANY_TYPES[code];
  return name.startsWith('Sources differ') ? ifDisputed : name;
}

// One problem in words: which part, what was found, what was expected (rule 14).
export function problemText(r, p) {
  const parts = r.kind === 'CIN' ? CIN_PARTS : LLPIN_PARTS;
  const part = p.start === null ? null : parts.find((x) => p.start >= x.start && p.end <= x.end);
  const text = part
    ? `${part.name} (position${p.position.includes('\u2013') ? 's' : ''} ${p.position}): found \u201C${p.found}\u201D, expected ${p.expected}.`
    : `Found ${p.found}, expected ${p.expected}.`;
  return p.note ? `${text} ${p.note}` : text;
}

// Rows that need fixing start open, so their problems show at once. With more
// than 20 of them, they start closed instead, each with its reason in one line (rule 19).
export const OPEN_LIMIT = 20;

export function openRowsAtStart(results) {
  return results.filter((r) => r.result !== 'valid').length <= OPEN_LIMIT;
}

// Why a row needs fixing, for the one line under its number when it starts closed.
export function reasonOf(r) {
  if (r.message) return r.message;
  if (r.problems.length > 1) return `${r.problems.length} problems. ${problemText(r, r.problems[0])}`;
  if (r.problems.length === 1) return problemText(r, r.problems[0]);
  if (r.warnings.length > 1) return `${r.warnings.length} warnings. ${r.warnings[0]}`;
  return r.warnings[0] || '';
}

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
