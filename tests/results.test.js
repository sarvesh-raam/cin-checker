// Tests for src/results.js: the words the page shows for each result.
// Case numbers are from docs/test-cases.md, section 10.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkLine } from '../src/checker.js';
import { shorten, notesOf, SHOWN_LENGTH } from '../src/results.js';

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
