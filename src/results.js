// The words the page shows for each result. They're kept apart from the page itself
// (app.js) so they can be tested without a browser. All checking happens in checker.js.
// Rule numbers refer to docs/test-cases.md, section "Rules".

import { STATE_CODES, COMPANY_TYPES } from './checker.js';

// "Try an example": FileSure's own CIN first, then one of each kind of result.
// 8 lines, so it fits the box without scrolling.
export const EXAMPLE = [
  'U62013MH2023PTC411571',
  'U72900CG2015PTC123456',
  'AAA-1234',
  'CIN \u2013 U62099ME2026PTC474086',
  'L72900KA2015PTC123456',
  'u72900ka2o15ptc123456',
  '27ABCDE1234F1Z5',
  'L17110MH1973PLC01978',
].join('\n');

// The three results (rule 1), as shown on the page and in the CSV.
export const RESULT_NAMES = {
  valid: 'Valid format',
  warning: 'Valid format + warning',
  invalid: 'Invalid',
};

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

// Whether a valid number is a company's (a CIN) or an LLP's (an LLPIN), as FileSure's brief
// asks (rule 2). Empty when it's invalid: then we can't be sure what it was meant to be.
export function companyOrLlp(r) {
  if (r.result === 'invalid') return '';
  return r.kind === 'CIN' ? 'Company' : 'LLP';
}

// The short line under a valid number, e.g.
// "Company · Listed · Maharashtra · 1973 · Public limited company", or "LLP".
export function summaryOf(r) {
  if (r.result === 'invalid') return '';
  if (r.kind === 'LLPIN') return companyOrLlp(r);
  const d = r.details;
  const type = r.value.slice(12, 15);
  return [companyOrLlp(r), d.listing, d.state, d.year, typeName(type, `${type} (sources differ)`)].join(' \u00B7 ');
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

// The list draws this many rows, then "Show more" draws the next ones (rule 22).
// The counts, the filters and the CSV always cover the whole list.
export const ROWS_AT_A_TIME = 500;

// The results a filter shows: 'all', or one result ('valid', 'warning', 'invalid').
export function resultsFor(results, filter) {
  return filter === 'all' ? results : results.filter((r) => r.result === filter);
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

// The CSV download (rule 20): one row per checked line, for Excel. Industry code and
// registration number aren't columns of their own, because Excel drops leading zeros.
const CSV_COLUMNS = ['Line', 'As pasted', 'Number', 'Result', 'Company or LLP', 'Listing', 'State', 'Year',
  'Company type', 'Problems or warnings', 'Suggested fix', 'Notes'];

export function toCsv(results) {
  const rows = results.map((r) => [
    r.line,
    r.input,
    r.value || '',
    RESULT_NAMES[r.result],
    companyOrLlp(r),
    r.details?.listing || '',
    r.details?.state || '',
    r.details?.year || '',
    r.kind === 'LLPIN' && r.details ? 'LLP' : r.details?.companyType || '',
    [r.message, ...r.problems.map((p) => problemText(r, p)), ...r.warnings].filter(Boolean).join(' '),
    r.suggestions.join(' or '),
    notesOf(r),
  ]);
  // The BOM tells Excel the file is UTF-8, so "–" and "·" show correctly.
  return '\uFEFF' + [CSV_COLUMNS, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

// One cell, in double quotes. Text that starts like a formula (= + - @, or a space
// or tab) gets a ' in front, so a spreadsheet shows it as text and never runs it.
export function csvCell(value) {
  let text = String(value);
  if (/^[\s=+\-@\uFF1D\uFF0B\uFF0D\uFF20]/.test(text)) text = "'" + text;
  return `"${text.replace(/"/g, '""')}"`;
}
