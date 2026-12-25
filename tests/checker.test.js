// One test per case in docs/test-cases.md. The case number is in each test name.
// The expected answers come from that file. If a test fails, the fix goes in
// src/checker.js, never in the expected answer.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkLine, checkList, STATE_CODES, COMPANY_TYPES } from '../src/checker.js';

// {Y} in the doc: the current year in India time when the test runs.
// Worked out here with Intl, independently of the checker's own date code.
const Y = Number(new Intl.DateTimeFormat('en', { timeZone: 'Asia/Kolkata', year: 'numeric' }).format(new Date()));

// Only the parts of a problem that the doc specifies.
const problemsOf = (r) => r.problems.map((p) => ({ position: p.position, found: p.found, hints: p.hints }));

const RELIANCE = {
  listing: 'Listed',
  state: 'Maharashtra',
  year: 1973,
  companyType: 'Public limited company',
  industryCode: '17110',
  registrationNumber: '019786',
};

// Checks for a plain valid result with no warnings.
function assertValid(r, kind, value) {
  assert.equal(r.result, 'valid');
  assert.equal(r.kind, kind);
  assert.equal(r.value, value);
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.warnings, []);
}

test('data tables match the docs: 47 state/ROC codes, 12 company types', () => {
  assert.equal(Object.keys(STATE_CODES).length, 47);
  assert.equal(Object.keys(COMPANY_TYPES).length, 12);
});

// ---------------------------------------------------------------------------
// 1. Valid CINs and LLPINs
// ---------------------------------------------------------------------------

test('#1 Reliance, the example CIN', () => {
  const r = checkLine('L17110MH1973PLC019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.details, RELIANCE);
});

test('#2 ROC code PN and type FTC', () => {
  const r = checkLine('U72900PN2012FTC145395');
  assertValid(r, 'CIN', 'U72900PN2012FTC145395');
  assert.deepEqual(r.details, {
    listing: 'Unlisted',
    state: 'Maharashtra (ROC Pune)',
    year: 2012,
    companyType: 'Private company, subsidiary of a foreign company',
    industryCode: '72900',
    registrationNumber: '145395',
  });
});

test('#3 year 1863 and industry 99999, no warning', () => {
  const r = checkLine('L99999MH1863PLC000002');
  assertValid(r, 'CIN', 'L99999MH1863PLC000002');
  assert.equal(r.details.year, 1863);
  assert.equal(r.details.industryCode, '99999');
  assert.equal(r.details.registrationNumber, '000002');
});

test('#4 2026 ROC code DC', () => {
  const r = checkLine('U73100DC2026PTC471938');
  assertValid(r, 'CIN', 'U73100DC2026PTC471938');
  assert.deepEqual(r.details, {
    listing: 'Unlisted',
    state: 'Delhi (ROC Delhi-II)',
    year: 2026,
    companyType: 'Private limited company',
    industryCode: '73100',
    registrationNumber: '471938',
  });
});

test('#5 ME is Nagpur', () => {
  const r = checkLine('U62099ME2026PTC474086');
  assertValid(r, 'CIN', 'U62099ME2026PTC474086');
  assert.equal(r.details.state, 'Maharashtra (ROC Nagpur)');
  assert.equal(r.details.companyType, 'Private limited company');
});

test('#6 Telangana TS', () => {
  const r = checkLine('U68100TS2025PTC205867');
  assertValid(r, 'CIN', 'U68100TS2025PTC205867');
  assert.equal(r.details.state, 'Telangana');
  assert.equal(r.details.year, 2025);
});

test('#7 Telangana TG, shown the same as TS', () => {
  const r = checkLine('U40300TG2014PTC094049');
  assertValid(r, 'CIN', 'U40300TG2014PTC094049');
  assert.equal(r.details.state, 'Telangana');
  assert.equal(r.details.year, 2014);
});

test('#8 out-of-date CIN still has a valid format', () => {
  const r = checkLine('L26942OR1985PLC001557');
  assertValid(r, 'CIN', 'L26942OR1985PLC001557');
  assert.equal(r.details.listing, 'Listed');
  assert.equal(r.details.state, 'Odisha');
  assert.equal(r.details.year, 1985);
  assert.equal(r.details.companyType, 'Public limited company');
});

test('#9 newer state code with an older year, no warning', () => {
  const r = checkLine('U51909UT2010PTC017857');
  assertValid(r, 'CIN', 'U51909UT2010PTC017857');
  assert.equal(r.details.state, 'Uttarakhand');
  assert.equal(r.details.year, 2010);
});

test('#10 listed government company, no warning', () => {
  const r = checkLine('L19201MH1959GOI011388');
  assertValid(r, 'CIN', 'L19201MH1959GOI011388');
  assert.equal(r.details.listing, 'Listed');
  assert.equal(r.details.companyType, 'Central Government company');
});

test('#11 ROC code TZ and type NPL', () => {
  const r = checkLine('U91990TZ2016NPL028000');
  assertValid(r, 'CIN', 'U91990TZ2016NPL028000');
  assert.equal(r.details.state, 'Tamil Nadu (ROC Coimbatore)');
  assert.equal(r.details.companyType, 'Section 8 not-for-profit company');
});

test('#12 FLC: both meanings, no warning', () => {
  const r = checkLine('U65910MH1995FLC012345');
  assertValid(r, 'CIN', 'U65910MH1995FLC012345');
  assert.equal(r.details.companyType,
    'Sources differ: public company that is a subsidiary of a foreign company, or public financial lease company');
});

test('#13 listed GAT: note only, no warning', () => {
  const r = checkLine('L91110DL2000GAT123456');
  assertValid(r, 'CIN', 'L91110DL2000GAT123456');
  assert.equal(r.details.listing, 'Listed');
  assert.equal(r.details.state, 'Delhi');
  assert.equal(r.details.companyType,
    'Sources differ: private company limited by guarantee, or private "general association"');
});

test('#14 LLPIN, the example', () => {
  const r = checkLine('AAA-1234');
  assertValid(r, 'LLPIN', 'AAA-1234');
  assert.deepEqual(r.details, {
    type: 'LLP',
    note: 'An LLPIN doesn\'t show the state, year, industry or type.',
  });
});

// ---------------------------------------------------------------------------
// 2. Year limits and today's date
// ---------------------------------------------------------------------------

test('#15 1850 is the earliest allowed year', () => {
  const r = checkLine('U01100MH1850PLC000001');
  assertValid(r, 'CIN', 'U01100MH1850PLC000001');
  assert.equal(r.details.year, 1850);
});

test('#16 1849 is too early', () => {
  const r = checkLine('L17110MH1849PLC019786');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '9–12', found: '1849', hints: [] }]);
  assert.match(r.problems[0].note, /1850/);
});

test(`#17 the current year ({Y} = ${Y}) is allowed`, () => {
  const r = checkLine(`U62099KA${Y}PTC123456`);
  assertValid(r, 'CIN', `U62099KA${Y}PTC123456`);
  assert.equal(r.details.state, 'Karnataka');
  assert.equal(r.details.year, Y);
});

test(`#18 next year ({Y+1} = ${Y + 1}) is in the future, built from today's date`, () => {
  const r = checkLine(`L17110MH${Y + 1}PLC019786`);
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '9–12', found: String(Y + 1), hints: [] }]);
  assert.match(r.problems[0].note, /future/);
});

test('#19 00:30 IST on 1 January, device in New York: year comes from India time', () => {
  // Pretend this device is in New York for the length of the test.
  // (Setting TZ when starting Node doesn't work on Windows; setting it here does.)
  const savedTZ = process.env.TZ;
  process.env.TZ = 'America/New_York';
  try {
    const today = new Date('2027-01-01T00:30:00+05:30');
    assert.equal(today.getFullYear(), 2026, 'the device clock should still say 2026');
    const r = checkLine('U62099KA2027PTC123456', { today });
    assertValid(r, 'CIN', 'U62099KA2027PTC123456');
    assert.equal(r.details.year, 2027);
  } finally {
    if (savedTZ === undefined) delete process.env.TZ;
    else process.env.TZ = savedTZ;
  }
});

test('#20 9999 looks like a placeholder', () => {
  const r = checkLine('U99999MH9999PLC000648');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '9–12', found: '9999', hints: [] }]);
  assert.match(r.problems[0].note, /placeholder/);
});

// ---------------------------------------------------------------------------
// 3. Accepted after cleaning or ignoring text
// ---------------------------------------------------------------------------

test('#21 spaces at the ends and lowercase', () => {
  const r = checkLine('  l17110mh1973plc019786  ');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.cleaned, ['removed spaces at the start and end', 'changed to capital letters']);
  assert.deepEqual(r.details, RELIANCE);
});

test('#22 spaces between the parts', () => {
  const r = checkLine('L17110 MH 1973 PLC 019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.cleaned, ['removed 4 spaces']);
});

test('#23 hyphens between the parts', () => {
  const r = checkLine('L17110-MH-1973-PLC-019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.cleaned, ['removed 4 hyphens']);
});

test('#24 invisible zero-width space', () => {
  const r = checkLine('L17110MH1973\u200BPLC019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.cleaned, ['removed 1 invisible character']);
});

test('#25 full-width characters', () => {
  const r = checkLine('Ｌ１７１１０ＭＨ１９７３ＰＬＣ０１９７８６');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.cleaned, ['converted full-width characters to normal ones']);
});

test('#26 LLPIN in lowercase without the hyphen', () => {
  const r = checkLine('aaa1234');
  assertValid(r, 'LLPIN', 'AAA-1234');
  assert.deepEqual(r.cleaned, ['changed to capital letters', 'added the hyphen']);
});

test('#27 LLPIN with an en dash', () => {
  const r = checkLine('AAA\u20131234');
  assertValid(r, 'LLPIN', 'AAA-1234');
  assert.deepEqual(r.cleaned, ['replaced "\u2013" with "-"']);
});

test('#28 "CIN:" label from a letterhead is ignored', () => {
  const r = checkLine('CIN: L17110MH1973PLC019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN:']);
  assert.deepEqual(r.details, RELIANCE);
});

test('#29 full letterhead line: the GSTIN is ignored text, not a second number', () => {
  const r = checkLine('CIN: L17110MH1973PLC019786 | GSTIN: 27ABCCD1234E1Z5');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN:', '| GSTIN: 27ABCCD1234E1Z5']);
});

test('#30 two spreadsheet columns (Tab), company name keeps its case', () => {
  const r = checkLine('L17110MH1973PLC019786\tReliance Industries Limited');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['Reliance Industries Limited']);
});

test('#31 "/LLP" suffix is ignored', () => {
  const r = checkLine('AAA-1234/LLP');
  assertValid(r, 'LLPIN', 'AAA-1234');
  assert.deepEqual(r.ignored, ['/LLP']);
});

test('#32 a repeated line gets "Same as line 1"', () => {
  const results = checkList('L17110MH1973PLC019786\nAAA-1234\nL17110MH1973PLC019786');
  assert.equal(results.length, 3);
  assert.deepEqual(results[0].notes, []);
  assert.equal(results[2].line, 3);
  assert.equal(results[2].result, 'valid');
  assert.deepEqual(results[2].notes, ['Same as line 1']);
});

// ---------------------------------------------------------------------------
// 4. Valid, with a warning
// ---------------------------------------------------------------------------

test('#33 listed + PTC gets a warning', () => {
  const r = checkLine('L72900KA2015PTC123456');
  assert.equal(r.result, 'warning');
  assert.deepEqual(r.problems, []);
  assert.deepEqual(r.warnings, [
    'Listed (L) but a private company (PTC). Private companies can\'t list their shares, so check this number for a typo, or whether it\'s out of date.',
  ]);
  assert.equal(r.details.listing, 'Listed');
  assert.equal(r.details.state, 'Karnataka');
  assert.equal(r.details.year, 2015);
  assert.equal(r.details.companyType, 'Private limited company');
});

test('#34 listed + ULT gets the same warning, naming ULT', () => {
  const r = checkLine('L74999MH2001ULT123456');
  assert.equal(r.result, 'warning');
  assert.equal(r.warnings.length, 1);
  assert.match(r.warnings[0], /Listed \(L\) but a private company \(ULT\)/);
  assert.equal(r.details.companyType, 'Private company with unlimited liability');
});

test('#35 registration number 000000 gets a warning', () => {
  const r = checkLine('U17110MH1973PTC000000');
  assert.equal(r.result, 'warning');
  assert.deepEqual(r.warnings, [
    'The registration number is 000000, which is very unlikely to be real. Check for a typo.',
  ]);
});

// ---------------------------------------------------------------------------
// 5. Invalid, with a suggested fix
// ---------------------------------------------------------------------------

test('#36 letter O in a digit position', () => {
  const r = checkLine('L17110MH1973PLCO19786');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '16', found: 'O', hints: ['0'] }]);
  assert.equal(r.problems[0].expected, 'a digit');
  assert.deepEqual(r.suggestions, ['L17110MH1973PLC019786']);
});

test('#37 digit 1 instead of the letter I (GO1)', () => {
  const r = checkLine('L19201MH1959GO1011388');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '15', found: '1', hints: ['I'] }]);
  assert.equal(r.problems[0].expected, 'a letter');
  assert.deepEqual(r.suggestions, ['L19201MH1959GOI011388']);
});

test('#38 CG is the ISO code; MCA uses CT', () => {
  const r = checkLine('U90009CG2012PTC000237');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '7–8', found: 'CG', hints: ['CT'] }]);
  assert.match(r.problems[0].note, /ISO code for Chhattisgarh/);
  assert.deepEqual(r.suggestions, ['U90009CT2012PTC000237']);
});

test('#39 UK is the ISO code; both UT and UR are offered', () => {
  const r = checkLine('U43122UK2019PTC010059');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '7–8', found: 'UK', hints: ['UT', 'UR'] }]);
  assert.deepEqual(r.suggestions, ['U43122UT2019PTC010059', 'U43122UR2019PTC010059']);
});

test('#40 PVT is not a type code; did you mean PTC', () => {
  const r = checkLine('U74999MH2015PVT260664');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '13–15', found: 'PVT', hints: ['PTC'] }]);
  assert.deepEqual(r.suggestions, ['U74999MH2015PTC260664']);
});

test('#41 Cyrillic М that looks like the Latin M', () => {
  const r = checkLine('L17110\u041CH1973PLC019786');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '7', found: '\u041C', hints: ['M'] }]);
  assert.match(r.problems[0].note, /Cyrillic/);
  assert.match(r.problems[0].note, /Latin M/);
  assert.deepEqual(r.suggestions, ['L17110MH1973PLC019786']);
});

test('#42 two O typos: both listed, one combined fix', () => {
  const r = checkLine('L1711OMH1973PLCO19786');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [
    { position: '6', found: 'O', hints: ['0'] },
    { position: '16', found: 'O', hints: ['0'] },
  ]);
  assert.deepEqual(r.suggestions, ['L17110MH1973PLC019786']);
});

test('#43 XX has no fix, so no suggested number', () => {
  const r = checkLine('L17110XX1973PLCO19786');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [
    { position: '7–8', found: 'XX', hints: [] },
    { position: '16', found: 'O', hints: ['0'] },
  ]);
  assert.deepEqual(r.suggestions, []);
});

test('#44 LLP in the type position', () => {
  const r = checkLine('U74999DL2015LLP123456');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '13–15', found: 'LLP', hints: [] }]);
  assert.match(r.problems[0].note, /LLPIN/);
  assert.deepEqual(r.suggestions, []);
});

// ---------------------------------------------------------------------------
// 6. Invalid
// ---------------------------------------------------------------------------

test('#45 20 characters: one length problem, no position checks', () => {
  const r = checkLine('L17110MH1973PLC01978');
  assert.equal(r.result, 'invalid');
  assert.equal(r.problems.length, 1);
  assert.equal(r.problems[0].found, '20 characters');
  assert.equal(r.problems[0].expected, '21 characters');
  assert.match(r.problems[0].note, /character missing/);
});

test('#46 22 characters in a row is not a CIN, even after a label', () => {
  const r = checkLine('CIN: L17110MH1973PLC0197866');
  assert.equal(r.result, 'invalid');
  assert.equal(r.value, null);
  assert.equal(r.problems.length, 1);
  assert.match(r.problems[0].found, /L17110MH1973PLC0197866/);
  assert.match(r.problems[0].found, /22 characters/);
  assert.match(r.problems[0].note, /extra character/);
});

test('#47 every part broken except the state: 5 problems', () => {
  const r = checkLine('Z1711AMH19X3PQR01978A');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [
    { position: '1', found: 'Z', hints: [] },
    { position: '6', found: 'A', hints: [] },
    { position: '11', found: 'X', hints: [] },
    { position: '13–15', found: 'PQR', hints: [] },
    { position: '21', found: 'A', hints: [] },
  ]);
  assert.deepEqual(r.suggestions, []);
});

test('#48 LLPIN with 5 digits', () => {
  const r = checkLine('AAA-12345');
  assert.equal(r.result, 'invalid');
  assert.equal(r.kind, 'LLPIN');
  assert.equal(r.problems.length, 1);
  assert.equal(r.problems[0].found, '5 digits');
  assert.equal(r.problems[0].expected, '4 digits');
});

// ---------------------------------------------------------------------------
// 7. Other identifiers
// ---------------------------------------------------------------------------

test('#49 GSTIN', () => {
  const r = checkLine('27ABCCD1234E1Z5');
  assert.equal(r.result, 'invalid');
  assert.equal(r.kind, 'GSTIN');
  assert.equal(r.message, 'This looks like a GSTIN (GST registration number), not a CIN or LLPIN.');
});

test('#50 PAN of a company', () => {
  const r = checkLine('ABCCD1234E');
  assert.equal(r.result, 'invalid');
  assert.equal(r.kind, 'PAN');
  assert.equal(r.message,
    'This looks like a PAN (income-tax number), not a CIN or LLPIN. Its 4th letter, C, means it belongs to a company.');
});

test('#51 FCRN', () => {
  const r = checkLine('F03773');
  assert.equal(r.result, 'invalid');
  assert.equal(r.kind, 'FCRN');
  assert.equal(r.message,
    'This looks like an FCRN, the number given to a foreign company with a place of business in India. It isn\'t a CIN or LLPIN.');
});

// ---------------------------------------------------------------------------
// 8. Whole-line problems
// ---------------------------------------------------------------------------

test('#52 two numbers on one line: put each on its own line', () => {
  const r = checkLine('L17110MH1973PLC019786, AAA-1234');
  assert.equal(r.result, 'invalid');
  assert.equal(r.message,
    'This line has two numbers (L17110MH1973PLC019786 and AAA-1234). Put each one on its own line.');
});

test('#53 blank lines are skipped and not counted', () => {
  assert.equal(checkLine('').result, 'skipped');
  assert.equal(checkLine('   ').result, 'skipped');
  const results = checkList('L17110MH1973PLC019786\n\n   \nAAA-1234');
  assert.equal(results.length, 2);
  assert.deepEqual(results.map((r) => r.line), [1, 4]);
});

// ---------------------------------------------------------------------------
// 9. Added after the first build
// ---------------------------------------------------------------------------

test('#54 "CIN –" with an en dash: ignored exactly as pasted, nothing cleaned', () => {
  const r = checkLine('CIN \u2013 L17110MH1973PLC019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN \u2013']);
  assert.deepEqual(r.cleaned, []);
  assert.deepEqual(r.details, RELIANCE);
});

test('#55 "Companies Act 2013" after the CIN is not a second number', () => {
  const r = checkLine('CIN: L17110MH1973PLC019786 Companies Act 2013');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN:', 'Companies Act 2013']);
  assert.equal(r.message, null);
});

test('#56 "Companies Act-2013" next to a CIN: mixed letters next to another number are ignored', () => {
  const r = checkLine('CIN: L17110MH1973PLC019786 Companies Act-2013');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN:', 'Companies Act-2013']);
  assert.deepEqual(r.cleaned, []);
  assert.equal(r.message, null);
});

test('#57 a real LLPIN next to a CIN is still two numbers', () => {
  const r = checkLine('CIN: L17110MH1973PLC019786 LLPIN: ACP-2287');
  assert.equal(r.result, 'invalid');
  assert.equal(r.message,
    'This line has two numbers (L17110MH1973PLC019786 and ACP-2287). Put each one on its own line.');
});

test('#58 an LLPIN in all small letters next to a CIN is still two numbers', () => {
  const r = checkLine('cin: l17110mh1973plc019786, llpin: acp-2287');
  assert.equal(r.result, 'invalid');
  assert.equal(r.message,
    'This line has two numbers (l17110mh1973plc019786 and acp-2287). Put each one on its own line.');
});

test('#59 "COMPANIES ACT-2013" after a CIN is the Companies Act, not a second number', () => {
  const r = checkLine('CIN: L17110MH1973PLC019786 COMPANIES ACT-2013');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN:', 'COMPANIES ACT-2013']);
  assert.deepEqual(r.cleaned, []);
  assert.equal(r.message, null);
  assert.deepEqual(r.details, RELIANCE);
  // Small letters, a dash, no hyphen, and the older 1956 Act work the same way.
  for (const act of ['companies act-2013', 'COMPANIES ACT\u20132013', 'COMPANIES ACT2013', 'Companies  ACT-1956']) {
    const s = checkLine(`CIN: L17110MH1973PLC019786 ${act}`);
    assertValid(s, 'CIN', 'L17110MH1973PLC019786');
    assert.deepEqual(s.ignored, ['CIN:', act]);
  }
});

test('#60 "CIN:" label before a CIN with hyphens between its parts', () => {
  const r = checkLine('CIN: L17110-MH-1973-PLC-019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN:']);
  assert.deepEqual(r.cleaned, ['removed 4 hyphens']);
  assert.deepEqual(r.details, RELIANCE);
});

test('#61 "CIN:" label before a CIN with spaces between its parts', () => {
  const r = checkLine('CIN: L17110 MH 1973 PLC 019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN:']);
  assert.deepEqual(r.cleaned, ['removed 4 spaces']);
  assert.deepEqual(r.details, RELIANCE);
});

test('#62 two real CINs split by spaces are still two numbers', () => {
  const r = checkLine('L17110 MH 1973 PLC 019786 U72900 PN 2012 FTC 145395');
  assert.equal(r.result, 'invalid');
  assert.equal(r.message,
    'This line has two numbers (L17110 MH 1973 PLC 019786 and U72900 PN 2012 FTC 145395). Put each one on its own line.');
});

test('#63 a CIN with hyphens and an LLPIN on one line are still two numbers', () => {
  const r = checkLine('L17110-MH-1973-PLC-019786, AAA-1234');
  assert.equal(r.result, 'invalid');
  assert.equal(r.message,
    'This line has two numbers (L17110-MH-1973-PLC-019786 and AAA-1234). Put each one on its own line.');
});

test('#64 no CIN is cut out of a 22-character one with hyphens between its parts', () => {
  const r = checkLine('CIN: L17110-MH-1973-PLC-0197866');
  assert.equal(r.result, 'invalid');
  assert.equal(r.value, null);
  assert.equal(r.kind, null);
});

test('#65 "LLPIN: Aaa-1234": mixed letters count as an LLPIN when there is no other number', () => {
  const r = checkLine('LLPIN: Aaa-1234');
  assertValid(r, 'LLPIN', 'AAA-1234');
  assert.deepEqual(r.ignored, ['LLPIN:']);
  assert.deepEqual(r.cleaned, ['changed to capital letters']);
});

test('#66 five numbers on one line: the message names three, then "and 2 more"', () => {
  const r = checkLine('L17110MH1973PLC019786, AAA-1234, AAB-1234, AAC-1234, AAD-1234');
  assert.equal(r.result, 'invalid');
  assert.equal(r.message,
    'This line has 5 numbers (L17110MH1973PLC019786, AAA-1234, AAB-1234 and 2 more). Put each one on its own line.');
});

test('#76 LA is not an MCA code; LH is suggested for Ladakh', () => {
  const r = checkLine('U15490LA2022PTC011306');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '7–8', found: 'LA', hints: ['LH'] }]);
  assert.match(r.problems[0].note, /For Ladakh, MCA uses LH/);
  assert.deepEqual(r.suggestions, ['U15490LH2022PTC011306']);
});

test('#77 LTD is not a type code: a note naming PLC and PTC, no suggestion', () => {
  const r = checkLine('L17110MH1973LTD019786');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '13–15', found: 'LTD', hints: [] }]);
  assert.match(r.problems[0].note, /PLC \(public\) or PTC \(private\)/);
  assert.deepEqual(r.suggestions, []);
});

test('#78 letter L in a digit position: did you mean "1"', () => {
  const r = checkLine('L17110MH1973PLC0L9786');
  assert.equal(r.result, 'invalid');
  assert.deepEqual(problemsOf(r), [{ position: '17', found: 'L', hints: ['1'] }]);
  assert.deepEqual(r.suggestions, ['L17110MH1973PLC019786']);

  const small = checkLine('Ll7110MH1973PLC019786'); // a small l, typed for the 1 in position 2
  assert.deepEqual(problemsOf(small), [{ position: '2', found: 'L', hints: ['1'] }]);
  assert.deepEqual(small.suggestions, ['L17110MH1973PLC019786']);
});

test('#81 "LLPIN: AAA 1234": a space instead of the hyphen, right after the word LLPIN', () => {
  const r = checkLine('LLPIN: AAA 1234');
  assertValid(r, 'LLPIN', 'AAA-1234');
  assert.deepEqual(r.ignored, ['LLPIN:']);
  assert.deepEqual(r.cleaned, ['removed 1 space', 'added the hyphen']);

  const later = checkLine('Registered under the Companies Act 2013, LLPIN: AAA 1234');
  assertValid(later, 'LLPIN', 'AAA-1234');
  assert.deepEqual(later.ignored, ['Registered under the Companies Act 2013, LLPIN:']);
});

test('#82 "COMPANIES ACT 2013" is not an LLPIN: a space only counts right after the word LLPIN', () => {
  for (const line of ['COMPANIES ACT 2013', 'Registered under the Companies Act 2013', 'Firm ABC 1234']) {
    const r = checkLine(line);
    assert.equal(r.result, 'invalid', line);
    assert.equal(r.kind, null, line);
    assert.match(r.message, /^This doesn't look like a CIN/, line);
  }
});

test('#83 a CIN after a label, with two spaces between its parts', () => {
  const r = checkLine('CIN: L17110  MH  1973  PLC  019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN:']);
  assert.deepEqual(r.cleaned, ['removed 8 spaces']);
  assert.deepEqual(r.details, RELIANCE);
});

test('#84 a CIN after a label, with " - " between its parts', () => {
  const r = checkLine('CIN: L17110 - MH - 1973 - PLC - 019786');
  assertValid(r, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(r.ignored, ['CIN:']);
  assert.deepEqual(r.cleaned, ['removed 8 spaces', 'removed 4 hyphens']);
});

test('#85 two real numbers written with spaces are still two numbers', () => {
  const r = checkLine('CIN: L17110 - MH - 1973 - PLC - 019786, LLPIN: ACP 2287');
  assert.equal(r.result, 'invalid');
  assert.equal(r.message,
    'This line has two numbers (L17110 - MH - 1973 - PLC - 019786 and ACP 2287). Put each one on its own line.');
});

test('#94 ACT-2013 without "Companies" right before it is still an LLPIN', () => {
  assertValid(checkLine('ACT-2013'), 'LLPIN', 'ACT-2013');
  const labelled = checkLine('LLPIN: ACT-2013');
  assertValid(labelled, 'LLPIN', 'ACT-2013');
  assert.deepEqual(labelled.ignored, ['LLPIN:']);
  const nextToCin = checkLine('CIN: L17110MH1973PLC019786 ACT-2013');
  assert.equal(nextToCin.result, 'invalid');
  assert.equal(nextToCin.message,
    'This line has two numbers (L17110MH1973PLC019786 and ACT-2013). Put each one on its own line.');
  // Mixed letters next to another number are still ignored (rule 4.3), with or without "Companies".
  const mixed = checkLine('CIN: L17110MH1973PLC019786 Act-2013');
  assertValid(mixed, 'CIN', 'L17110MH1973PLC019786');
  assert.deepEqual(mixed.ignored, ['CIN:', 'Act-2013']);
});

test('#95 two real numbers are still two numbers, with or without "Companies Act-2013"', () => {
  const r = checkLine('CIN: L17110MH1973PLC019786 COMPANIES ACT-2013, LLPIN: ACP-2287');
  assert.equal(r.result, 'invalid');
  assert.equal(r.message,
    'This line has two numbers (L17110MH1973PLC019786 and ACP-2287). Put each one on its own line.');
  // Only ACT is the Act: another LLPIN after the word "Companies" still counts.
  const s = checkLine('CIN: L17110MH1973PLC019786 COMPANIES ACP-2287');
  assert.equal(s.result, 'invalid');
  assert.equal(s.message,
    'This line has two numbers (L17110MH1973PLC019786 and ACP-2287). Put each one on its own line.');
});

test('#96 "COMPANIES ACT-2013" on its own line has no number in it', () => {
  for (const line of ['COMPANIES ACT-2013', 'Companies Act-2013']) {
    const r = checkLine(line);
    assert.equal(r.result, 'invalid', line);
    assert.equal(r.kind, null, line);
    assert.match(r.message, /^This doesn't look like a CIN/, line);
  }
});
