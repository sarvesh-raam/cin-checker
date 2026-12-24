// Tests for src/results.js: the words the page shows for each result.
// Case numbers are from docs/test-cases.md, section 10.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkLine, checkList } from '../src/checker.js';
import { shorten, notesOf, SHOWN_LENGTH, openRowsAtStart, reasonOf, OPEN_LIMIT } from '../src/results.js';

// A pasted list of n copies of one line.
const repeated = (line, n) => Array(n).fill(line).join('\n');

test('#67 a very long line is cut to 60 characters, then "…"', () => {
  assert.equal(SHOWN_LENGTH, 60);
  assert.equal(shorten('x'.repeat(100)), 'x'.repeat(60) + '\u2026');
  assert.equal(shorten('x'.repeat(60)), 'x'.repeat(60), 'exactly 60 is not cut');
  assert.equal(shorten('L17110MH1973PLC019786'), 'L17110MH1973PLC019786');
});

test('#67 cutting never splits an emoji in half', () => {
  const cut = shorten('\u{1F600}'.repeat(61));
  assert.equal(cut, '\u{1F600}'.repeat(60) + '\u2026');
});

test('#68 long ignored text is cut in the notes', () => {
  const address = 'Regd. Office: 3rd Floor, Maker Chambers IV, 222 Nariman Point, Mumbai 400021';
  assert.ok(address.length > 60);
  const r = checkLine(`CIN: L17110MH1973PLC019786 ${address}`);
  assert.equal(r.result, 'valid');
  assert.equal(notesOf(r), `Ignored: \u201CCIN:\u201D, \u201C${address.slice(0, 60)}\u2026\u201D`);
});

test('#69 rows that need fixing start open up to 20, closed from 21; valid rows don\'t count', () => {
  assert.equal(OPEN_LIMIT, 20);
  const valid = repeated('L17110MH1973PLC019786', 500);
  const invalid = (n) => repeated('U72900CG2015PTC123456', n);
  assert.equal(openRowsAtStart(checkList(invalid(20))), true);
  assert.equal(openRowsAtStart(checkList(invalid(21))), false);
  assert.equal(openRowsAtStart(checkList(`${valid}\n${invalid(20)}`)), true);
  assert.equal(openRowsAtStart(checkList(repeated('L72900KA2015PTC123456', 21))), false, 'warnings count too');
});

test('#70 one problem: the reason is the same words as in the open row', () => {
  assert.equal(reasonOf(checkLine('U72900CG2015PTC123456')),
    'State (positions 7\u20138): found \u201CCG\u201D, expected an MCA state or ROC code, such as MH or DL. ' +
    'CG is the ISO code for Chhattisgarh; MCA uses CT.');
});

test('#71 two problems: the count, then the first one', () => {
  assert.equal(reasonOf(checkLine('L1711OMH1973PLCO19786')),
    '2 problems. Industry code (position 6): found \u201CO\u201D, expected a digit.');
});

test('#72 no problems: the message, or the warning', () => {
  assert.equal(reasonOf(checkLine('27ABCCD1234E1Z5')),
    'This looks like a GSTIN (GST registration number), not a CIN or LLPIN.');
  assert.match(reasonOf(checkLine('L72900KA2015PTC123456')), /^Listed \(L\) but a private company \(PTC\)/);
  assert.match(reasonOf(checkLine('L72900KA2015PTC000000')), /^2 warnings\. Listed \(L\)/);
});
