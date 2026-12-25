# Test cases for the CIN / LLPIN checker

This file has two parts: the agreed rules for the checker, and 97 test inputs with expected results worked out from those rules. All open questions were decided on 24 December 2026. Cases 54–97 were added after the first build. The research behind the rules is in [cin-format.md](cin-format.md).

## How to read the tables

- **Result** is one of three values: **Valid format**, **Valid format + warning**, **Invalid**. Blank lines are skipped and get no result.
- **Positions** are counted from 1 in the cleaned number. In an LLPIN, positions 1–3 are letters, position 4 is the hyphen, and positions 5–8 are digits.
- **Real** means a CIN or LLPIN found during research (sources in [cin-format.md](cin-format.md)). **Made up** means invented for the test. A made-up number may or may not belong to a real company. That doesn't matter, because the checker only checks format.
- **`{Y}` means the current year** in India time when the test runs. `{Y+1}` is the year after. The example values in brackets assume today, 24 December 2026, so `{Y}` = 2026. **No test hard-codes a year as "the future".**
- For a valid CIN, "what the user sees" lists: listing · state · year · company type · industry code · registration number. On the page, every valid result also starts with **Company** or **LLP** (rule 2); the tables leave it out.

---

## Rules

### Results and wording

1. **Three results:** Valid format, Valid format + warning, Invalid.
2. **"Valid" means the format is right, nothing more.** Each result shows details plainly ("Listed", "Maharashtra", …). Every valid result, with or without a warning, starts with **Company** (a CIN) or **LLP** (an LLPIN), because FileSure's brief asks for "company or LLP". It's in the row and in the CSV. An invalid number gets neither, because we can't be sure what it was meant to be. This line appears once, under the results:
   > Valid format means the number is built correctly. It doesn't confirm that the company exists or that this is still its CIN. Details such as listed/unlisted, state and company type are read from the number itself and may be out of date, because a CIN changes when a company lists, converts or moves state. Check MCA's master data to be sure.
3. **Warnings, and only these:**
   - Listed (`L`) with a private company type: `PTC`, `OPC`, `FTC` or `ULT`.
   - Registration number `000000`.

   These are **not** warnings: state code and year that don't seem to match; an OPC with an old year; a 2026 ROC code with an old year; the disputed codes `FLC`, `GAP` and `GAT`, even when listed (they get a note instead, see rule 12).

### Reading a line

4. **How a line is read:**
   1. Normalise it: convert full-width characters to normal ones, remove invisible characters, trim the ends. Capitals and dashes are left alone here, so ignored text is shown exactly as pasted (rule 5).
   2. If the whole line, ignoring spaces, dots, hyphens and dashes (– —), is one CIN (21 letters/digits) or one LLPIN (3 letters + 4 digits), change it to capitals and check it.
   3. Otherwise, look for a CIN or LLPIN that stands on its own in the line, not touching other letters or digits. Here a CIN may have spaces between its six parts, with at most one dot, hyphen or dash among them, as in "L17110-MH-1973-PLC-019786" or "L17110 - MH - 1973 - PLC - 019786", but nothing inside a part. An LLPIN may have a hyphen, a dash or nothing between its letters and digits. Spaces count there only right after the word LLPIN, as in "LLPIN: AAA 1234", so that "Companies Act 2013" isn't read as an LLPIN. Right after the word "Companies", in capitals or not, "ACT-2013" is the Companies Act, not an LLPIN, so it's ignored; the same for any year, as in "Companies Act-1956". Without "Companies" right before it, ACT-2013 counts as an LLPIN. Three letters that mix capitals and small letters, like "Act" in "Act-2013", are ignored when there's another number on the line. Otherwise they count as an LLPIN, as in "LLPIN: Aaa-1234". If there is exactly one number, clean just that number as in step 2, check it and tell the user which text was ignored. **A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.**
   4. If there are two or more CINs/LLPINs on the line, it's invalid ("two numbers on one line"). Other numbers on the line, such as a GSTIN on a letterhead, are just ignored text.
   5. If there are none, check whether the line is a GSTIN, PAN or FCRN (rule 17). Otherwise, report on the part that looks closest to a CIN or LLPIN (rule 7).

   Letters from other alphabets count as letters in steps 2–3. That way a Cyrillic "М" gets reported (rule 16) instead of splitting the number in two.
5. **Every cleaning step is reported:** capitals, spaces, hyphens/dots/dashes inside a CIN, invisible characters, full-width characters, dashes (– —) in place of the LLPIN hyphen, a missing LLPIN hyphen, and ignored text. Only the number itself is cleaned: ignored text is shown exactly as pasted, dashes included.
6. **Blank lines are skipped.** A line that repeats an earlier one is checked normally and gets the note "Same as line N".

### CIN checks

7. **Length:** 21 characters. If the length is wrong, report one problem ("found 20 characters; a CIN has 21") plus a guess at what it is. Don't run the position checks, because a missing character shifts everything after it.
8. **Position 1:** `L` (shown as "Listed") or `U` (shown as "Unlisted").
9. **Positions 2–6:** 5 digits, shown as digits with no industry name. `99999` is fine.
10. **Positions 7–8:** any of the 47 codes in [cin-format.md section 2](cin-format.md#2-state-and-roc-codes), including old and alternate ones. Shown as the state name, with no "older code" label. `TG` and `TS` both show "Telangana". ROC codes show the state first:

    | Code | Shown as |
    |---|---|
    | PN | Maharashtra (ROC Pune) |
    | MR | Maharashtra (ROC Mumbai-II) |
    | ME | Maharashtra (ROC Nagpur) |
    | TZ | Tamil Nadu (ROC Coimbatore) |
    | DC | Delhi (ROC Delhi-II) |
    | UW | Uttar Pradesh (ROC Uttar Pradesh-II) |
    | WR | West Bengal (ROC Kolkata-II) |

11. **Positions 9–12:** 4 digits, from **1850** (the Joint Stock Companies Act) up to **the current year**. The current year comes from today's date **in India time (IST)**, read when the check runs. It is never a fixed number. `9999` is invalid, with the message "looks like a placeholder year that appears in some old records". No warning when the year and state code don't seem to match.
12. **Positions 13–15:** one of the 12 codes, shown as:

    | Code | Shown as |
    |---|---|
    | PLC | Public limited company |
    | PTC | Private limited company |
    | OPC | One Person Company |
    | NPL | Section 8 not-for-profit company |
    | GOI | Central Government company |
    | SGC | State Government company |
    | FTC | Private company, subsidiary of a foreign company |
    | FLC | Sources differ: public company that is a subsidiary of a foreign company, or public financial lease company |
    | GAP | Sources differ: public company limited by guarantee, or public "general association" |
    | GAT | Sources differ: private company limited by guarantee, or private "general association" |
    | ULL | Public company with unlimited liability |
    | ULT | Private company with unlimited liability |

13. **Positions 16–21:** 6 digits. `000000` gets a warning.
14. **Every problem is listed**, each with its position, what was found and what was expected. Each part gets at most one problem: if position 15 isn't a letter, we don't also say "unknown type code". If the year isn't a number, its range isn't checked.

### LLPIN

15. **Format:** 3 letters, a hyphen, 4 digits. Shown as "LLP", with the line "An LLPIN doesn't show the state, year, industry or type." Foreign LLPINs (FLLPINs) aren't told apart from LLPINs.

### Typos

16. **Hints are given for:** O instead of 0, I or L instead of 1 (and the reverse for O and I, by position: 0 → O, 1 → I); lookalike letters from other alphabets; and these known wrong codes: `CG` → `CT`, `UK` → `UT` or `UR`, `LA` → `LH` (Ladakh), `PVT` → `PTC`, `LTD` in the type position (a note naming PLC and PTC, no suggested number), and `LLP` in the type position ("LLPs have an LLPIN, not a CIN"). A complete corrected number is offered only if it passes every check; otherwise only per-problem hints are shown. **Nothing is ever changed silently.**

### Other identifiers

17. **GSTIN, PAN or FCRN** → Invalid, and say what it is. For a PAN, also say who it belongs to, based on its 4th letter (`C` company, `F` firm, `P` individual, …). The GSTIN check character isn't verified.

### The page

18. **Long text is cut short.** Text from the user shown in the results (a line with no number in it, or ignored text) is cut to 60 characters, ending with "…". A "two numbers" message names at most three numbers, then "and N more".
19. **Big lists.** Rows that need fixing (invalid, or valid with a warning) start open, and valid rows start closed. If more than 20 rows need fixing, they start closed too, each with its reason in one line under the number: the message, or the first problem or warning, with the count when there's more than one.
20. **Download CSV.** One row per checked line, in the order pasted, whatever the filter. Columns: Line, As pasted (the whole line, not cut short), Number, Result, Company or LLP, Listing, State, Year, Company type, Problems or warnings, Suggested fix, Notes. Industry code and registration number aren't columns of their own, because Excel would drop their leading zeros. The file is UTF-8 with a byte-order mark, so Excel shows "–" and "·" correctly. **Pasted text can't run as a formula:** every cell is in double quotes, and a cell that starts with `=`, `+`, `-`, `@`, a space or a tab (or a full-width `＝ ＋ － ＠`) gets a `'` in front, so the spreadsheet shows it as text. **The file always matches the checked list:** when the list is edited after a check, the button is off until the next check.
21. **If the page can't run its script** (an old browser, or a file that didn't download), it says "This page couldn’t load. Reload it, or try an up-to-date browser." under the box, and its buttons are turned off. With JavaScript turned off, it says "This page needs JavaScript. Turn it on, then reload the page." under the box instead. Either way, the empty card beside the box is hidden. The pasted list never goes into the address bar: the box has no name, so the browser has nothing to send.
22. **Very big lists are drawn 500 rows at a time.** Under the list, "Show more (N left)" draws the next 500. The counts, the filters and the CSV always cover the whole list: a filter picks its rows from the whole list, then shows the first 500 of them. Changing the filter puts the rows back as they started, open or closed. Every row that's shown is drawn in full, even off screen, so a full-page screenshot shows them all.
23. **Clear** empties the box and takes away the results, the counts and any message under the box, so the page is as it was when it opened. It doesn't ask first, because the list is still wherever it was copied from.
24. **A shared link shows a title and a description:** "CIN and LLPIN checker" and "Paste CINs or LLPINs, one per line. See which are valid, whether each is a company or an LLP, and exactly which part is wrong." These are Open Graph tags, which WhatsApp, Slack, LinkedIn and others read. There's no picture, so no FileSure logo.

---

## 1. Valid CINs and LLPINs

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 1 | `L17110MH1973PLC019786` | Valid format | Listed · Maharashtra · 1973 · Public limited company · industry 17110 · reg. no. 019786 | Real (Reliance). Your example. |
| 2 | `U72900PN2012FTC145395` | Valid format | Unlisted · Maharashtra (ROC Pune) · 2012 · Private company, subsidiary of a foreign company · industry 72900 · reg. no. 145395 | Real. An ROC code, and FTC. |
| 3 | `L99999MH1863PLC000002` | Valid format | Listed · Maharashtra · 1863 · Public limited company · industry 99999 · reg. no. 000002 | Real (Bombay Burmah). The oldest year found, and industry code 99999. No warning for either. |
| 4 | `U73100DC2026PTC471938` | Valid format | Unlisted · Delhi (ROC Delhi-II) · 2026 · Private limited company · industry 73100 · reg. no. 471938 | Real. A 2026 ROC code. |
| 5 | `U62099ME2026PTC474086` | Valid format | Unlisted · Maharashtra (ROC Nagpur) · 2026 · Private limited company · … | Real. ME stands for Nagpur, which is easy to get wrong. |
| 6 | `U68100TS2025PTC205867` | Valid format | Unlisted · Telangana · 2025 · Private limited company · … | Real. TS. |
| 7 | `U40300TG2014PTC094049` | Valid format | Unlisted · Telangana · 2014 · Private limited company · … | Real. TG, shown the same way as TS. |
| 8 | `L26942OR1985PLC001557` | Valid format | Listed · Odisha · 1985 · Public limited company · … | Real, but **out of date**: Shiva Cement moved to Maharashtra in April 2026 and now has `L26942MH1985PLC470630`. The checker can't know that, which is why the line under the results matters. |
| 9 | `U51909UT2010PTC017857` | Valid format | Unlisted · Uttarakhand · 2010 · Private limited company · … | Real. `UT` is the newer code but the year is 2010, probably because the company moved there later. No warning. |
| 10 | `L19201MH1959GOI011388` | Valid format | Listed · Maharashtra · 1959 · Central Government company · … | Real (Indian Oil). Listed + government company is normal, so no warning. |
| 11 | `U91990TZ2016NPL028000` | Valid format | Unlisted · Tamil Nadu (ROC Coimbatore) · 2016 · Section 8 not-for-profit company · … | Real. TZ and NPL. |
| 12 | `U65910MH1995FLC012345` | Valid format | Unlisted · Maharashtra · 1995 · **Sources differ:** public company that is a subsidiary of a foreign company, or public financial lease company · … | Made up. A disputed code gets a note, not a warning. |
| 13 | `L91110DL2000GAT123456` | Valid format | Listed · Delhi · 2000 · **Sources differ:** private company limited by guarantee, or private "general association" · … | Made up. Listed + GAT gets **no warning**, because sources disagree on what GAT means (rule 3). |
| 14 | `AAA-1234` | Valid format | LLP. An LLPIN doesn't show the state, year, industry or type. | Your example. |

## 2. Year limits and today's date

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 15 | `U01100MH1850PLC000001` | Valid format | Unlisted · Maharashtra · 1850 · Public limited company · … | Made up. The earliest allowed year. |
| 16 | `L17110MH1849PLC019786` | Invalid | Positions 9–12: found 1849. The year must be 1850 or later; India's first company law is from 1850. | The boundary, paired with case 15. |
| 17 | `U62099KA{Y}PTC123456` (now `U62099KA2026PTC123456`) | Valid format | Unlisted · Karnataka · {Y} · Private limited company · … | Made up. The current year is allowed. |
| 18 | `L17110MH{Y+1}PLC019786` (now `L17110MH2027PLC019786`) | Invalid | Positions 9–12: found {Y+1}, a year in the future. | From 1 January 2027 IST the test uses 2028. **Built from today's date, never hard-coded.** |
| 19 | `U62099KA{Y}PTC123456`, checked at 00:30 IST on 1 January, on a device set to New York time (still 31 December there) | Valid format | As case 17. | The year comes from India time, not the device's time zone. Otherwise someone abroad would see a CIN issued that morning as "future". |
| 20 | `U99999MH9999PLC000648` | Invalid | Positions 9–12: found 9999. This looks like a placeholder year that appears in some old records, not a real year. | A real record seen on Zauba Corp. |

## 3. Accepted after cleaning or ignoring text

The user is always told what was cleaned or ignored.

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 21 | `␣␣l17110mh1973plc019786␣␣` (␣ = a space) | Valid format | Cleaned: removed spaces at the start and end, changed to capital letters. Then the same as case 1. | |
| 22 | `L17110 MH 1973 PLC 019786` | Valid format | Cleaned: removed 4 spaces. | Copied from a document that splits the parts. |
| 23 | `L17110-MH-1973-PLC-019786` | Valid format | Cleaned: removed 4 hyphens. | |
| 24 | `L17110MH1973PLC019786` with an invisible zero-width space (U+200B) after `1973` | Valid format | Cleaned: removed 1 invisible character. | Looks identical on screen. Common in text copied from web pages. In test code, write it as `\u200B`. |
| 25 | `Ｌ１７１１０ＭＨ１９７３ＰＬＣ０１９７８６` (full-width characters) | Valid format | Cleaned: converted full-width characters to normal ones. | Happens with text copied from some PDFs. |
| 26 | `aaa1234` | Valid format | LLP, `AAA-1234`. Cleaned: changed to capital letters, added the hyphen. | |
| 27 | `AAA–1234` (en dash, not a hyphen) | Valid format | LLP, `AAA-1234`. Cleaned: replaced "–" with "-". | Word processors change hyphens into dashes automatically. |
| 28 | `CIN: L17110MH1973PLC019786` | Valid format | Ignored: "CIN:". Then the same as case 1. | Copied from a letterhead. |
| 29 | `CIN: L17110MH1973PLC019786 \| GSTIN: 27ABCCD1234E1Z5` | Valid format | Ignored: "CIN:" and "\| GSTIN: 27ABCCD1234E1Z5". Then the same as case 1. | A full letterhead line. The GSTIN is ignored text, not a second number (rule 4.4). |
| 30 | `L17110MH1973PLC019786` + Tab + `Reliance Industries Limited` | Valid format | Ignored: "Reliance Industries Limited". | Two columns copied from a spreadsheet. |
| 31 | `AAA-1234/LLP` | Valid format | LLP, `AAA-1234`. Ignored: "/LLP". | The wrong format one website (paperli.ai) publishes. |
| 32 | Line 3 is `L17110MH1973PLC019786` again, after it appeared on line 1 | Valid format | As case 1, plus the note "Same as line 1". | |

## 4. Valid, with a warning

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 33 | `L72900KA2015PTC123456` | Valid format + warning | Warning: "Listed (L) but a private company (PTC). Private companies can't list their shares, so check this number for a typo, or whether it's out of date." Then: Listed · Karnataka · 2015 · Private limited company · … | Made up. Supporting evidence: Vivriti Capital kept a `U` even while its debt was listed. |
| 34 | `L74999MH2001ULT123456` | Valid format + warning | The same warning, naming ULT. Then: Listed · Maharashtra · 2001 · Private company with unlimited liability · … | Made up. ULT is in the warning list, unlike GAT (case 13), because sources agree that it's private. |
| 35 | `U17110MH1973PTC000000` | Valid format + warning | Warning: "The registration number is 000000, which is very unlikely to be real. Check for a typo." | Made up. |

## 5. Invalid, with a suggested fix

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 36 | `L17110MH1973PLCO19786` | Invalid | Position 16: found the letter "O", expected a digit. Did you mean "0"? Suggested: `L17110MH1973PLC019786` | |
| 37 | `L19201MH1959GO1011388` | Invalid | Position 15: found the digit "1", expected a letter. Did you mean "I"? Suggested: `L19201MH1959GOI011388` | A real typo: a news article printed Indian Oil's CIN this way. |
| 38 | `U90009CG2012PTC000237` | Invalid | Positions 7–8: found "CG", which isn't an MCA code. CG is the ISO code for Chhattisgarh; MCA uses CT. Suggested: `U90009CT2012PTC000237` | |
| 39 | `U43122UK2019PTC010059` | Invalid | Positions 7–8: found "UK", the ISO code for Uttarakhand. MCA uses UT (newer) or UR (older). Suggested: `U43122UT2019PTC010059` or `U43122UR2019PTC010059` | The real company has UR. That's why both are offered instead of a guess. |
| 40 | `U74999MH2015PVT260664` | Invalid | Positions 13–15: found "PVT", which isn't a company type code. Did you mean "PTC" (private limited company)? Suggested: `U74999MH2015PTC260664` | |
| 41 | `L17110МH1973PLC019786` (the М is Cyrillic, U+041C) | Invalid | Position 7: found "М", a Cyrillic letter that looks like the Latin M. Suggested: `L17110MH1973PLC019786` | Looks correct on screen. Not cleaned automatically, because it's a different letter. |
| 42 | `L1711OMH1973PLCO19786` | Invalid | 2 problems. Position 6: found "O", expected a digit; did you mean "0"? Position 16: found "O", expected a digit; did you mean "0"? Suggested: `L17110MH1973PLC019786` | Every problem is listed, with one combined fix. |
| 43 | `L17110XX1973PLCO19786` | Invalid | 2 problems. Positions 7–8: found "XX", which isn't a state or ROC code. Position 16: found "O", expected a digit; did you mean "0"? **No suggested number.** | XX has no fix, so a complete corrected number can't be offered. Only the per-problem hint is shown. |
| 44 | `U74999DL2015LLP123456` | Invalid | Positions 13–15: found "LLP", which isn't a company type code. LLPs get an LLPIN (like AAA-1234), not a CIN. No suggestion. | |

## 6. Invalid

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 45 | `L17110MH1973PLC01978` | Invalid | Found 20 characters; a CIN has 21. This looks like a CIN with a character missing. | No position checks (rule 7). |
| 46 | `CIN: L17110MH1973PLC0197866` | Invalid | No CIN found. "L17110MH1973PLC0197866" has 22 characters; a CIN has 21. This looks like a CIN with an extra character. | The label would be ignored, but **22 characters in a row is not a CIN**, so no CIN is cut out of it (rule 4.3). |
| 47 | `Z1711AMH19X3PQR01978A` | Invalid | 5 problems. Position 1: found "Z", expected L or U. Position 6: found "A", expected a digit. Position 11: found "X", expected a digit. Positions 13–15: found "PQR", which isn't a company type code. Position 21: found "A", expected a digit. No suggestion. | Every part is broken except the state. The year isn't range-checked, because it isn't a number. |
| 48 | `AAA-12345` | Invalid | This looks like an LLPIN but has 5 digits. An LLPIN is 3 letters, a hyphen and 4 digits. | |

## 7. Other identifiers

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 49 | `27ABCCD1234E1Z5` | Invalid | This looks like a GSTIN (GST registration number), not a CIN or LLPIN. | Made up, with the right shape. The GSTIN check character isn't verified. |
| 50 | `ABCCD1234E` | Invalid | This looks like a PAN (income-tax number), not a CIN or LLPIN. Its 4th letter, C, means it belongs to a company. | Made up. |
| 51 | `F03773` | Invalid | This looks like an FCRN, the number given to a foreign company with a place of business in India. It isn't a CIN or LLPIN. | Real (Ezaki Glico). |

## 8. Whole-line problems

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 52 | `L17110MH1973PLC019786, AAA-1234` | Invalid | This line has two numbers (L17110MH1973PLC019786 and AAA-1234). Put each one on its own line. | Two CINs/LLPINs on one line make it ambiguous which one is meant. |
| 53 | An empty line, or a line of only spaces | No result | Skipped and not counted. | |

## 9. Added after the first build

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 54 | `CIN – L17110MH1973PLC019786` (en dash after the label) | Valid format | Ignored: "CIN –". Nothing cleaned. Then the same as case 1. | Common on letterheads. The dash is in the ignored text, so it's shown exactly as pasted and not reported as cleaned. |
| 55 | `CIN: L17110MH1973PLC019786 Companies Act 2013` | Valid format | Ignored: "CIN:" and "Companies Act 2013". | "Act 2013" has a space in it, so it isn't read as the LLPIN ACT-2013, and there's no "two numbers" error. |
| 56 | `CIN: L17110MH1973PLC019786 Companies Act-2013` | Valid format | Ignored: "CIN:" and "Companies Act-2013". | "Companies" comes right before Act-2013, so it's the Companies Act and is ignored (rule 4.3). |
| 57 | `CIN: L17110MH1973PLC019786 LLPIN: ACP-2287` | Invalid | This line has two numbers (L17110MH1973PLC019786 and ACP-2287). Put each one on its own line. | Real LLPIN (Flip Store LLP). A real LLPIN next to a CIN is still two numbers. |
| 58 | `cin: l17110mh1973plc019786, llpin: acp-2287` | Invalid | This line has two numbers (l17110mh1973plc019786 and acp-2287). Put each one on its own line. | All small letters still count as an LLPIN. Only mixed letters, like "Act", are ignored next to another number. |
| 59 | `CIN: L17110MH1973PLC019786 COMPANIES ACT-2013` | Valid format | Ignored: "CIN:" and "COMPANIES ACT-2013". Then the same as case 1. | "COMPANIES" right before ACT-2013 makes it the Companies Act (rule 4.3). The same in small letters, with a dash, with no hyphen, and for `COMPANIES ACT-1956`. Until 25 December 2026 this was a known limit that said "two numbers". |
| 60 | `CIN: L17110-MH-1973-PLC-019786` | Valid format | Ignored: "CIN:". Cleaned: removed 4 hyphens. Then the same as case 1. | Case 23 with a label. A CIN inside a longer line may have a separator between its parts (rule 4.3). |
| 61 | `CIN: L17110 MH 1973 PLC 019786` | Valid format | Ignored: "CIN:". Cleaned: removed 4 spaces. Then the same as case 1. | Case 22 with a label. |
| 62 | `L17110 MH 1973 PLC 019786 U72900 PN 2012 FTC 145395` | Invalid | This line has two numbers (L17110 MH 1973 PLC 019786 and U72900 PN 2012 FTC 145395). Put each one on its own line. | Two real CINs split by spaces are still two numbers, not one long run. |
| 63 | `L17110-MH-1973-PLC-019786, AAA-1234` | Invalid | This line has two numbers (L17110-MH-1973-PLC-019786 and AAA-1234). Put each one on its own line. | Case 52 with hyphens in the CIN. |
| 64 | `CIN: L17110-MH-1973-PLC-0197866` | Invalid | This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234). | The last part has 7 digits. A separator is only allowed between parts, so no CIN is cut out of it (rule 4.3). The message could be more specific: compare case 46. |
| 65 | `LLPIN: Aaa-1234` | Valid format | LLP, `AAA-1234`. Ignored: "LLPIN:". Cleaned: changed to capital letters. | Mixed letters count as an LLPIN when there's no other number on the line (rule 4.3). Stopped working after case 56 was added. |
| 66 | `L17110MH1973PLC019786, AAA-1234, AAB-1234, AAC-1234, AAD-1234` | Invalid | This line has 5 numbers (L17110MH1973PLC019786, AAA-1234, AAB-1234 and 2 more). Put each one on its own line. | Made up. At most three numbers are named (rule 18). |
| 76 | `U15490LA2022PTC011306` | Invalid | Positions 7–8: found "LA", which isn't a state or ROC code. LA isn't an MCA code. For Ladakh, MCA uses LH. Suggested: `U15490LH2022PTC011306` | The real company has LH ([cin-format.md section 2](cin-format.md#2-state-and-roc-codes)). A 2026 Leh company has JK instead, but only LH is suggested. |
| 77 | `L17110MH1973LTD019786` | Invalid | Positions 13–15: found "LTD", which isn't a company type code. A limited company's code is PLC (public) or PTC (private). No suggestion. | Research: `PVT`, `LTD` and `LLP` aren't in any code list ([cin-format.md section 4](cin-format.md#4-company-type-codes-positions-1315)). Which one was meant isn't known, so no number is suggested. |
| 78 | `L17110MH1973PLC0L9786` | Invalid | Position 17: found "L", expected a digit. Did you mean "1"? Suggested: `L17110MH1973PLC019786` | L typed instead of 1, like case 36's O for 0. A small l works the same way, because the number is changed to capitals first. |
| 79 | `U62013MH2023PTC411571` | Valid format | Unlisted · Maharashtra · 2023 · Private limited company · industry 62013 · reg. no. 411571 | FileSure's own CIN. It's the first line of "Try an example". |
| 81 | `LLPIN: AAA 1234` | Valid format | LLP, `AAA-1234`. Ignored: "LLPIN:". Cleaned: removed 1 space, added the hyphen. | Case 26 with a label and a space. A space counts right after the word LLPIN (rule 4.3), also later in the line: `Registered under the Companies Act 2013, LLPIN: AAA 1234` gives the same. |
| 82 | `COMPANIES ACT 2013` | Invalid | This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234). | Not right after the word LLPIN, so the space doesn't count and there's no number in the line. The same for `Registered under the Companies Act 2013` and `Firm ABC 1234`. |
| 83 | `CIN: L17110␣␣MH␣␣1973␣␣PLC␣␣019786` (␣ = a space) | Valid format | Ignored: "CIN:". Cleaned: removed 8 spaces. Then the same as case 1. | Case 61 with two spaces between parts. Worked without the label, not with it. |
| 84 | `CIN: L17110 - MH - 1973 - PLC - 019786` | Valid format | Ignored: "CIN:". Cleaned: removed 8 spaces, removed 4 hyphens. Then the same as case 1. | Spaces and one hyphen between each part. |
| 85 | `CIN: L17110 - MH - 1973 - PLC - 019786, LLPIN: ACP 2287` | Invalid | This line has two numbers (L17110 - MH - 1973 - PLC - 019786 and ACP 2287). Put each one on its own line. | Real CIN and LLPIN, as in case 57. Written with spaces, they're still two numbers. |
| 94 | `ACT-2013`, then `LLPIN: ACT-2013`, then `CIN: L17110MH1973PLC019786 ACT-2013` | Valid format, Valid format, Invalid | LLP, `ACT-2013`; the same with "LLPIN:" ignored; then "This line has two numbers (L17110MH1973PLC019786 and ACT-2013). Put each one on its own line." | Without "Companies" right before it, ACT-2013 in capitals could be a real LLPIN: real ones from 2025–26 run from ACP to ACX ([cin-format.md section 5](cin-format.md#5-llpin-llp-identification-number)). Written `Act-2013` next to the CIN, it's ignored, because the letters are mixed (rule 4.3). |
| 95 | `CIN: L17110MH1973PLC019786 COMPANIES ACT-2013, LLPIN: ACP-2287` | Invalid | This line has two numbers (L17110MH1973PLC019786 and ACP-2287). Put each one on its own line. | The Act is ignored; the two real numbers still count. `CIN: L17110MH1973PLC019786 COMPANIES ACP-2287` gives the same, because only ACT after "Companies" is the Act. |
| 96 | `COMPANIES ACT-2013` on its own | Invalid | This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234). | The Act is ignored, so no number is left, as in case 82. The same for `Companies Act-2013`. Before, both were read as the LLPIN ACT-2013. |

## 10. The page

These are checked in `tests/results.test.js` and `tests/page.test.js`, without a browser. What can only be seen in a browser was checked by hand in Chrome and WebKit (the engine behind Safari).

| # | Input | What the user sees | Notes |
|---|---|---|---|
| 67 | A line of 100 `x` characters | The row shows the first 60, then "…". | Rule 18. |
| 68 | `CIN: L17110MH1973PLC019786`, then a space and a 76-character address | Ignored: "CIN:" and the first 60 characters of the address, then "…". | Rule 18. |
| 69 | 20 invalid numbers, then 21 invalid numbers (plus any number of valid ones) | 20: they start open. 21: they start closed, each with a one-line reason. | Rule 19. Valid rows don't count towards the 20. |
| 70 | `U72900CG2015PTC123456` in a big list | State (positions 7–8): found "CG", expected an MCA state or ROC code, such as MH or DL. CG is the ISO code for Chhattisgarh; MCA uses CT. | The same words as in the open row, kept to one line. |
| 71 | `L1711OMH1973PLCO19786` in a big list | 2 problems. Industry code (position 6): found "O", expected a digit. | |
| 72 | `27ABCCD1234E1Z5` and `L72900KA2015PTC123456` in a big list | The GSTIN message; the "Listed (L) but a private company (PTC)…" warning. | A message or a warning is the reason when there's no problem. |
| 73 | `CIN: L17110MH1973PLC019786`, then Download CSV | A header row, then `"1","CIN: L17110MH1973PLC019786","L17110MH1973PLC019786","Valid format","Company","Listed","Maharashtra","1973","Public limited company","","","Ignored: “CIN:”"` | Rule 20. |
| 74 | `=HYPERLINK("http://example.com","Click")` and lines starting with `+`, `-`, `@`, a tab, a space or `＝` | Each "As pasted" cell starts with `'`, and the quotes inside are doubled, so nothing runs as a formula. | Rule 20. CSV injection. |
| 75 | Any list | The file starts with a byte-order mark, lines end with CR LF, and a comma inside a cell doesn't start a new column. | Rule 20. What Excel expects. |
| 80 | The page's script fails to load (for example, an older iPhone that can't read it), then Check | The message under the box, and the buttons are off. The address bar stays the same, and the list stays in the box. | Rule 21. In a browser: checked by making app.js fail. For JavaScript turned off, see case 93. |
| 86 | Check a list, then edit it | The line "The list has changed. Check again to update these results." shows, and Download CSV is off. Undo the edit, or check again: it's on again. | Rule 20. In a browser. |
| 87 | 1,200 lines, every third one invalid | 500 rows, then "Show more (700 left)". The counts say 1,200 checked, 400 invalid. The Invalid filter shows all 400, from the whole list, with no Show more. The CSV has all 1,200 rows. | Rule 22. The drawing was checked in a browser, also with 10,000 lines in WebKit. |
| 88 | Try an example | 8 lines, which fit the 8-line box with no scrolling. FileSure's CIN first (case 79), and at least one Valid format, one Valid format + warning and one Invalid. | Was 9 lines, so the last one was hidden. |
| 89 | Try an example on a phone, then take a full-page screenshot | All 8 rows are drawn in the screenshot. | Rule 22. Rows off screen used to be skipped (`content-visibility: auto`), so they came out blank. `tests/page.test.js` checks that style.css doesn't skip rows; the screenshot was checked in WebKit at iPhone size. |
| 90 | `L17110MH1973PLC019786`, `AAA-1234`, `L72900KA2015PTC123456`, `U72900CG2015PTC123456` and `AAA-12345` | Under each valid number, Company or LLP comes first: "Company · Listed · Maharashtra · 1973 · Public limited company", "LLP", and "Company · Listed · Karnataka · …" for the one with a warning. The two invalid ones say neither. In the CSV, the "Company or LLP" column (after Result) has Company, LLP, Company, then two blanks. | Rule 2. |
| 91 | Check a list, then Clear. Also: Check with an empty box, then Clear | The box is empty and the cursor is in it. The results and the counts are gone, and the card shows "What you'll see" again. After the empty Check, the red "Paste at least one…" goes back to the usual hint. | Rule 23. In a browser. On a phone, Clear and Try an example share the first row and Check numbers fills the second. |
| 92 | Share the page's link, for example on WhatsApp or Slack | A preview with the title and the description from rule 24, and no picture. | Rule 24. `tests/page.test.js` checks the tags. Apps keep a preview for a while, so a link shared before this change can still show the old one. |
| 93 | Open the page with JavaScript turned off | Under the box, in red: "This page needs JavaScript. Turn it on, then reload the page." No empty card beside the box. | Rule 21. In a browser, with JavaScript turned off. Check only adds "?" to the address, so the list never goes into it. |
| 97 | Try an example on a phone 375px wide (iPhone SE), and on one 320px wide | The labels under the boxes (LISTING, INDUSTRY CODE, …) are 12px with 0.08em letter spacing, the size docs/style.md gives small labels. None sticks out of its column or runs into the next one, and the page doesn't scroll sideways. INDUSTRY CODE takes two lines at these widths. | Were 11px. `tests/page.test.js` checks the size; the fit was checked in WebKit at both widths. |
