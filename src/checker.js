// CIN / LLPIN checker: the checking logic only, no UI.
//
// Rule numbers in the comments refer to docs/test-cases.md, section "Rules".
//
// checkLine(line) returns one result object:
//   result       'valid' | 'warning' | 'invalid' | 'skipped'   (rules 1 and 6)
//   kind         'CIN' | 'LLPIN' | 'GSTIN' | 'PAN' | 'FCRN' | null
//   value        the cleaned number that was checked, e.g. 'L17110MH1973PLC019786'
//   cleaned      what we cleaned, e.g. ['changed to capital letters']   (rule 5)
//   ignored      text around the number that we ignored, e.g. ['CIN:']  (rule 4)
//   problems     why it is invalid: { position, start, end, found, expected, hints, note }  (rule 14)
//   suggestions  corrected numbers that pass every check  (rule 16)
//   warnings     really odd things in a valid number  (rule 3)
//   details      what the number tells us (rules 8-13, 15)
//   message      one-line explanation when the line isn't a CIN or LLPIN at all
//   notes        e.g. 'Same as line 1'  (rule 6)
//
// checkList(text) checks every line of a pasted list.

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

// Rule 10: state and ROC codes (CIN positions 7-8), as shown to the user.
// Old and alternate codes are all valid. Sources: docs/cin-format.md section 2.
export const STATE_CODES = {
  AN: 'Andaman and Nicobar Islands',
  AP: 'Andhra Pradesh',
  AR: 'Arunachal Pradesh',
  AS: 'Assam',
  BR: 'Bihar',
  CH: 'Chandigarh',
  CT: 'Chhattisgarh',
  DD: 'Daman and Diu',
  DN: 'Dadra and Nagar Haveli',
  DL: 'Delhi',
  DC: 'Delhi (ROC Delhi-II)',
  GA: 'Goa',
  GJ: 'Gujarat',
  HR: 'Haryana',
  HP: 'Himachal Pradesh',
  JK: 'Jammu and Kashmir',
  JH: 'Jharkhand',
  KA: 'Karnataka',
  KL: 'Kerala',
  LH: 'Ladakh',
  LD: 'Lakshadweep',
  MP: 'Madhya Pradesh',
  MH: 'Maharashtra',
  PN: 'Maharashtra (ROC Pune)',
  MR: 'Maharashtra (ROC Mumbai-II)',
  ME: 'Maharashtra (ROC Nagpur)',
  MN: 'Manipur',
  ML: 'Meghalaya',
  MZ: 'Mizoram',
  NL: 'Nagaland',
  OR: 'Odisha', // older code
  OD: 'Odisha', // newer code
  PY: 'Puducherry',
  PB: 'Punjab',
  RJ: 'Rajasthan',
  SK: 'Sikkim',
  TN: 'Tamil Nadu',
  TZ: 'Tamil Nadu (ROC Coimbatore)',
  TG: 'Telangana',
  TS: 'Telangana',
  TR: 'Tripura',
  UP: 'Uttar Pradesh',
  UW: 'Uttar Pradesh (ROC Uttar Pradesh-II)',
  UR: 'Uttarakhand', // older code
  UT: 'Uttarakhand', // newer code
  WB: 'West Bengal',
  WR: 'West Bengal (ROC Kolkata-II)',
};

// Rule 12: company type codes (CIN positions 13-15), as shown to the user.
export const COMPANY_TYPES = {
  PLC: 'Public limited company',
  PTC: 'Private limited company',
  OPC: 'One Person Company',
  NPL: 'Section 8 not-for-profit company',
  GOI: 'Central Government company',
  SGC: 'State Government company',
  FTC: 'Private company, subsidiary of a foreign company',
  FLC: 'Sources differ: public company that is a subsidiary of a foreign company, or public financial lease company',
  GAP: 'Sources differ: public company limited by guarantee, or public "general association"',
  GAT: 'Sources differ: private company limited by guarantee, or private "general association"',
  ULL: 'Public company with unlimited liability',
  ULT: 'Private company with unlimited liability',
};

// Rule 3: private types that get the "listed but private" warning.
// GAT is left out on purpose: sources disagree on what it means.
export const PRIVATE_TYPES = ['PTC', 'OPC', 'FTC', 'ULT'];

// Rule 11: the first company law in India, the Joint Stock Companies Act, is from 1850.
export const FIRST_YEAR = 1850;

// Rule 16: known wrong codes, with the fixes we suggest.
const WRONG_STATE_CODES = {
  CG: { fixes: ['CT'], note: 'CG is the ISO code for Chhattisgarh; MCA uses CT.' },
  UK: { fixes: ['UT', 'UR'], note: 'UK is the ISO code for Uttarakhand. MCA uses UT (newer) or UR (older).' },
  LA: { fixes: ['LH'], note: 'LA isn\'t an MCA code. For Ladakh, MCA uses LH.' },
};
const WRONG_TYPE_CODES = {
  PVT: { fixes: ['PTC'], note: 'Did you mean PTC (private limited company)?' },
  LTD: { fixes: [], note: 'A limited company\'s code is PLC (public) or PTC (private).' },
  LLP: { fixes: [], note: 'LLPs get an LLPIN (like AAA-1234), not a CIN.' },
};

// Rule 16: letters from other alphabets that look exactly like Latin letters.
const LOOKALIKES = {
  '\u0410': 'A', '\u0412': 'B', '\u0415': 'E', '\u041A': 'K', '\u041C': 'M', '\u041D': 'H', // Cyrillic
  '\u041E': 'O', '\u0420': 'P', '\u0421': 'C', '\u0422': 'T', '\u0425': 'X',                // Cyrillic
  '\u0391': 'A', '\u0392': 'B', '\u0395': 'E', '\u0396': 'Z', '\u0397': 'H', '\u0399': 'I', // Greek
  '\u039A': 'K', '\u039C': 'M', '\u039D': 'N', '\u039F': 'O', '\u03A1': 'P', '\u03A4': 'T', // Greek
  '\u03A5': 'Y', '\u03A7': 'X',                                                             // Greek
};

// Rule 17: other identifiers people paste by mistake. Sources: docs/cin-format.md section 7.
const GSTIN_PATTERN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
const PAN_PATTERN = /^[A-Z]{5}\d{4}[A-Z]$/;
const FCRN_PATTERN = /^F\d{5}$/;
const PAN_HOLDERS = {
  C: 'a company',
  P: 'an individual',
  F: 'a firm',
  H: 'a Hindu undivided family (HUF)',
  A: 'an association of persons',
  T: 'a trust',
  B: 'a body of individuals',
  G: 'a government body',
};

// A "word" here is a run of letters and digits, from any alphabet (rule 4).
const WORD = /[\p{L}\p{Nd}]+/gu;

// Dashes that look like a hyphen: – — ‒ ‐ − and friends (rule 5).
const DASH = /[\u2010-\u2015\u2212]/;

// What we take out between the parts of a number: spaces, dots, hyphens and dashes.
const SEPARATORS = /[\s.\-\u2010-\u2015\u2212]/g;

// What may stand between the parts of a CIN inside a longer line (step 3): spaces, with
// at most one dot, hyphen or dash among them, as in "L17110 - MH" or "L17110  MH".
const GAP = String.raw`\s*(?:[.\-\u2010-\u2015\u2212]\s*)?`;

// ---------------------------------------------------------------------------
// Checking a list and a line
// ---------------------------------------------------------------------------

// Checks every line of a pasted list. Blank lines are skipped (rule 6).
export function checkList(text, options = {}) {
  const today = options.today || new Date(); // same "today" for every line
  const results = [];
  const firstLineFor = new Map(); // number -> line it first appeared on

  text.split(/\r?\n/).forEach((line, index) => {
    const result = checkLine(line, { today });
    if (result.result === 'skipped') return;

    result.line = index + 1;
    const key = result.value || line.trim();
    if (firstLineFor.has(key)) {
      result.notes.push(`Same as line ${firstLineFor.get(key)}`);
    } else {
      firstLineFor.set(key, result.line);
    }
    results.push(result);
  });
  return results;
}

// Checks one line (rule 4, steps 1-5).
export function checkLine(line, options = {}) {
  const today = options.today || new Date();
  const result = {
    input: line, result: 'invalid', kind: null, value: null,
    cleaned: [], ignored: [], problems: [], suggestions: [],
    warnings: [], details: null, message: null, notes: [],
  };

  // Step 1: normalise.
  const text = normalise(line, result.cleaned);
  if (text === '') {
    result.result = 'skipped';
    return result;
  }

  // Step 2: the whole line, ignoring spaces, dots, hyphens and dashes, is one number.
  // Only here, or in step 3, is the number changed to capitals.
  const whole = readNumber(text, result.cleaned);
  if (whole) return checkNumber(result, whole.kind, whole.value, today);

  // Step 3: exactly one CIN or LLPIN stands on its own in the line.
  // The number is cleaned as in step 2; the text around it is ignored, exactly as pasted.
  const found = findNumbersInText(text);
  if (found.length === 1) {
    const { raw, index } = found[0];
    result.ignored = [text.slice(0, index), text.slice(index + raw.length)]
      .map((part) => part.trim())
      .filter((part) => part !== '');
    const number = readNumber(raw, result.cleaned);
    return checkNumber(result, number.kind, number.value, today);
  }

  // Step 4: two or more numbers on one line. At most three are named, so a long line
  // makes a short message (rule 18).
  if (found.length > 1) {
    const list = found.map((f) => f.raw);
    const count = list.length === 2 ? 'two' : String(list.length);
    const shown = list.length > 3
      ? `${list.slice(0, 3).join(', ')} and ${list.length - 3} more`
      : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;
    result.message = `This line has ${count} numbers (${shown}). Put each one on its own line.`;
    return result;
  }

  // Step 5: no CIN or LLPIN found. Say what it looks like instead.
  return explainUnrecognised(result, text);
}

// The current year in India (IST = UTC+5:30, no daylight saving), rule 11.
// Uses the moment in time, not the device's time zone.
export function currentYearInIndia(today = new Date()) {
  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
  return new Date(today.getTime() + IST_OFFSET_MS).getUTCFullYear();
}

// ---------------------------------------------------------------------------
// Steps 1-5
// ---------------------------------------------------------------------------

// Step 1: full-width and invisible characters, spaces at the ends (rule 5).
// Capital letters and dashes are handled later, only inside the number,
// so ignored text stays exactly as the user pasted it.
function normalise(line, cleaned) {
  let text = line;

  if (/[\uFF01-\uFF5E]/.test(text)) {
    cleaned.push('converted full-width characters to normal ones');
  } else if (text.normalize('NFKC') !== text) {
    cleaned.push('converted special characters to normal ones');
  }
  text = text.normalize('NFKC');

  const invisible = text.match(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g);
  if (invisible) {
    cleaned.push(`removed ${plural(invisible.length, 'invisible character')}`);
    text = text.replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '');
  }

  const trimmed = text.trim();
  if (trimmed !== text && trimmed !== '') cleaned.push('removed spaces at the start and end');
  return trimmed;
}

// Is this text one CIN (21 characters) or one LLPIN (7 characters), once spaces,
// dots, hyphens and dashes are taken out? Used on the whole line (step 2) and on
// a number found inside a longer line (step 3). Returns null if it isn't.
function readNumber(text, cleaned) {
  const compact = text.replace(SEPARATORS, '');
  if (!/^[\p{L}\p{Nd}]+$/u.test(compact)) return null;
  if (compact.length !== 21 && compact.length !== 7) return null;

  if (compact !== compact.toUpperCase()) cleaned.push('changed to capital letters');
  const value = compact.toUpperCase();
  const spaces = (text.match(/\s/g) || []).length;
  const dots = (text.match(/\./g) || []).length;
  const hyphens = (text.match(/-/g) || []).length;
  const dashes = text.match(new RegExp(DASH, 'g')) || [];

  if (spaces) cleaned.push(`removed ${plural(spaces, 'space')}`);
  if (dots) cleaned.push(`removed ${plural(dots, 'dot')}`);

  if (compact.length === 21) {
    if (hyphens) cleaned.push(`removed ${plural(hyphens, 'hyphen')}`);
    if (dashes.length) cleaned.push(`removed ${plural(dashes.length, 'dash', 'dashes')}`);
    return { kind: 'CIN', value };
  }
  if (dashes.length) cleaned.push(`replaced "${dashes[0]}" with "-"`);
  else if (hyphens === 0) cleaned.push('added the hyphen');
  return { kind: 'LLPIN', value: value.slice(0, 3) + '-' + value.slice(3) };
}

// Step 3: CINs and LLPINs that stand on their own inside a longer line.
// A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.
function findNumbersInText(text) {
  const found = [];
  // A CIN: its six parts (1, 5, 2, 4, 3 and 6 letters/digits), with a GAP between parts,
  // as in "L17110-MH-1973-PLC-019786". Not touching other letters or digits, and with
  // at least one digit.
  const part = (n) => String.raw`[\p{L}\p{Nd}]{${n}}`;
  const cin = new RegExp(String.raw`(?<![\p{L}\p{Nd}])` +
    [1, 5, 2, 4, 3, 6].map(part).join(GAP) +
    String.raw`(?![\p{L}\p{Nd}])`, 'gu');
  for (const match of text.matchAll(cin)) {
    if (/\p{Nd}/u.test(match[0])) found.push({ kind: 'CIN', raw: match[0], index: match.index });
  }
  // An LLPIN: 3 letters, a hyphen, a dash or nothing, then 4 digits, not touching other
  // letters or digits. Spaces too, as in "LLPIN: AAA 1234", but only right after the
  // word LLPIN, so that "Companies Act 2013" isn't taken for one.
  const llpin = /(?<![\p{L}\p{Nd}])\p{L}{3}\s*(?:[-\u2010-\u2015\u2212]\s*)?\p{Nd}{4}(?![\p{L}\p{Nd}])/gu;
  for (const match of text.matchAll(llpin)) {
    const before = text.slice(0, match.index);
    const afterLabel = /LLPIN[^\p{L}\p{Nd}]*$/iu.test(before);
    if (/\s/.test(match[0]) && !afterLabel) continue;
    // Right after the word "Companies", "ACT-2013" is the Companies Act, not an LLPIN,
    // in capitals or not. The same for any year, as in "Companies Act-1956".
    const afterCompanies = /(?<![\p{L}\p{Nd}])companies\s+$/iu.test(before);
    if (afterCompanies && /^act/i.test(match[0])) continue;
    const letters = match[0].slice(0, 3);
    const mixedCase = letters !== letters.toUpperCase() && letters !== letters.toLowerCase();
    found.push({ kind: 'LLPIN', raw: match[0], index: match.index, mixedCase });
  }
  // Letters that mix capitals and small letters, like "Act-2013", are probably a word.
  // They're ignored when there's another number on the line.
  const others = found.filter((f) => !f.mixedCase);
  return (others.length > 0 ? others : found).sort((a, b) => a.index - b.index);
}

// Step 5: say what the line looks like when there's no CIN or LLPIN in it.
function explainUnrecognised(result, text) {
  const words = [...text.matchAll(WORD)].map((match) => match[0].toUpperCase());

  // Rule 17: another kind of identifier.
  for (const word of words) {
    if (GSTIN_PATTERN.test(word)) {
      result.kind = 'GSTIN';
      result.message = 'This looks like a GSTIN (GST registration number), not a CIN or LLPIN.';
      return result;
    }
    if (PAN_PATTERN.test(word)) {
      const holder = PAN_HOLDERS[word[3]];
      result.kind = 'PAN';
      result.message = 'This looks like a PAN (income-tax number), not a CIN or LLPIN.' +
        (holder ? ` Its 4th letter, ${word[3]}, means it belongs to ${holder}.` : '');
      return result;
    }
    if (FCRN_PATTERN.test(word)) {
      result.kind = 'FCRN';
      result.message = 'This looks like an FCRN, the number given to a foreign company with a place of business in India. It isn\'t a CIN or LLPIN.';
      return result;
    }
  }

  // Rule 7: an LLPIN with the wrong number of letters or digits, e.g. AAA-12345.
  const llpinLike = text.replace(SEPARATORS, '').match(/^(\p{L}{2,4})(\p{Nd}{3,5})$/u);
  if (llpinLike) {
    const [, letters, digits] = llpinLike;
    const wrong = [];
    if (letters.length !== 3) wrong.push(plural(letters.length, 'letter'));
    if (digits.length !== 4) wrong.push(plural(digits.length, 'digit'));
    result.kind = 'LLPIN';
    result.problems.push({
      position: null, start: null, end: null,
      found: wrong.join(' and '),
      expected: letters.length !== 3 && digits.length !== 4 ? '3 letters and 4 digits'
        : letters.length !== 3 ? '3 letters' : '4 digits',
      hints: [],
      note: 'This looks like an LLPIN. An LLPIN is 3 letters, a hyphen and 4 digits.',
    });
    return result;
  }

  // Rule 7: a CIN with the wrong length. No position checks, because a
  // missing or extra character shifts everything after it.
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '');
  if (longest.length >= 18 && longest.length <= 24) {
    const n = longest.length;
    const wholeLine = longest === text.replace(SEPARATORS, '').toUpperCase();
    result.kind = 'CIN';
    result.problems.push({
      position: null, start: null, end: null,
      found: wholeLine ? `${n} characters` : `"${longest}" (${n} characters)`,
      expected: '21 characters',
      hints: [],
      note: n === 20 ? 'This looks like a CIN with a character missing.'
        : n === 22 ? 'This looks like a CIN with an extra character.'
          : 'This looks like a CIN with the wrong number of characters.',
    });
    return result;
  }

  result.message = 'This doesn\'t look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).';
  return result;
}

// ---------------------------------------------------------------------------
// Checking a CIN or LLPIN
// ---------------------------------------------------------------------------

// Runs the CIN or LLPIN checks and fills in the result.
function checkNumber(result, kind, value, today) {
  result.kind = kind;
  result.value = value;
  const check = kind === 'CIN' ? checkCin(value, currentYearInIndia(today)) : checkLlpin(value);

  result.problems = check.problems;
  result.warnings = check.warnings;
  result.details = check.details;
  if (check.problems.length > 0) {
    result.suggestions = suggestFixes(value, check.problems, (candidate) =>
      kind === 'CIN' ? checkCin(candidate, currentYearInIndia(today)) : checkLlpin(candidate));
  }

  result.result = check.problems.length > 0 ? 'invalid'
    : check.warnings.length > 0 ? 'warning'
      : 'valid';
  return result;
}

// Rules 7-14: the six parts of a CIN.
function checkCin(cin, thisYear) {
  const problems = [];

  // Position 1: listing status (rule 8).
  if (cin[0] !== 'L' && cin[0] !== 'U') {
    problems.push(makeProblem(0, 1, cin[0], 'L or U', []));
  }

  // Positions 2-6: industry code, 5 digits (rule 9).
  checkDigits(cin, 1, 6, problems);

  // Positions 7-8: state or ROC code (rule 10).
  checkCode(cin, 6, 8, STATE_CODES, WRONG_STATE_CODES, 'an MCA state or ROC code, such as MH or DL', problems);

  // Positions 9-12: year (rule 11). The range is only checked if it's a number.
  if (checkDigits(cin, 8, 12, problems)) {
    const year = Number(cin.slice(8, 12));
    if (year === 9999) {
      problems.push(makeProblem(8, 12, '9999', 'a real year', [],
        'This looks like a placeholder year that appears in some old records, not a real year.'));
    } else if (year < FIRST_YEAR) {
      problems.push(makeProblem(8, 12, String(year), `a year from ${FIRST_YEAR} onwards`, [],
        `India's first company law is from ${FIRST_YEAR}.`));
    } else if (year > thisYear) {
      problems.push(makeProblem(8, 12, String(year), `a year up to ${thisYear}`, [],
        'This year is in the future.'));
    }
  }

  // Positions 13-15: company type (rule 12).
  checkCode(cin, 12, 15, COMPANY_TYPES, WRONG_TYPE_CODES, 'a company type code, such as PLC or PTC', problems);

  // Positions 16-21: registration number, 6 digits (rule 13).
  checkDigits(cin, 15, 21, problems);

  if (problems.length > 0) return { problems, warnings: [], details: null };

  const type = cin.slice(12, 15);
  const registration = cin.slice(15, 21);

  // Rule 3: warnings, only for really odd things.
  const warnings = [];
  if (cin[0] === 'L' && PRIVATE_TYPES.includes(type)) {
    warnings.push(`Listed (L) but a private company (${type}). Private companies can't list their shares, so check this number for a typo, or whether it's out of date.`);
  }
  if (registration === '000000') {
    warnings.push('The registration number is 000000, which is very unlikely to be real. Check for a typo.');
  }

  const details = {
    listing: cin[0] === 'L' ? 'Listed' : 'Unlisted',
    state: STATE_CODES[cin.slice(6, 8)],
    year: Number(cin.slice(8, 12)),
    companyType: COMPANY_TYPES[type],
    industryCode: cin.slice(1, 6),
    registrationNumber: registration,
  };
  return { problems, warnings, details };
}

// Rule 15: an LLPIN is 3 letters, a hyphen, 4 digits.
function checkLlpin(llpin) {
  const problems = [];
  checkLetters(llpin, 0, 3, problems, () => true);
  checkDigits(llpin, 4, 8, problems);
  const details = problems.length > 0 ? null : {
    type: 'LLP',
    note: 'An LLPIN doesn\'t show the state, year, industry or type.',
  };
  return { problems, warnings: [], details };
}

// ---------------------------------------------------------------------------
// Checking one part of a number (rule 14: at most one problem per part)
// ---------------------------------------------------------------------------

// Checks that value[start..end) is all digits. Returns true if it is.
function checkDigits(value, start, end, problems) {
  const part = value.slice(start, end);
  const bad = badPositions(part, /[0-9]/);
  if (bad.length === 0) return true;

  const fixes = bad.map((i) => digitFor(part[i]));
  const fixable = fixes.every((fix) => fix !== undefined);

  if (bad.length === 1) {
    const i = bad[0];
    problems.push(makeProblem(start + i, start + i + 1, part[i], 'a digit',
      fixable ? [fixes[0]] : [], lookalikeNote(part[i])));
  } else {
    problems.push(makeProblem(start, end, part, `${part.length} digits`,
      fixable ? [applyFixes(part, bad, fixes)] : []));
  }
  return false;
}

// Checks that value[start..end) is all Latin letters. Returns true if it is.
// isKnown(fixedPart) decides whether a hint is worth offering.
function checkLetters(value, start, end, problems, isKnown) {
  const part = value.slice(start, end);
  const bad = badPositions(part, /[A-Z]/);
  if (bad.length === 0) return true;

  const fixes = bad.map((i) => letterFor(part[i]));
  const fixable = fixes.every((fix) => fix !== undefined) && isKnown(applyFixes(part, bad, fixes));

  if (bad.length === 1) {
    const i = bad[0];
    problems.push(makeProblem(start + i, start + i + 1, part[i], 'a letter',
      fixable ? [fixes[0]] : [], lookalikeNote(part[i])));
  } else {
    problems.push(makeProblem(start, end, part, `${part.length} letters`,
      fixable ? [applyFixes(part, bad, fixes)] : []));
  }
  return false;
}

// Checks a state or type code: letters first, then the list of known codes.
function checkCode(value, start, end, knownCodes, wrongCodes, expected, problems) {
  if (!checkLetters(value, start, end, problems, (code) => code in knownCodes)) return;

  const code = value.slice(start, end);
  if (code in knownCodes) return;

  const wrong = wrongCodes[code];
  problems.push(makeProblem(start, end, code, expected,
    wrong ? wrong.fixes : [], wrong ? wrong.note : undefined));
}

// ---------------------------------------------------------------------------
// Typo hints and suggestions (rule 16)
// ---------------------------------------------------------------------------

// A digit that was probably meant: O -> 0, I or L -> 1 (also for lookalike letters).
function digitFor(char) {
  const latin = LOOKALIKES[char] || char;
  return { O: '0', I: '1', L: '1' }[latin];
}

// A letter that was probably meant: 0 -> O, 1 -> I, or a lookalike -> its Latin letter.
function letterFor(char) {
  return LOOKALIKES[char] || { 0: 'O', 1: 'I' }[char];
}

function lookalikeNote(char) {
  const latin = LOOKALIKES[char];
  if (!latin) return undefined;
  const code = char.codePointAt(0);
  const alphabet = code >= 0x0400 && code <= 0x04FF ? 'Cyrillic' : 'Greek';
  return `"${char}" is a ${alphabet} letter that looks like the Latin ${latin}.`;
}

// Offers a full corrected number only if every problem has a hint and the
// corrected number passes every check. Never applied silently.
function suggestFixes(value, problems, check) {
  if (!problems.every((problem) => problem.hints.length > 0)) return [];

  let candidates = [value];
  for (const problem of problems) {
    const next = [];
    for (const candidate of candidates) {
      for (const hint of problem.hints) {
        next.push(candidate.slice(0, problem.start) + hint + candidate.slice(problem.end));
      }
    }
    candidates = next;
  }
  return candidates.filter((candidate) => check(candidate).problems.length === 0);
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

// start and end are 0-based (end not included); position is what the user sees.
function makeProblem(start, end, found, expected, hints, note) {
  const position = end - start === 1 ? String(start + 1) : `${start + 1}–${end}`;
  const problem = { position, start, end, found, expected, hints };
  if (note) problem.note = note;
  return problem;
}

function badPositions(part, allowed) {
  return [...part].map((char, i) => (allowed.test(char) ? -1 : i)).filter((i) => i >= 0);
}

function applyFixes(part, positions, fixes) {
  const chars = [...part];
  positions.forEach((position, k) => { chars[position] = fixes[k]; });
  return chars.join('');
}

function plural(n, word, words = word + 's') {
  return `${n} ${n === 1 ? word : words}`;
}
