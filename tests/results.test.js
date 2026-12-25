// Tests for src/results.js: the words the page shows for each result.
// Case numbers are from docs/test-cases.md, section 10.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkLine, checkList } from '../src/checker.js';
import {
  shorten, notesOf, SHOWN_LENGTH, openRowsAtStart, reasonOf, OPEN_LIMIT, toCsv, csvCell, EXAMPLE,
  ROWS_AT_A_TIME, resultsFor, summaryOf,
} from '../src/results.js';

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

// The CSV's rows, without the byte-order mark and the final line end.
const csvLines = (text) => toCsv(checkList(text)).slice(1).trimEnd().split('\r\n');

test('#73 CSV: a header row, then one row per checked line', () => {
  assert.deepEqual(csvLines('CIN: L17110MH1973PLC019786'), [
    '"Line","As pasted","Number","Result","Company or LLP","Listing","State","Year","Company type","Problems or warnings","Suggested fix","Notes"',
    '"1","CIN: L17110MH1973PLC019786","L17110MH1973PLC019786","Valid format","Company","Listed","Maharashtra","1973","Public limited company","","","Ignored: \u201CCIN:\u201D"',
  ]);
  const [, invalid] = csvLines('U72900CG2015PTC123456');
  assert.match(invalid, /"Invalid","","","","","","State \(positions 7\u20138\): found \u201CCG\u201D/);
  assert.match(invalid, /"U72900CT2015PTC123456",""$/);
});

test('#74 CSV: pasted text can\'t run as a formula', () => {
  const pasted = ['=HYPERLINK("http://example.com","Click")', '+1+1', '-1+1', '@SUM(A1)', '\t=1+1', ' =1+1', '\uFF1D1+1'];
  for (const text of pasted) {
    const cell = csvCell(text);
    assert.ok(cell.startsWith('"\''), `${JSON.stringify(text)} -> ${cell}`);
  }
  assert.equal(csvCell('=HYPERLINK("http://example.com","Click")'),
    '"\'=HYPERLINK(""http://example.com"",""Click"")"');
  assert.equal(csvCell('L17110MH1973PLC019786'), '"L17110MH1973PLC019786"', 'ordinary text is left alone');
  // Through the whole CSV too: the "As pasted" cell of a formula line starts with '.
  assert.match(csvLines('=1+1')[1], /^"1","'=1\+1",/);
});

test('#75 CSV: byte-order mark, CR LF line ends, commas stay inside their cell', () => {
  const csv = toCsv(checkList('L17110MH1973PLC019786, AAA-1234\nAAA-1234'));
  assert.ok(csv.startsWith('\uFEFF"Line"'));
  assert.ok(csv.endsWith('\r\n'));
  assert.equal(csv.split('\r\n').length, 4, 'header, 2 rows, then the final line end');
  assert.match(csv, /"L17110MH1973PLC019786, AAA-1234"/);
});

test('#79 #88 "Try an example": 8 lines, FileSure\'s own CIN first, and every kind of result', () => {
  const results = checkList(EXAMPLE);
  assert.equal(results.length, 8); // the box shows 8 lines
  assert.equal(results[0].input, 'U62013MH2023PTC411571');
  assert.equal(results[0].result, 'valid');
  assert.deepEqual(results[0].details, {
    listing: 'Unlisted',
    state: 'Maharashtra',
    year: 2023,
    companyType: 'Private limited company',
    industryCode: '62013',
    registrationNumber: '411571',
  });
  const kinds = new Set(results.map((r) => r.result));
  assert.deepEqual([...kinds].sort(), ['invalid', 'valid', 'warning']);
});

test('#90 every valid result says Company or LLP, on the page and in the CSV', () => {
  const list = [
    'L17110MH1973PLC019786', // valid CIN
    'AAA-1234', // valid LLPIN
    'L72900KA2015PTC123456', // CIN, valid with a warning
    'U65910MH1995FLC012345', // CIN with a disputed type code
    'U72900CG2015PTC123456', // invalid CIN
    'AAA-12345', // invalid LLPIN
    '27ABCCD1234E1Z5', // a GSTIN
  ].join('\n');
  const results = checkList(list);

  assert.deepEqual(results.map(summaryOf), [
    'Company \u00B7 Listed \u00B7 Maharashtra \u00B7 1973 \u00B7 Public limited company',
    'LLP',
    'Company \u00B7 Listed \u00B7 Karnataka \u00B7 2015 \u00B7 Private limited company',
    'Company \u00B7 Unlisted \u00B7 Maharashtra \u00B7 1995 \u00B7 FLC (sources differ)',
    '', '', '', // an invalid number says neither
  ]);

  const [header, ...rows] = csvLines(list).map((row) => row.slice(1, -1).split('","'));
  const column = header.indexOf('Company or LLP');
  assert.equal(column, 4, 'right after Result');
  assert.deepEqual(rows.map((row) => row[column]), ['Company', 'LLP', 'Company', 'Company', '', '', '']);
});

test('#87 a big list: 500 rows at a time; counts, filters and the CSV cover the whole list', () => {
  assert.equal(ROWS_AT_A_TIME, 500);
  // 1,200 lines: every third one invalid (CG), the rest valid.
  const lines = Array.from({ length: 1200 }, (_, i) =>
    `U62013${i % 3 === 0 ? 'CG' : 'MH'}2023PTC${String(i).padStart(6, '0')}`);
  const results = checkList(lines.join('\n'));

  assert.equal(resultsFor(results, 'all').length, 1200);
  const invalid = resultsFor(results, 'invalid');
  assert.equal(invalid.length, 400);
  assert.ok(invalid.every((r) => r.result === 'invalid'));
  assert.equal(invalid.at(-1).line, 1198); // the filter reaches past the first 500 lines
  assert.equal(resultsFor(results, 'valid').length, 800);
  assert.equal(resultsFor(results, 'warning').length, 0);

  const csvRows = toCsv(results).trimEnd().split('\r\n');
  assert.equal(csvRows.length, 1 + 1200); // a header, then every line
});
