# Claude Code, session 1, part 2 of 3

Converted by a script from Claude Code's own session log. Lightly edited: private details and a few lines were left out. Click a step to see its command and result.

Next: [claude-code-session-1-part-3.md](claude-code-session-1-part-3.md)

**Claude:**

The checker logic and tests are built and committed (`bb00e1f`). All 54 tests pass, and I didn't change any expected answer. The folder wasn't a git repository yet, so I created one; this is its first commit, on `main`.

**What's there**
- [src/checker.js](src/checker.js) is plain JavaScript with no packages. In order, the file has:
  - **Data tables:** state codes, company types, the private types that trigger the warning, the 1850 limit, the known wrong codes and the lookalike letters. These are the parts you're most likely to change live.
  - **`checkLine`:** follows the five steps of rule 4 in order, each commented with its rule number.
  - **Checks for each part of the number.**

  Each problem records where it starts and ends, so the UI can highlight the wrong characters later.
- [tests/checker.test.js](tests/checker.test.js) has one test per case in the doc, numbered the same way, plus a check that the tables still have 47 state codes and 12 types. Run it with `npm test`.
- Two numbers on one line gives: "This line has two numbers (…). Put each one on its own line."

**One test that wasn't really testing anything:** #19 passed, but it couldn't fail. It's the "device in New York at 00:30 IST on 1 January" case. This Windows machine ignores the time zone set when Node starts, so the "New York device" was actually running in India time. On an India-time machine, the wrong code (using the device's clock) gives the same answer as the right code. I changed only how the test sets up that situation: it now puts the device in New York while the test runs. The expected answer is unchanged.

To make sure the tests can fail, I broke the checker on purpose four ways:
- adding GAT to the warning list (#13 failed);
- moving the first year to 1849 (#16 failed);
- using the device clock instead of India time (#19 failed);
- using UTC instead of India time (#19 failed).

**Two quirks in inputs the tests don't cover:**
- A dash in ignored text gets converted and reported. For "CIN – L17110…" the number is valid, but the ignored text shows as "CIN -" and the cleaning list says the dash was replaced, even though the dash wasn't part of the number. It's an easy fix if you want it.
- "ACT2013" on its own is a valid LLPIN. That's correct under "valid means format only".


---

## My prompt 5  (24 Dec 2026, 01:17 AM IST)

```text


fix the dash one, people will paste "CIN – L17..." a lot.

also what happens with "CIN: L17110MH1973PLC019786 Companies Act 2013"? does it
think ACT2013 is a second number? check it, and add tests for both.

```

---

**Claude:**

I'll check the "Companies Act 2013" line first, then fix the dash handling.

<details><summary>Bash: Check the Companies Act 2013 letterhead line</summary>

command:

```text
node --input-type=module -e "
import { checkLine } from './src/checker.js';
for (const s of ['CIN: L17110MH1973PLC019786 Companies Act 2013', 'CIN: L17110MH1973PLC019786 Companies Act, 2013', 'CIN: L17110MH1973PLC019786 Companies Act-2013']) {
  const r = checkLine(s);
  console.log(JSON.stringify(s), '->', r.result, '| ignored', JSON.stringify(r.ignored), '|', r.message || '');
}"
```

description:

```text
Check the Companies Act 2013 letterhead line
```

Result:

```text
"CIN: L17110MH1973PLC019786 Companies Act 2013" -> valid | ignored ["CIN:","Companies Act 2013"] | 
"CIN: L17110MH1973PLC019786 Companies Act, 2013" -> valid | ignored ["CIN:","Companies Act, 2013"] | 
"CIN: L17110MH1973PLC019786 Companies Act-2013" -> invalid | ignored [] | This line has two numbers (L17110MH1973PLC019786 and Act-2013). Put each one on its own line.
```

</details>

<details><summary>Claude's thinking</summary>

```text
Your exact line already works, since the space between "Act" and "2013" stops it matching an LLPIN, but "Act-2013" with a hyphen gets counted as a second number. I'll make the dash fix so that only dashes inside the number are replaced and ignored text stays as pasted.


```

</details>

<details><summary>Edit: d:\cin-checker\src\checker.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\checker.js
```

old_string:

```text
// A "word" here is a run of letters and digits, from any alphabet (rule 4).
const WORD = /[\p{L}\p{Nd}]+/gu;
```

new_string:

```text
// A "word" here is a run of letters and digits, from any alphabet (rule 4).
const WORD = /[\p{L}\p{Nd}]+/gu;

// Dashes that look like a hyphen: – — ‒ ‐ − and friends (rule 5).
const DASH = /[\u2010-\u2015\u2212]/;

// What we take out between the parts of a number: spaces, dots, hyphens and dashes.
const SEPARATORS = /[\s.\-\u2010-\u2015\u2212]/g;
```

Result:

```text
The file d:\cin-checker\src\checker.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\checker.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\checker.js
```

old_string:

```text
    if (raw !== raw.toUpperCase()) result.cleaned.push('changed to capital letters');
    let value = raw.toUpperCase();
    if (kind === 'LLPIN' && !value.includes('-')) {
      value = value.slice(0, 3) + '-' + value.slice(3);
      result.cleaned.push('added the hyphen');
    }
    return checkNumber(result, kind, value, today);
```

new_string:

```text
    if (raw !== raw.toUpperCase()) result.cleaned.push('changed to capital letters');
    let value = raw.toUpperCase();
    if (kind === 'LLPIN') {
      const separator = value[3]; // '-', a dash, or the first digit if there's nothing
      if (DASH.test(separator)) {
        result.cleaned.push(`replaced "${separator}" with "-"`);
        value = value.slice(0, 3) + '-' + value.slice(4);
      } else if (separator !== '-') {
        result.cleaned.push('added the hyphen');
        value = value.slice(0, 3) + '-' + value.slice(3);
      }
    }
    return checkNumber(result, kind, value, today);
```

Result:

```text
The file d:\cin-checker\src\checker.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\checker.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\checker.js
```

old_string:

```text
// Step 1: full-width and invisible characters, odd dashes, spaces at the ends (rule 5).
// Capital letters come later, so ignored text keeps the case the user typed.
```

new_string:

```text
// Step 1: full-width and invisible characters, spaces at the ends (rule 5).
// Capital letters and dashes are handled later, only inside the number,
// so ignored text stays exactly as the user pasted it.
```

Result:

```text
The file d:\cin-checker\src\checker.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\checker.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\checker.js
```

old_string:

```text
  const dash = text.match(/[\u2010-\u2015\u2212]/);
  if (dash) {
    cleaned.push(`replaced "${dash[0]}" with "-"`);
    text = text.replace(/[\u2010-\u2015\u2212]/g, '-');
  }

  const trimmed = text.trim();
```

new_string:

```text
  const trimmed = text.trim();
```

Result:

```text
The file d:\cin-checker\src\checker.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\checker.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\checker.js
```

old_string:

```text
// Step 2: is the whole line one CIN (21 characters) or one LLPIN (7 characters),
// once spaces, hyphens and dots are taken out?
function readWholeLine(text, cleaned) {
  const compact = text.replace(/[\s.-]/g, '');
  if (!/^[\p{L}\p{Nd}]+$/u.test(compact)) return null;
  if (compact.length !== 21 && compact.length !== 7) return null;

  if (compact !== compact.toUpperCase()) cleaned.push('changed to capital letters');
  const value = compact.toUpperCase();
  const spaces = (text.match(/\s/g) || []).length;
  const dots = (text.match(/\./g) || []).length;
  const hyphens = (text.match(/-/g) || []).length;

  if (spaces) cleaned.push(`removed ${plural(spaces, 'space')}`);
  if (dots) cleaned.push(`removed ${plural(dots, 'dot')}`);

  if (compact.length === 21) {
    if (hyphens) cleaned.push(`removed ${plural(hyphens, 'hyphen')}`);
    return { kind: 'CIN', value };
  }
  if (hyphens === 0) cleaned.push('added the hyphen');
  return { kind: 'LLPIN', value: value.slice(0, 3) + '-' + value.slice(3) };
}
```

new_string:

```text
// Step 2: is the whole line one CIN (21 characters) or one LLPIN (7 characters),
// once spaces, dots, hyphens and dashes are taken out?
function readWholeLine(text, cleaned) {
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
```

Result:

```text
The file d:\cin-checker\src\checker.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\checker.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\checker.js
```

old_string:

```text
  // An LLPIN: 3 letters, an optional hyphen, 4 digits, not touching other letters or digits.
  const llpin = /(?<![\p{L}\p{Nd}])\p{L}{3}-?\p{Nd}{4}(?![\p{L}\p{Nd}])/gu;
```

new_string:

```text
  // An LLPIN: 3 letters, an optional hyphen (or dash), 4 digits, not touching other letters or digits.
  const llpin = /(?<![\p{L}\p{Nd}])\p{L}{3}[-\u2010-\u2015\u2212]?\p{Nd}{4}(?![\p{L}\p{Nd}])/gu;
```

Result:

```text
The file d:\cin-checker\src\checker.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\checker.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\checker.js
```

old_string:

```text
  const llpinLike = text.replace(/[\s.-]/g, '').match(/^(\p{L}{2,4})(\p{Nd}{3,5})$/u);
```

new_string:

```text
  const llpinLike = text.replace(SEPARATORS, '').match(/^(\p{L}{2,4})(\p{Nd}{3,5})$/u);
```

Result:

```text
The file d:\cin-checker\src\checker.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\checker.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\checker.js
```

old_string:

```text
    const wholeLine = longest === text.replace(/[\s.-]/g, '').toUpperCase();
```

new_string:

```text
    const wholeLine = longest === text.replace(SEPARATORS, '').toUpperCase();
```

Result:

```text
The file d:\cin-checker\src\checker.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\checker.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\checker.js
```

old_string:

```text
function plural(n, word) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}
```

new_string:

```text
function plural(n, word, words = word + 's') {
  return `${n} ${n === 1 ? word : words}`;
}
```

Result:

```text
The file d:\cin-checker\src\checker.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

**Claude:**

Now the docs: rule 5 needs to say that ignored text is shown exactly as pasted, and the two new cases go in as #54 and #55 so the existing numbers don't change.

<details><summary>Grep: 53 test inputs|Every cleaning step is reported|^\| 53 \|</summary>

pattern:

```text
53 test inputs|Every cleaning step is reported|^\| 53 \|
```

path:

```text
d:\cin-checker\docs\test-cases.md
```

output_mode:

```text
content
```

-n:

```text
true
```

Result:

```text
3:This file has two parts: the agreed rules for the checker, and 53 test inputs with expected results worked out from those rules. All open questions were decided on 24 December 2026. The research behind the rules is in [cin-format.md](cin-format.md).
38:5. **Every cleaning step is reported:** capitals, spaces, hyphens/dots inside a CIN, invisible characters, full-width characters, dashes (– —) in place of the LLPIN hyphen, a missing LLPIN hyphen, and ignored text.
186:| 53 | An empty line, or a line of only spaces | No result | Skipped and not counted. | |
```

</details>

<details><summary>Edit: d:\cin-checker\docs\test-cases.md</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\docs\test-cases.md
```

old_string:

```text
and 53 test inputs with expected results worked out from those rules. All open questions were decided on 24 December 2026.
```

new_string:

```text
and 55 test inputs with expected results worked out from those rules. All open questions were decided on 24 December 2026. Cases 54–55 were added after the first build.
```

Result:

```text
The file d:\cin-checker\docs\test-cases.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\docs\test-cases.md</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\docs\test-cases.md
```

old_string:

```text
5. **Every cleaning step is reported:** capitals, spaces, hyphens/dots inside a CIN, invisible characters, full-width characters, dashes (– —) in place of the LLPIN hyphen, a missing LLPIN hyphen, and ignored text.
```

new_string:

```text
5. **Every cleaning step is reported:** capitals, spaces, hyphens/dots/dashes inside a CIN, invisible characters, full-width characters, dashes (– —) in place of the LLPIN hyphen, a missing LLPIN hyphen, and ignored text. Only the number itself is cleaned: ignored text is shown exactly as pasted, dashes included.
```

Result:

```text
The file d:\cin-checker\docs\test-cases.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\docs\test-cases.md</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\docs\test-cases.md
```

old_string:

```text
| 53 | An empty line, or a line of only spaces | No result | Skipped and not counted. | |
```

new_string:

```text
| 53 | An empty line, or a line of only spaces | No result | Skipped and not counted. | |

## 9. Added after the first build

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 54 | `CIN – L17110MH1973PLC019786` (en dash after the label) | Valid format | Ignored: "CIN –". Nothing cleaned. Then the same as case 1. | Common on letterheads. The dash is in the ignored text, so it's shown exactly as pasted and not reported as cleaned. |
| 55 | `CIN: L17110MH1973PLC019786 Companies Act 2013` | Valid format | Ignored: "CIN:" and "Companies Act 2013". | "Act 2013" has a space in it, so it isn't read as the LLPIN ACT-2013, and there's no "two numbers" error. |
```

Result:

```text
The file d:\cin-checker\docs\test-cases.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\tests\checker.test.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\tests\checker.test.js
```

old_string:

```text
test('#53 blank lines are skipped and not counted', () => {
  assert.equal(checkLine('').result, 'skipped');
  assert.equal(checkLine('   ').result, 'skipped');
  const results = checkList('L17110MH1973PLC019786\n\n   \nAAA-1234');
  assert.equal(results.length, 2);
  assert.deepEqual(results.map((r) => r.line), [1, 4]);
});
```

new_string:

```text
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
```

Result:

```text
The file d:\cin-checker\tests\checker.test.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

**Claude:**

Running the full suite, then running the new tests against the previous commit's checker to confirm #54 fails there:

<details><summary>Bash: Run tests and check new tests against old code</summary>

command:

```text
npm test 2>&1 | grep -E '^✖|#5[45]|^ℹ (tests|pass|fail)'
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/old"
rm -rf "$S"; mkdir -p "$S/src" "$S/tests"; cp package.json "$S/"; cp tests/checker.test.js "$S/tests/"
git show HEAD:src/checker.js > "$S/src/checker.js"
echo "--- new tests against the previous commit's checker:"
cd "$S" && node --test 2>&1 | grep -E '^✖ #|^ℹ (pass|fail)' | sort -u
```

description:

```text
Run tests and check new tests against old code
```

Result:

```text
✔ #54 "CIN –" with an en dash: ignored exactly as pasted, nothing cleaned (27.5888ms)
✔ #55 "Companies Act 2013" after the CIN is not a second number (0.329ms)
ℹ tests 56
ℹ pass 56
ℹ fail 0
--- new tests against the previous commit's checker:
ℹ fail 1
ℹ pass 55
✖ #54 "CIN –" with an en dash: ignored exactly as pasted, nothing cleaned (21.1597ms)
Shell cwd was reset to d:\cin-checker
```

</details>

**Claude:**

All 56 tests pass. #54 fails on the previous commit's code, so it guards this fix. #55 also passed on the old code, which matches what the check showed. A quick look at the other dash forms:

<details><summary>Bash: Check other dash variants</summary>

command:

```text
node --input-type=module -e "
import { checkLine } from './src/checker.js';
for (const s of ['L17110\u2013MH\u20131973\u2013PLC\u2013019786', 'LLPIN \u2014 AAA\u20131234', 'CIN: L17110MH1973PLC019786 Companies Act\u20132013']) {
  const r = checkLine(s);
  console.log(JSON.stringify(s), '->', r.result, r.value || '', '| cleaned', JSON.stringify(r.cleaned), '| ignored', JSON.stringify(r.ignored), r.message ? '| ' + r.message : '');
}"
```

description:

```text
Check other dash variants
```

Result:

```text
"L17110–MH–1973–PLC–019786" -> valid L17110MH1973PLC019786 | cleaned ["removed 4 dashes"] | ignored [] 
"LLPIN — AAA–1234" -> valid AAA-1234 | cleaned ["replaced \"–\" with \"-\""] | ignored ["LLPIN —"] 
"CIN: L17110MH1973PLC019786 Companies Act–2013" -> invalid  | cleaned [] | ignored [] | This line has two numbers (L17110MH1973PLC019786 and Act–2013). Put each one on its own line.
```

</details>

**Claude:**

All as expected. Committing.

<details><summary>Bash: Commit the dash fix and new tests</summary>

command:

```text
git add src/checker.js tests/checker.test.js docs/test-cases.md && git commit -q -F - <<'EOF'
Only clean dashes that are part of the number

"CIN – L17110…" used to report the dash as cleaned and show the
ignored text as "CIN -". Dashes are now handled only inside the
number (between CIN parts, or as the LLPIN hyphen), so ignored text
stays exactly as pasted.

Adds test cases 54 ("CIN –" label) and 55 ("Companies Act 2013" after
the CIN is not a second number) to the docs and the test suite.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
EOF
git log --oneline -2
```

description:

```text
Commit the dash fix and new tests
```

Result:

```text
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
435d796 Only clean dashes that are part of the number
bb00e1f Add CIN/LLPIN checker logic with tests
```

</details>

**Claude:**

The dash bug is fixed, both new tests are in, and it's committed (`435d796`). All 56 tests pass.

**The dash fix:** `CIN – L17110MH1973PLC019786` is now valid with "Ignored: 'CIN –'", and nothing is listed as cleaned. Dashes are now only replaced when they're inside the number itself: between the parts of a CIN (reported as "removed 4 dashes") or in place of the LLPIN hyphen. That's test #54, which I confirmed fails on the previous commit's code.

**"Companies Act 2013":** this already worked. The space between "Act" and "2013" means it isn't read as a second number, and "Companies Act, 2013" also works. The result is valid with "Ignored: 'CIN:' and 'Companies Act 2013'". Test #55 locks this in.

**One gap your question uncovered:** "Companies Act-2013", with a hyphen or a dash, **is** read as a second number. The line comes back as "two numbers (L17110… and Act-2013)", because ACT-2013 is exactly the shape of an LLPIN. The usual letterhead wording is "Companies Act, 2013", so this is probably rare. I can fix it if you want: when the second "number" is "Act-2013", treat it as ignored text instead.

Both cases are in [docs/test-cases.md](docs/test-cases.md) as section 9, so cases 1–53 keep their numbers. Rule 5 now also says that ignored text is shown exactly as pasted.


---

## My prompt 6  (24 Dec 2026, 01:22 AM IST)

```text
explain checker.js to me in simple words, like I'm new to it. then show me where
I'd change things if someone asks me to add a new state code or a new warning.
```

---

<details><summary>Automatic: Claude Code summarised the chat so far to free up space</summary>

````text
This session is being continued from a previous conversation that ran out of context. The summary below covers the earlier portion of the conversation.

<system-reminder>
<tools-used-before-summary>Agent, Bash, Edit, Grep, Read, SubagentHandback, ToolSearch, WebFetch, WebSearch, Write</tools-used-before-summary>
</system-reminder>
Summary:
1. Primary Request and Intent:
   The user is building a CIN / LLPIN checker as a take-home project for FileSure (filesure.in). Users will be CAs, lawyers and business owners. The user pastes a list of CINs and LLPINs, one per line, and for each the tool says whether it's valid (and if not, exactly what's wrong), company or LLP, listed or unlisted, state, year of incorporation and company type. FileSure will test it with tricky numbers. Later it becomes a simple static site on a free host; design matters as much as code and it must work on phone and laptop (UI not started yet).

   The work so far, in order:
   - (a) Research only, written to docs/cin-format.md with sources (mca.gov.in where possible). Show both sides when sources disagree, and mark unverified claims instead of guessing. Done.
   - (b) User decisions on the rules, plus docs/test-cases.md with about 40 inputs. Done; then revised to 53 cases.
   - (c) Build only the checker logic in plain JS, kept simple because the user has to explain it and change it live. Turn all test cases into real tests. "if something fails, tell me, don't change the expected answer." Commit when done. Done: commit bb00e1f.
   - (d) **CURRENT:** "fix the dash one, people will paste "CIN – L17..." a lot. also what happens with "CIN: L17110MH1973PLC019786 Companies Act 2013"? does it think ACT2013 is a second number? check it, and add tests for both."

2. Key Technical Concepts:
   - **CIN:** 21 characters. Positions: 1 = L/U (listed/unlisted); 2–6 = 5-digit NIC industry code; 7–8 = state/ROC code; 9–12 = year; 13–15 = company type; 16–21 = 6-digit registration number.
   - **LLPIN:** AAA-1234. It encodes nothing beyond "this is an LLP".
   - **State/ROC codes:** 47 in total, including old/alternate codes (OR/OD, UR/UT, TG/TS, AP, LH, JK), ROC codes PN and TZ, and the 2026 ROC codes DC, MR, ME, WR, UW (from 16 Feb 2026, S.O. 4850(E)).
   - **Company types:** 12 codes. FLC, GAP and GAT are disputed, so they're shown with both meanings and no warning.
   - Year range runs from 1850 (Joint Stock Companies Act 1850) to the current year in IST, computed from the epoch + 5:30 and never hardcoded. Year 9999 is invalid as a placeholder.
   - Three results: valid / warning / invalid (plus "skipped" for blank lines).
   - **Warnings only for:**
     - L combined with PTC, OPC, FTC or ULT (not GAT);
     - registration number 000000.
   - Every problem is reported with position, found and expected, at most one per part. Typo hints cover O/0, I/1, Cyrillic/Greek lookalikes, CG→CT, UK→UT/UR, PVT→PTC, and LLP (explained). A full suggestion is offered only if it passes every check.
   - Cleaning is reported. Text around a single standalone CIN/LLPIN is ignored and reported. A run of 22 alphanumerics is never cut down to a CIN. Two CINs/LLPINs on one line make it invalid, with a message telling the user to put each on its own line.
   - GSTIN, PAN (with holder type from the 4th letter) and FCRN (F + 5 digits) are identified.
   - The code is an ES module run with Node 24's built-in test runner (node:test, `npm test` = `node --test`). Regexes use Unicode property escapes (\p{L}, \p{Nd}) and a lookbehind.
   - On Windows, the TZ env var set at Node startup is ignored, but setting process.env.TZ at runtime works.

3. Files and Code Sections:
   - **d:\cin-checker\docs\cin-format.md** holds the research: tagged [confirmed]/[conflict]/[unverified] claims, reference-style links, and a sources list.
     - Later edits added: the 1850 finding (ICSI/iPleaders/TaxGuru); Vivriti Capital (U65929TN2017PTC117196 → U65929TN2017PLC117196, still U despite listed debt); and GSTIN/PAN formats with sources.
     - Section 9 "What you need to decide" was replaced by "Decisions (24 December 2026)", 11 items pointing to test-cases.md#rules.
     - Section 1.4 now says the year comes from today's date (never a fixed year).
   - **d:\cin-checker\docs\test-cases.md** has 17 numbered rules under "## Rules" and 53 cases in 8 sections:
     1. Valid (#1–14)
     2. Year/today's date (#15–20)
     3. Cleaning/ignored text (#21–32)
     4. Warnings (#33–35)
     5. Invalid with fix (#36–44)
     6. Invalid (#45–48)
     7. Other IDs (#49–51)
     8. Whole-line (#52–53)

     `{Y}` and `{Y+1}` are placeholders for the current IST year. Rule 5 currently says dashes (– —) in place of the LLPIN hyphen are reported.
   - **d:\cin-checker\src\checker.js** is the checker logic.
     - Exports: STATE_CODES (47 entries), COMPANY_TYPES (12), PRIVATE_TYPES ['PTC','OPC','FTC','ULT'], FIRST_YEAR = 1850, checkList(text, options), checkLine(line, options) and currentYearInIndia(today).
     - Internal tables: WRONG_STATE_CODES, WRONG_TYPE_CODES, LOOKALIKES (escaped \u codes), GSTIN_PATTERN, PAN_PATTERN, FCRN_PATTERN, PAN_HOLDERS, and `const WORD = /[\p{L}\p{Nd}]+/gu`.
     - Result object fields: input, result, kind, value, cleaned[], ignored[], problems[{position,start,end,found,expected,hints,note?}], suggestions[], warnings[], details, message, notes[]. checkList also adds `line`.
     - Key functions that must change for the dash fix:
       ```js
       // in normalise():
       const dash = text.match(/[\u2010-\u2015\u2212]/);
       if (dash) {
         cleaned.push(`replaced "${dash[0]}" with "-"`);
         text = text.replace(/[\u2010-\u2015\u2212]/g, '-');
       }
       // readWholeLine:
       const compact = text.replace(/[\s.-]/g, '');
       ... if (hyphens === 0) cleaned.push('added the hyphen'); return { kind: 'LLPIN', value: value.slice(0, 3) + '-' + value.slice(3) };
       // findNumbersInText LLPIN regex:
       const llpin = /(?<![\p{L}\p{Nd}])\p{L}{3}-?\p{Nd}{4}(?![\p{L}\p{Nd}])/gu;
       // checkLine step 3:
       if (raw !== raw.toUpperCase()) result.cleaned.push('changed to capital letters');
       let value = raw.toUpperCase();
       if (kind === 'LLPIN' && !value.includes('-')) { value = value.slice(0, 3) + '-' + value.slice(3); result.cleaned.push('added the hyphen'); }
       // explainUnrecognised uses text.replace(/[\s.-]/g, '') for llpinLike and wholeLine comparisons
       ```
     - Other functions: checkNumber, checkCin, checkLlpin, checkDigits, checkLetters(value,start,end,problems,isKnown), checkCode, digitFor, letterFor, lookalikeNote, suggestFixes (cartesian product of hints, keeps candidates with no problems), makeProblem (position string uses an en dash, e.g. '7–8'), badPositions, applyFixes, plural.
   - **d:\cin-checker\tests\checker.test.js** has 54 tests: a data-table check plus #1–#53. It computes Y independently via `Intl.DateTimeFormat('en',{timeZone:'Asia/Kolkata',year:'numeric'})`. Helpers: problemsOf (position/found/hints), RELIANCE details, assertValid(r, kind, value). Test #19 sets `process.env.TZ='America/New_York'` inside a try/finally, asserts `today.getFullYear()===2026` for `new Date('2027-01-01T00:30:00+05:30')`, then checks that `U62099KA2027PTC123456` is valid with year 2027.
   - **d:\cin-checker\package.json:** `{"name":"cin-checker","version":"0.1.0","type":"module","private":true,"scripts":{"test":"node --test"}}`
   - **d:\cin-checker\.gitignore:** `node_modules/`
   - **Memory files** (outside the repo): C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\MEMORY.md, research-tag-confidence.md (feedback) and cin-checker-project.md (project status: checker committed; next step is the UI; keep code simple; failing tests are reported, never fixed by editing expected answers; the user is alert to hardcoded dates).

4. Errors and fixes:
   - **Test #19 couldn't fail.** A mutation that used the device-local year passed because Windows Node ignored a startup `TZ=America/New_York` (the zone stayed Asia/Calcutta).
     - Fix: set process.env.TZ inside the test. Only the scenario setup changed, not the expected answer.
     - Re-verified: the local-year mutation and the UTC-year mutation both fail #19; the real code passes.
   - **Other mutation checks:** adding GAT to PRIVATE_TYPES failed #13, and FIRST_YEAR=1849 failed #16, as expected.
   - **Earlier user corrections:**
     - The 2027 future-year case was effectively hardcoded; it now uses {Y+1} from today's date.
     - "CIN: L17…" should be accepted, with the ignored text reported.
     - GAT gets a note only, no warning.
     - Show just "Listed", with the "according to CIN" explanation once at the bottom.
   - A Python UnicodeEncodeError (cp1252) during a verification script was fixed with PYTHONIOENCODING=utf-8.

5. Problem Solving:
   - All 54 tests pass (`npm test`: tests 54, pass 54, fail 0).
   - Ad-hoc checks found:
     - "CIN – L17110MH1973PLC019786" is valid, but ignored shows "CIN -" and cleaned says 'replaced "–" with "-"'. This is the bug to fix.
     - "ACT2013" alone counts as a valid LLPIN (correct under format-only).
     - "AAA-12O4" suggests AAA-1204.
     - "L17110MH1973PLC019786." is valid with "removed 1 dot".
   - **Most recent check** (before the dash fix):
     - "CIN: L17110MH1973PLC019786 Companies Act 2013" → valid, ignored ["CIN:","Companies Act 2013"]. NOT treated as a second number, because the LLPIN regex doesn't allow a space.
     - "…Companies Act, 2013" → valid.
     - "…Companies Act-2013" → INVALID: "This line has two numbers (L17110MH1973PLC019786 and Act-2013). Put each one on its own line." This is a finding to report to the user. After the dash fix, "Act–2013" with an en dash would also be LLPIN-shaped.

6. All user messages:
   - Initial request: CIN/LLPIN checker research for the FileSure take-home ("no code yet, only research"; write docs/cin-format.md). Wanted: each CIN part; all state codes including old ones and anything new in 2026; all company type codes; how LLPIN works and what it can't tell compared with a CIN; what can change in a CIN and what stays the same. "put source links for everything, mca.gov.in if you can find it there. if two sites say different things, show me both, don't just pick one. and if you're not sure about something, mark it unverified instead of guessing." End with a summary: sure, conflicting, decisions needed. Pasted: examples L17110MH1973PLC019786 (CIN) and AAA-1234 (LLPIN); later a static site on a free host, design matters as much as code, must work on phone and laptop.
   - Second message: "good research, especially marking what you couldn't confirm."
     - Decisions:
       1. All old/alternate state codes are valid, including AP, TG, TS; ROC codes show the state first, e.g. "Maharashtra (ROC Pune)".
       2. No warning when state and year don't match.
       3. Reject years before 1850 and future years (check the 1850 claim); for 9999 say it looks like a placeholder.
       4. Accept the unconfirmed codes and show both meanings with a note that sources differ.
     - Rules:
       1. Three results; warnings only for really odd things, like listed + private.
       2. For invalid ones show every problem: position, what was found, what was expected.
       3. Accept lowercase, extra spaces and an LLPIN without the hyphen, but tell the user what was cleaned.
       4. Suggest typo fixes; never change silently.
       5. Identify a GSTIN, PAN or FCRN.
       6. "valid" only means the format is right.
     - "don't write code yet": list the other 7 open questions with suggestions, write docs/test-cases.md (~40 inputs, including nasty ones), then stop.
   - Third message: "agree with most of it. changes:
     1. "CIN: L17110..." should work, people will copy from letterheads. just say what you ignored. but 22 characters in a row is still invalid.
     2. no warning for GAT, only a note, since sources don't agree on it.
     3. just show "Listed", explain the "according to CIN" part once at the bottom.
     4. is 2027 hardcoded as a future year? it's 2027 next week. use today's date.

     for the rest go with your suggestions. update the docs and tests."
   - Fourth message: "now build only the checker logic, no UI yet. plain JS, keep it simple because I have to explain it and change it live. turn all the test cases into real tests. if something fails, tell me, don't change the expected answer. the side effects are fine. for two numbers on one line, tell the user to put each on its own line. commit when done."
   - Fifth (current) message: "fix the dash one, people will paste "CIN – L17..." a lot. also what happens with "CIN: L17110MH1973PLC019786 Companies Act 2013"? does it think ACT2013 is a second number? check it, and add tests for both."
   - Constraints to keep: if a test fails, report it and never change the expected answer; keep code simple and explainable; commit only when asked; private user info (email) must not go to external services.

7. Pending Tasks:
   - Fix the dash handling so that a dash in ignored text isn't converted or reported. "CIN – L17110MH1973PLC019786" should give valid, ignored ["CIN –"] (original dash kept), cleaned [].
   - Add tests for "CIN – L17110MH1973PLC019786" and "CIN: L17110MH1973PLC019786 Companies Act 2013" (expected: valid, ignored ["CIN:", "Companies Act 2013"], cleaned []). Add both to docs/test-cases.md as new cases #54 and #55, in a new section at the end so existing numbers stay stable, and update the count "53" in the intro. Possibly clarify rule 5: dashes are replaced only when part of the number, and ignored text is shown exactly as pasted.
   - Run the tests, report results, and report the "Companies Act-2013" finding (currently treated as a second number → invalid) without silently changing the rules. Suggest options and let the user decide.
   - Commit (the user asked to commit for the previous task; for this one, commit only if consistent with the user's pattern. The last instruction said "commit when done" for the build; it's reasonable to commit the fix and mention it, or ask).

8. Current Work:
   Just ran the check for the Companies Act variants (results above). Next was to implement the dash fix in src/checker.js:
   - Remove the global dash replacement from normalise().
   - Define a separators set including dashes, e.g. `/[\s.\-\u2010-\u2015\u2212]/g`, used in readWholeLine compact and in explainUnrecognised.
   - In readWholeLine for an LLPIN: if the text contains a dash variant, push `replaced "<dash>" with "-"`; push 'added the hyphen' only if there's neither a hyphen nor a dash. For a CIN: report 'removed N hyphens' for '-' and 'removed N dashes' for dash variants.
   - In findNumbersInText, make the LLPIN regex accept `[-\u2010-\u2015\u2212]?` between letters and digits.
   - In checkLine step 3, for an LLPIN: if value[3] is a dash variant, replace it and push `replaced "${dash}" with "-"`; else if there's no separator, add the hyphen.
   - Case #27 ("AAA–1234" whole line → cleaned exactly ['replaced "–" with "-"']) must still pass.

9. Optional Next Step:
   Implement the dash fix as described in section 8. Add tests #54 ("CIN – L17110MH1973PLC019786" → valid, ignored ["CIN –"], cleaned []) and #55 ("CIN: L17110MH1973PLC019786 Companies Act 2013" → valid, ignored ["CIN:","Companies Act 2013"]) to tests/checker.test.js and docs/test-cases.md. Run `npm test`, then report to the user, including the finding that "Companies Act-2013" (hyphen, and an en dash after the fix) is currently treated as a second number and so marked invalid. User's request verbatim: "fix the dash one, people will paste "CIN – L17..." a lot. also what happens with "CIN: L17110MH1973PLC019786 Companies Act 2013"? does it think ACT2013 is a second number? check it, and add tests for both."

If you need specific details from before compaction (like exact code snippets, error messages, or content you generated), read the full transcript at: C:\Users\sarvesh raam\.claude\projects\d--cin-checker\ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a.jsonl

Of the tools listed above, you can't call these directly unless your tool list has them: WebFetch.

The messages after this summary are the most recent messages from before compaction, kept verbatim. The summary was written without seeing them, so something it says has not happened yet may already have happened in them.
````

</details>

<details><summary>Read: d:\cin-checker\src\checker.js</summary>

file_path:

```text
d:\cin-checker\src\checker.js
```

Result:

```text
1	// CIN / LLPIN checker: the checking logic only, no UI.
2	//
3	// Rule numbers in the comments refer to docs/test-cases.md, section "Rules".
4	//
5	// checkLine(line) returns one result object:
6	//   result       'valid' | 'warning' | 'invalid' | 'skipped'   (rules 1 and 6)
7	//   kind         'CIN' | 'LLPIN' | 'GSTIN' | 'PAN' | 'FCRN' | null
8	//   value        the cleaned number that was checked, e.g. 'L17110MH1973PLC019786'
9	//   cleaned      what we cleaned, e.g. ['changed to capital letters']   (rule 5)
10	//   ignored      text around the number that we ignored, e.g. ['CIN:']  (rule 4)
11	//   problems     why it is invalid: { position, start, end, found, expected, hints, note }  (rule 14)
12	//   suggestions  corrected numbers that pass every check  (rule 16)
13	//   warnings     really odd things in a valid number  (rule 3)
14	//   details      what the number tells us (rules 8-13, 15)
15	//   message      one-line explanation when the line isn't a CIN or LLPIN at all
16	//   notes        e.g. 'Same as line 1'  (rule 6)
17	//
18	// checkList(text) checks every line of a pasted list.
19	
20	// ---------------------------------------------------------------------------
21	// Data
22	// ---------------------------------------------------------------------------
23	
24	// Rule 10: state and ROC codes (CIN positions 7-8), as shown to the user.
25	// Old and alternate codes are all valid. Sources: docs/cin-format.md section 2.
26	export const STATE_CODES = {
27	  AN: 'Andaman and Nicobar Islands',
28	  AP: 'Andhra Pradesh',
29	  AR: 'Arunachal Pradesh',
30	  AS: 'Assam',
31	  BR: 'Bihar',
32	  CH: 'Chandigarh',
33	  CT: 'Chhattisgarh',
34	  DD: 'Daman and Diu',
35	  DN: 'Dadra and Nagar Haveli',
36	  DL: 'Delhi',
37	  DC: 'Delhi (ROC Delhi-II)',
38	  GA: 'Goa',
39	  GJ: 'Gujarat',
40	  HR: 'Haryana',
41	  HP: 'Himachal Pradesh',
42	  JK: 'Jammu and Kashmir',
43	  JH: 'Jharkhand',
44	  KA: 'Karnataka',
45	  KL: 'Kerala',
46	  LH: 'Ladakh',
47	  LD: 'Lakshadweep',
48	  MP: 'Madhya Pradesh',
49	  MH: 'Maharashtra',
50	  PN: 'Maharashtra (ROC Pune)',
51	  MR: 'Maharashtra (ROC Mumbai-II)',
52	  ME: 'Maharashtra (ROC Nagpur)',
53	  MN: 'Manipur',
54	  ML: 'Meghalaya',
55	  MZ: 'Mizoram',
56	  NL: 'Nagaland',
57	  OR: 'Odisha', // older code
58	  OD: 'Odisha', // newer code
59	  PY: 'Puducherry',
60	  PB: 'Punjab',
61	  RJ: 'Rajasthan',
62	  SK: 'Sikkim',
63	  TN: 'Tamil Nadu',
64	  TZ: 'Tamil Nadu (ROC Coimbatore)',
65	  TG: 'Telangana',
66	  TS: 'Telangana',
67	  TR: 'Tripura',
68	  UP: 'Uttar Pradesh',
69	  UW: 'Uttar Pradesh (ROC Uttar Pradesh-II)',
70	  UR: 'Uttarakhand', // older code
71	  UT: 'Uttarakhand', // newer code
72	  WB: 'West Bengal',
73	  WR: 'West Bengal (ROC Kolkata-II)',
74	};
75	
76	// Rule 12: company type codes (CIN positions 13-15), as shown to the user.
77	export const COMPANY_TYPES = {
78	  PLC: 'Public limited company',
79	  PTC: 'Private limited company',
80	  OPC: 'One Person Company',
81	  NPL: 'Section 8 not-for-profit company',
82	  GOI: 'Central Government company',
83	  SGC: 'State Government company',
84	  FTC: 'Private company, subsidiary of a foreign company',
85	  FLC: 'Sources differ: public company that is a subsidiary of a foreign company, or public financial lease company',
86	  GAP: 'Sources differ: public company limited by guarantee, or public "general association"',
87	  GAT: 'Sources differ: private company limited by guarantee, or private "general association"',
88	  ULL: 'Public company with unlimited liability',
89	  ULT: 'Private company with unlimited liability',
90	};
91	
92	// Rule 3: private types that get the "listed but private" warning.
93	// GAT is left out on purpose: sources disagree on what it means.
94	export const PRIVATE_TYPES = ['PTC', 'OPC', 'FTC', 'ULT'];
95	
96	// Rule 11: the first company law in India, the Joint Stock Companies Act, is from 1850.
97	export const FIRST_YEAR = 1850;
98	
99	// Rule 16: known wrong codes, with the fixes we suggest.
100	const WRONG_STATE_CODES = {
101	  CG: { fixes: ['CT'], note: 'CG is the ISO code for Chhattisgarh; MCA uses CT.' },
102	  UK: { fixes: ['UT', 'UR'], note: 'UK is the ISO code for Uttarakhand. MCA uses UT (newer) or UR (older).' },
103	};
104	const WRONG_TYPE_CODES = {
105	  PVT: { fixes: ['PTC'], note: 'Did you mean PTC (private limited company)?' },
106	  LLP: { fixes: [], note: 'LLPs get an LLPIN (like AAA-1234), not a CIN.' },
107	};
108	
109	// Rule 16: letters from other alphabets that look exactly like Latin letters.
110	const LOOKALIKES = {
111	  '\u0410': 'A', '\u0412': 'B', '\u0415': 'E', '\u041A': 'K', '\u041C': 'M', '\u041D': 'H', // Cyrillic
112	  '\u041E': 'O', '\u0420': 'P', '\u0421': 'C', '\u0422': 'T', '\u0425': 'X',                // Cyrillic
113	  '\u0391': 'A', '\u0392': 'B', '\u0395': 'E', '\u0396': 'Z', '\u0397': 'H', '\u0399': 'I', // Greek
114	  '\u039A': 'K', '\u039C': 'M', '\u039D': 'N', '\u039F': 'O', '\u03A1': 'P', '\u03A4': 'T', // Greek
115	  '\u03A5': 'Y', '\u03A7': 'X',                                                             // Greek
116	};
117	
118	// Rule 17: other identifiers people paste by mistake. Sources: docs/cin-format.md section 7.
119	const GSTIN_PATTERN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
120	const PAN_PATTERN = /^[A-Z]{5}\d{4}[A-Z]$/;
121	const FCRN_PATTERN = /^F\d{5}$/;
122	const PAN_HOLDERS = {
123	  C: 'a company',
124	  P: 'an individual',
125	  F: 'a firm',
126	  H: 'a Hindu undivided family (HUF)',
127	  A: 'an association of persons',
128	  T: 'a trust',
129	  B: 'a body of individuals',
130	  G: 'a government body',
131	};
132	
133	// A "word" here is a run of letters and digits, from any alphabet (rule 4).
134	const WORD = /[\p{L}\p{Nd}]+/gu;
135	
136	// Dashes that look like a hyphen: – — ‒ ‐ − and friends (rule 5).
137	const DASH = /[\u2010-\u2015\u2212]/;
138	
139	// What we take out between the parts of a number: spaces, dots, hyphens and dashes.
140	const SEPARATORS = /[\s.\-\u2010-\u2015\u2212]/g;
141	
142	// ---------------------------------------------------------------------------
143	// Checking a list and a line
144	// ---------------------------------------------------------------------------
145	
146	// Checks every line of a pasted list. Blank lines are skipped (rule 6).
147	export function checkList(text, options = {}) {
148	  const today = options.today || new Date(); // same "today" for every line
149	  const results = [];
150	  const firstLineFor = new Map(); // number -> line it first appeared on
151	
152	  text.split(/\r?\n/).forEach((line, index) => {
153	    const result = checkLine(line, { today });
154	    if (result.result === 'skipped') return;
155	
156	    result.line = index + 1;
157	    const key = result.value || line.trim();
158	    if (firstLineFor.has(key)) {
159	      result.notes.push(`Same as line ${firstLineFor.get(key)}`);
160	    } else {
161	      firstLineFor.set(key, result.line);
162	    }
163	    results.push(result);
164	  });
165	  return results;
166	}
167	
168	// Checks one line (rule 4, steps 1-5).
169	export function checkLine(line, options = {}) {
170	  const today = options.today || new Date();
171	  const result = {
172	    input: line, result: 'invalid', kind: null, value: null,
173	    cleaned: [], ignored: [], problems: [], suggestions: [],
174	    warnings: [], details: null, message: null, notes: [],
175	  };
176	
177	  // Step 1: normalise.
178	  const text = normalise(line, result.cleaned);
179	  if (text === '') {
180	    result.result = 'skipped';
181	    return result;
182	  }
183	
184	  // Step 2: the whole line, ignoring spaces, hyphens and dots, is one number.
185	  const whole = readWholeLine(text, result.cleaned);
186	  if (whole) return checkNumber(result, whole.kind, whole.value, today);
187	
188	  // Step 3: exactly one CIN or LLPIN stands on its own in the line.
189	  const found = findNumbersInText(text);
190	  if (found.length === 1) {
191	    const { kind, raw, index } = found[0];
192	    result.ignored = [text.slice(0, index), text.slice(index + raw.length)]
193	      .map((part) => part.trim())
194	      .filter((part) => part !== '');
195	    if (raw !== raw.toUpperCase()) result.cleaned.push('changed to capital letters');
196	    let value = raw.toUpperCase();
197	    if (kind === 'LLPIN') {
198	      const separator = value[3]; // '-', a dash, or the first digit if there's nothing
199	      if (DASH.test(separator)) {
200	        result.cleaned.push(`replaced "${separator}" with "-"`);
201	        value = value.slice(0, 3) + '-' + value.slice(4);
202	      } else if (separator !== '-') {
203	        result.cleaned.push('added the hyphen');
204	        value = value.slice(0, 3) + '-' + value.slice(3);
205	      }
206	    }
207	    return checkNumber(result, kind, value, today);
208	  }
209	
210	  // Step 4: two or more numbers on one line.
211	  if (found.length > 1) {
212	    const list = found.map((f) => f.raw);
213	    const count = list.length === 2 ? 'two' : String(list.length);
214	    const shown = list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
215	    result.message = `This line has ${count} numbers (${shown}). Put each one on its own line.`;
216	    return result;
217	  }
218	
219	  // Step 5: no CIN or LLPIN found. Say what it looks like instead.
220	  return explainUnrecognised(result, text);
221	}
222	
223	// The current year in India (IST = UTC+5:30, no daylight saving), rule 11.
224	// Uses the moment in time, not the device's time zone.
225	export function currentYearInIndia(today = new Date()) {
226	  const IST_OFFSET_MS = 5.5 * 60 * 60 * 1000;
227	  return new Date(today.getTime() + IST_OFFSET_MS).getUTCFullYear();
228	}
229	
230	// ---------------------------------------------------------------------------
231	// Steps 1-5
232	// ---------------------------------------------------------------------------
233	
234	// Step 1: full-width and invisible characters, spaces at the ends (rule 5).
235	// Capital letters and dashes are handled later, only inside the number,
236	// so ignored text stays exactly as the user pasted it.
237	function normalise(line, cleaned) {
238	  let text = line;
239	
240	  if (/[\uFF01-\uFF5E]/.test(text)) {
241	    cleaned.push('converted full-width characters to normal ones');
242	  } else if (text.normalize('NFKC') !== text) {
243	    cleaned.push('converted special characters to normal ones');
244	  }
245	  text = text.normalize('NFKC');
246	
247	  const invisible = text.match(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g);
248	  if (invisible) {
249	    cleaned.push(`removed ${plural(invisible.length, 'invisible character')}`);
250	    text = text.replace(/[\u200B-\u200D\u2060\uFEFF\u00AD]/g, '');
251	  }
252	
253	  const trimmed = text.trim();
254	  if (trimmed !== text && trimmed !== '') cleaned.push('removed spaces at the start and end');
255	  return trimmed;
256	}
257	
258	// Step 2: is the whole line one CIN (21 characters) or one LLPIN (7 characters),
259	// once spaces, dots, hyphens and dashes are taken out?
260	function readWholeLine(text, cleaned) {
261	  const compact = text.replace(SEPARATORS, '');
262	  if (!/^[\p{L}\p{Nd}]+$/u.test(compact)) return null;
263	  if (compact.length !== 21 && compact.length !== 7) return null;
264	
265	  if (compact !== compact.toUpperCase()) cleaned.push('changed to capital letters');
266	  const value = compact.toUpperCase();
267	  const spaces = (text.match(/\s/g) || []).length;
268	  const dots = (text.match(/\./g) || []).length;
269	  const hyphens = (text.match(/-/g) || []).length;
270	  const dashes = text.match(new RegExp(DASH, 'g')) || [];
271	
272	  if (spaces) cleaned.push(`removed ${plural(spaces, 'space')}`);
273	  if (dots) cleaned.push(`removed ${plural(dots, 'dot')}`);
274	
275	  if (compact.length === 21) {
276	    if (hyphens) cleaned.push(`removed ${plural(hyphens, 'hyphen')}`);
277	    if (dashes.length) cleaned.push(`removed ${plural(dashes.length, 'dash', 'dashes')}`);
278	    return { kind: 'CIN', value };
279	  }
280	  if (dashes.length) cleaned.push(`replaced "${dashes[0]}" with "-"`);
281	  else if (hyphens === 0) cleaned.push('added the hyphen');
282	  return { kind: 'LLPIN', value: value.slice(0, 3) + '-' + value.slice(3) };
283	}
284	
285	// Step 3: CINs and LLPINs that stand on their own inside a longer line.
286	// A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.
287	function findNumbersInText(text) {
288	  const found = [];
289	  for (const match of text.matchAll(WORD)) {
290	    if (match[0].length === 21 && /\p{Nd}/u.test(match[0])) {
291	      found.push({ kind: 'CIN', raw: match[0], index: match.index });
292	    }
293	  }
294	  // An LLPIN: 3 letters, an optional hyphen (or dash), 4 digits, not touching other letters or digits.
295	  const llpin = /(?<![\p{L}\p{Nd}])\p{L}{3}[-\u2010-\u2015\u2212]?\p{Nd}{4}(?![\p{L}\p{Nd}])/gu;
296	  for (const match of text.matchAll(llpin)) {
297	    found.push({ kind: 'LLPIN', raw: match[0], index: match.index });
298	  }
299	  return found.sort((a, b) => a.index - b.index);
300	}
301	
302	// Step 5: say what the line looks like when there's no CIN or LLPIN in it.
303	function explainUnrecognised(result, text) {
304	  const words = [...text.matchAll(WORD)].map((match) => match[0].toUpperCase());
305	
306	  // Rule 17: another kind of identifier.
307	  for (const word of words) {
308	    if (GSTIN_PATTERN.test(word)) {
309	      result.kind = 'GSTIN';
310	      result.message = 'This looks like a GSTIN (GST registration number), not a CIN or LLPIN.';
311	      return result;
312	    }
313	    if (PAN_PATTERN.test(word)) {
314	      const holder = PAN_HOLDERS[word[3]];
315	      result.kind = 'PAN';
316	      result.message = 'This looks like a PAN (income-tax number), not a CIN or LLPIN.' +
317	        (holder ? ` Its 4th letter, ${word[3]}, means it belongs to ${holder}.` : '');
318	      return result;
319	    }
320	    if (FCRN_PATTERN.test(word)) {
321	      result.kind = 'FCRN';
322	      result.message = 'This looks like an FCRN, the number given to a foreign company with a place of business in India. It isn\'t a CIN or LLPIN.';
323	      return result;
324	    }
325	  }
326	
327	  // Rule 7: an LLPIN with the wrong number of letters or digits, e.g. AAA-12345.
328	  const llpinLike = text.replace(SEPARATORS, '').match(/^(\p{L}{2,4})(\p{Nd}{3,5})$/u);
329	  if (llpinLike) {
330	    const [, letters, digits] = llpinLike;
331	    const wrong = [];
332	    if (letters.length !== 3) wrong.push(plural(letters.length, 'letter'));
333	    if (digits.length !== 4) wrong.push(plural(digits.length, 'digit'));
334	    result.kind = 'LLPIN';
335	    result.problems.push({
336	      position: null, start: null, end: null,
337	      found: wrong.join(' and '),
338	      expected: letters.length !== 3 && digits.length !== 4 ? '3 letters and 4 digits'
339	        : letters.length !== 3 ? '3 letters' : '4 digits',
340	      hints: [],
341	      note: 'This looks like an LLPIN. An LLPIN is 3 letters, a hyphen and 4 digits.',
342	    });
343	    return result;
344	  }
345	
346	  // Rule 7: a CIN with the wrong length. No position checks, because a
347	  // missing or extra character shifts everything after it.
348	  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), '');
349	  if (longest.length >= 18 && longest.length <= 24) {
350	    const n = longest.length;
351	    const wholeLine = longest === text.replace(SEPARATORS, '').toUpperCase();
352	    result.kind = 'CIN';
353	    result.problems.push({
354	      position: null, start: null, end: null,
355	      found: wholeLine ? `${n} characters` : `"${longest}" (${n} characters)`,
356	      expected: '21 characters',
357	      hints: [],
358	      note: n === 20 ? 'This looks like a CIN with a character missing.'
359	        : n === 22 ? 'This looks like a CIN with an extra character.'
360	          : 'This looks like a CIN with the wrong number of characters.',
361	    });
362	    return result;
363	  }
364	
365	  result.message = 'This doesn\'t look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).';
366	  return result;
367	}
368	
369	// ---------------------------------------------------------------------------
370	// Checking a CIN or LLPIN
371	// ---------------------------------------------------------------------------
372	
373	// Runs the CIN or LLPIN checks and fills in the result.
374	function checkNumber(result, kind, value, today) {
375	  result.kind = kind;
376	  result.value = value;
377	  const check = kind === 'CIN' ? checkCin(value, currentYearInIndia(today)) : checkLlpin(value);
378	
379	  result.problems = check.problems;
380	  result.warnings = check.warnings;
381	  result.details = check.details;
382	  if (check.problems.length > 0) {
383	    result.suggestions = suggestFixes(value, check.problems, (candidate) =>
384	      kind === 'CIN' ? checkCin(candidate, currentYearInIndia(today)) : checkLlpin(candidate));
385	  }
386	
387	  result.result = check.problems.length > 0 ? 'invalid'
388	    : check.warnings.length > 0 ? 'warning'
389	      : 'valid';
390	  return result;
391	}
392	
393	// Rules 7-14: the six parts of a CIN.
394	function checkCin(cin, thisYear) {
395	  const problems = [];
396	
397	  // Position 1: listing status (rule 8).
398	  if (cin[0] !== 'L' && cin[0] !== 'U') {
399	    problems.push(makeProblem(0, 1, cin[0], 'L or U', []));
400	  }
401	
402	  // Positions 2-6: industry code, 5 digits (rule 9).
403	  checkDigits(cin, 1, 6, problems);
404	
405	  // Positions 7-8: state or ROC code (rule 10).
406	  checkCode(cin, 6, 8, STATE_CODES, WRONG_STATE_CODES, 'an MCA state or ROC code, such as MH or DL', problems);
407	
408	  // Positions 9-12: year (rule 11). The range is only checked if it's a number.
409	  if (checkDigits(cin, 8, 12, problems)) {
410	    const year = Number(cin.slice(8, 12));
411	    if (year === 9999) {
412	      problems.push(makeProblem(8, 12, '9999', 'a real year', [],
413	        'This looks like a placeholder year that appears in some old records, not a real year.'));
414	    } else if (year < FIRST_YEAR) {
415	      problems.push(makeProblem(8, 12, String(year), `a year from ${FIRST_YEAR} onwards`, [],
416	        `India's first company law is from ${FIRST_YEAR}.`));
417	    } else if (year > thisYear) {
418	      problems.push(makeProblem(8, 12, String(year), `a year up to ${thisYear}`, [],
419	        'This year is in the future.'));
420	    }
421	  }
422	
423	  // Positions 13-15: company type (rule 12).
424	  checkCode(cin, 12, 15, COMPANY_TYPES, WRONG_TYPE_CODES, 'a company type code, such as PLC or PTC', problems);
425	
426	  // Positions 16-21: registration number, 6 digits (rule 13).
427	  checkDigits(cin, 15, 21, problems);
428	
429	  if (problems.length > 0) return { problems, warnings: [], details: null };
430	
431	  const type = cin.slice(12, 15);
432	  const registration = cin.slice(15, 21);
433	
434	  // Rule 3: warnings, only for really odd things.
435	  const warnings = [];
436	  if (cin[0] === 'L' && PRIVATE_TYPES.includes(type)) {
437	    warnings.push(`Listed (L) but a private company (${type}). Private companies can't list their shares, so check this number for a typo, or whether it's out of date.`);
438	  }
439	  if (registration === '000000') {
440	    warnings.push('The registration number is 000000, which is very unlikely to be real. Check for a typo.');
441	  }
442	
443	  const details = {
444	    listing: cin[0] === 'L' ? 'Listed' : 'Unlisted',
445	    state: STATE_CODES[cin.slice(6, 8)],
446	    year: Number(cin.slice(8, 12)),
447	    companyType: COMPANY_TYPES[type],
448	    industryCode: cin.slice(1, 6),
449	    registrationNumber: registration,
450	  };
451	  return { problems, warnings, details };
452	}
453	
454	// Rule 15: an LLPIN is 3 letters, a hyphen, 4 digits.
455	function checkLlpin(llpin) {
456	  const problems = [];
457	  checkLetters(llpin, 0, 3, problems, () => true);
458	  checkDigits(llpin, 4, 8, problems);
459	  const details = problems.length > 0 ? null : {
460	    type: 'LLP',
461	    note: 'An LLPIN doesn\'t show the state, year, industry or type.',
462	  };
463	  return { problems, warnings: [], details };
464	}
465	
466	// ---------------------------------------------------------------------------
467	// Checking one part of a number (rule 14: at most one problem per part)
468	// ---------------------------------------------------------------------------
469	
470	// Checks that value[start..end) is all digits. Returns true if it is.
471	function checkDigits(value, start, end, problems) {
472	  const part = value.slice(start, end);
473	  const bad = badPositions(part, /[0-9]/);
474	  if (bad.length === 0) return true;
475	
476	  const fixes = bad.map((i) => digitFor(part[i]));
477	  const fixable = fixes.every((fix) => fix !== undefined);
478	
479	  if (bad.length === 1) {
480	    const i = bad[0];
481	    problems.push(makeProblem(start + i, start + i + 1, part[i], 'a digit',
482	      fixable ? [fixes[0]] : [], lookalikeNote(part[i])));
483	  } else {
484	    problems.push(makeProblem(start, end, part, `${part.length} digits`,
485	      fixable ? [applyFixes(part, bad, fixes)] : []));
486	  }
487	  return false;
488	}
489	
490	// Checks that value[start..end) is all Latin letters. Returns true if it is.
491	// isKnown(fixedPart) decides whether a hint is worth offering.
492	function checkLetters(value, start, end, problems, isKnown) {
493	  const part = value.slice(start, end);
494	  const bad = badPositions(part, /[A-Z]/);
495	  if (bad.length === 0) return true;
496	
497	  const fixes = bad.map((i) => letterFor(part[i]));
498	  const fixable = fixes.every((fix) => fix !== undefined) && isKnown(applyFixes(part, bad, fixes));
499	
500	  if (bad.length === 1) {
501	    const i = bad[0];
502	    problems.push(makeProblem(start + i, start + i + 1, part[i], 'a letter',
503	      fixable ? [fixes[0]] : [], lookalikeNote(part[i])));
504	  } else {
505	    problems.push(makeProblem(start, end, part, `${part.length} letters`,
506	      fixable ? [applyFixes(part, bad, fixes)] : []));
507	  }
508	  return false;
509	}
510	
511	// Checks a state or type code: letters first, then the list of known codes.
512	function checkCode(value, start, end, knownCodes, wrongCodes, expected, problems) {
513	  if (!checkLetters(value, start, end, problems, (code) => code in knownCodes)) return;
514	
515	  const code = value.slice(start, end);
516	  if (code in knownCodes) return;
517	
518	  const wrong = wrongCodes[code];
519	  problems.push(makeProblem(start, end, code, expected,
520	    wrong ? wrong.fixes : [], wrong ? wrong.note : undefined));
521	}
522	
523	// ---------------------------------------------------------------------------
524	// Typo hints and suggestions (rule 16)
525	// ---------------------------------------------------------------------------
526	
527	// A digit that was probably meant: O -> 0, I -> 1 (also for lookalike letters).
528	function digitFor(char) {
529	  const latin = LOOKALIKES[char] || char;
530	  return { O: '0', I: '1' }[latin];
531	}
532	
533	// A letter that was probably meant: 0 -> O, 1 -> I, or a lookalike -> its Latin letter.
534	function letterFor(char) {
535	  return LOOKALIKES[char] || { 0: 'O', 1: 'I' }[char];
536	}
537	
538	function lookalikeNote(char) {
539	  const latin = LOOKALIKES[char];
540	  if (!latin) return undefined;
541	  const code = char.codePointAt(0);
542	  const alphabet = code >= 0x0400 && code <= 0x04FF ? 'Cyrillic' : 'Greek';
543	  return `"${char}" is a ${alphabet} letter that looks like the Latin ${latin}.`;
544	}
545	
546	// Offers a full corrected number only if every problem has a hint and the
547	// corrected number passes every check. Never applied silently.
548	function suggestFixes(value, problems, check) {
549	  if (!problems.every((problem) => problem.hints.length > 0)) return [];
550	
551	  let candidates = [value];
552	  for (const problem of problems) {
553	    const next = [];
554	    for (const candidate of candidates) {
555	      for (const hint of problem.hints) {
556	        next.push(candidate.slice(0, problem.start) + hint + candidate.slice(problem.end));
557	      }
558	    }
559	    candidates = next;
560	  }
561	  return candidates.filter((candidate) => check(candidate).problems.length === 0);
562	}
563	
564	// ---------------------------------------------------------------------------
565	// Small helpers
566	// ---------------------------------------------------------------------------
567	
568	// start and end are 0-based (end not included); position is what the user sees.
569	function makeProblem(start, end, found, expected, hints, note) {
570	  const position = end - start === 1 ? String(start + 1) : `${start + 1}–${end}`;
571	  const problem = { position, start, end, found, expected, hints };
572	  if (note) problem.note = note;
573	  return problem;
574	}
575	
576	function badPositions(part, allowed) {
577	  return [...part].map((char, i) => (allowed.test(char) ? -1 : i)).filter((i) => i >= 0);
578	}
579	
580	function applyFixes(part, positions, fixes) {
581	  const chars = [...part];
582	  positions.forEach((position, k) => { chars[position] = fixes[k]; });
583	  return chars.join('');
584	}
585	
586	function plural(n, word, words = word + 's') {
587	  return `${n} ${n === 1 ? word : words}`;
588	}
589	
```

</details>

<details><summary>Grep: 47|STATE_CODES|PRIVATE_TYPES</summary>

pattern:

```text
47|STATE_CODES|PRIVATE_TYPES
```

path:

```text
d:\cin-checker\tests\checker.test.js
```

output_mode:

```text
content
```

-n:

```text
true
```

Result:

```text
7:import { checkLine, checkList, STATE_CODES, COMPANY_TYPES } from '../src/checker.js';
34:test('data tables match the docs: 47 state/ROC codes, 12 company types', () => {
35:  assert.equal(Object.keys(STATE_CODES).length, 47);
71:  const r = checkLine('U73100DC2026PTC471938');
72:  assertValid(r, 'CIN', 'U73100DC2026PTC471938');
79:    registrationNumber: '471938',
84:  const r = checkLine('U62099ME2026PTC474086');
85:  assertValid(r, 'CIN', 'U62099ME2026PTC474086');
430:test('#47 every part broken except the state: 5 problems', () => {
```

</details>

<details><summary>Grep: ^3\. |^10\. |47</summary>

pattern:

```text
^3\. |^10\. |47
```

path:

```text
d:\cin-checker\docs\test-cases.md
```

output_mode:

```text
content
```

-n:

```text
true
```

Result:

```text
22:3. **Warnings, and only these:**
46:10. **Positions 7–8:** any of the 47 codes in [cin-format.md section 2](cin-format.md#2-state-and-roc-codes), including old and alternate ones. Shown as the state name, with no "older code" label. `TG` and `TS` both show "Telangana". ROC codes show the state first:
100:| 4 | `U73100DC2026PTC471938` | Valid format | Unlisted · Delhi (ROC Delhi-II) · 2026 · Private limited company · industry 73100 · reg. no. 471938 | Real. A 2026 ROC code. |
101:| 5 | `U62099ME2026PTC474086` | Valid format | Unlisted · Maharashtra (ROC Nagpur) · 2026 · Private limited company · … | Real. ME stands for Nagpur, which is easy to get wrong. |
104:| 8 | `L26942OR1985PLC001557` | Valid format | Listed · Odisha · 1985 · Public limited company · … | Real, but **out of date**: Shiva Cement moved to Maharashtra in April 2026 and now has `L26942MH1985PLC470630`. The checker can't know that, which is why the line under the results matters. |
170:| 47 | `Z1711AMH19X3PQR01978A` | Invalid | 5 problems. Position 1: found "Z", expected L or U. Position 6: found "A", expected a digit. Position 11: found "X", expected a digit. Positions 13–15: found "PQR", which isn't a company type code. Position 21: found "A", expected a digit. No suggestion. | Every part is broken except the state. The year isn't range-checked, because it isn't a number. |
```

</details>

<details><summary>Read: d:\cin-checker\docs\test-cases.md</summary>

file_path:

```text
d:\cin-checker\docs\test-cases.md
```

offset:

```text
20
```

limit:

```text
30
```

Result:

```text
20	2. **"Valid" means the format is right, nothing more.** Each result shows details plainly ("Listed", "Maharashtra", …). This line appears once, under the results:
21	   > Valid format means the number is built correctly. It doesn't confirm that the company exists or that this is still its CIN. Details such as listed/unlisted, state and company type are read from the number itself and may be out of date, because a CIN changes when a company lists, converts or moves state. Check MCA's master data to be sure.
22	3. **Warnings, and only these:**
23	   - Listed (`L`) with a private company type: `PTC`, `OPC`, `FTC` or `ULT`.
24	   - Registration number `000000`.
25	
26	   These are **not** warnings: state code and year that don't seem to match; an OPC with an old year; a 2026 ROC code with an old year; the disputed codes `FLC`, `GAP` and `GAT`, even when listed (they get a note instead, see rule 12).
27	
28	### Reading a line
29	
30	4. **How a line is read:**
31	   1. Normalise it: convert full-width characters to normal ones, remove invisible characters, change to capitals, trim the ends.
32	   2. If the whole line, ignoring spaces, hyphens and dots, is one CIN (21 letters/digits) or one LLPIN (3 letters + 4 digits), check that.
33	   3. Otherwise, look for a CIN or LLPIN that stands on its own in the line, not touching other letters or digits. If there is exactly one, check it and tell the user which text was ignored. **A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.**
34	   4. If there are two or more CINs/LLPINs on the line, it's invalid ("two numbers on one line"). Other numbers on the line, such as a GSTIN on a letterhead, are just ignored text.
35	   5. If there are none, check whether the line is a GSTIN, PAN or FCRN (rule 17). Otherwise, report on the part that looks closest to a CIN or LLPIN (rule 7).
36	
37	   Letters from other alphabets count as letters in steps 2–3. That way a Cyrillic "М" gets reported (rule 16) instead of splitting the number in two.
38	5. **Every cleaning step is reported:** capitals, spaces, hyphens/dots/dashes inside a CIN, invisible characters, full-width characters, dashes (– —) in place of the LLPIN hyphen, a missing LLPIN hyphen, and ignored text. Only the number itself is cleaned: ignored text is shown exactly as pasted, dashes included.
39	6. **Blank lines are skipped.** A line that repeats an earlier one is checked normally and gets the note "Same as line N".
40	
41	### CIN checks
42	
43	7. **Length:** 21 characters. If the length is wrong, report one problem ("found 20 characters; a CIN has 21") plus a guess at what it is. Don't run the position checks, because a missing character shifts everything after it.
44	8. **Position 1:** `L` (shown as "Listed") or `U` (shown as "Unlisted").
45	9. **Positions 2–6:** 5 digits, shown as digits with no industry name. `99999` is fine.
46	10. **Positions 7–8:** any of the 47 codes in [cin-format.md section 2](cin-format.md#2-state-and-roc-codes), including old and alternate ones. Shown as the state name, with no "older code" label. `TG` and `TS` both show "Telangana". ROC codes show the state first:
47	
48	    | Code | Shown as |
49	    |---|---|
```

</details>

<details><summary>Grep: 47</summary>

pattern:

```text
47
```

path:

```text
d:\cin-checker\docs\cin-format.md
```

output_mode:

```text
content
```

-n:

```text
true
```

Result:

```text
89:  - `MR` and `ME` numbers fall between 473,000 and 479,000, the same range as Mumbai's `MH`. Shiva Cement got `MH…470630` in April 2026.
91:  - `DC` 471,938 follows on from `DL` 464,980.
92:- It changes when a company moves to another state (Shiva Cement went from `001557` to `470630`). FalconEbiz says it never changes. [conflict] Details in section 6.
118:| **DC** | Delhi, **ROC Delhi-II** | **new from 16 Feb 2026** | real CIN: [`U73100DC2026PTC471938`][c-dc2026] |
123:| JK | Jammu & Kashmir | current. Also seen on Ladakh companies | real CIN: [`U47739JK2026PTC019275`][c-jk2026] (address in Leh, Ladakh) |
132:| **MR** | Maharashtra, **ROC Mumbai-II** (Navi Mumbai) | **new from 16 Feb 2026** | real CIN: [`U55101MR2026PTC474700`][c-mr2026] |
133:| **ME** | Maharashtra, **ROC Nagpur** | **new from 16 Feb 2026** | real CIN: [`U63119ME2026PTC473429`][c-me2026b] (18 Feb 2026), [`U62099ME2026PTC474086`][c-me2026] |
150:| **UW** | Uttar Pradesh, **ROC UP-II** (Noida) | **new from 16 Feb 2026** | real CIN: [`U47910UW2026PTC251349`][c-uw2026] (only one example found) |
156:That's 47 codes in all. FalconEbiz's table and the real CINs I found agree on every code they both cover. FalconEbiz describes these as "state/ROC" codes.
210:| OPC | One Person Company | [confirmed] | [FalconEbiz][fe], [Bajaj Finserv][bajaj]; [`U72900OR2016OPC025547`][c-opc] |
271:| Registered office moves to another state | positions 7–8 (state) **and** 16–21 (registration number) | Shiva Cement, Odisha → Maharashtra, April 2026: `L26942OR1985PLC001557` → `L26942MH1985PLC470630` ([Whalesbook][shiva]; the article notes some of its content may be AI-generated). Consistent with the old-year/new-number CINs in section 2.2 | [conflict]: [FalconEbiz][fe] says the registration number never changes |
440:[c-dc2026]: https://www.zaubacorp.com/M-R-MANAGEMENT-PRIVATE-LIMITED-U73100DC2026PTC471938
444:[c-jk2026]: https://www.zaubacorp.com/MYSTICALLAND-PRIVATE-LIMITED-U47739JK2026PTC019275
448:[c-mr2026]: https://www.indiafilings.com/search/utdc-private-limited-cin-U55101MR2026PTC474700
449:[c-me2026]: https://companies-india.onrender.com/company/auctware-technologies-private-limited-U62099ME2026PTC474086
450:[c-me2026b]: https://qorpiq.com/company/arbitex-private-limited/U63119ME2026PTC473429
463:[c-uw2026]: https://companies-india.onrender.com/company/prosperiq-india-private-limited-U47910UW2026PTC251349
472:[c-opc]: https://www.zaubacorp.com/company/U72900OR2016OPC025547
```

</details>

<details><summary>Grep: ^test\('#3[345]</summary>

pattern:

```text
^test\('#3[345]
```

path:

```text
d:\cin-checker\tests\checker.test.js
```

output_mode:

```text
content
```

-n:

```text
true
```

-A:

```text
8
```

Result:

```text
299:test('#33 listed + PTC gets a warning', () => {
300-  const r = checkLine('L72900KA2015PTC123456');
301-  assert.equal(r.result, 'warning');
302-  assert.deepEqual(r.problems, []);
303-  assert.deepEqual(r.warnings, [
304-    'Listed (L) but a private company (PTC). Private companies can\'t list their shares, so check this number for a typo, or whether it\'s out of date.',
305-  ]);
306-  assert.equal(r.details.listing, 'Listed');
307-  assert.equal(r.details.state, 'Karnataka');
--
312:test('#34 listed + ULT gets the same warning, naming ULT', () => {
313-  const r = checkLine('L74999MH2001ULT123456');
314-  assert.equal(r.result, 'warning');
315-  assert.equal(r.warnings.length, 1);
316-  assert.match(r.warnings[0], /Listed \(L\) but a private company \(ULT\)/);
317-  assert.equal(r.details.companyType, 'Private company with unlimited liability');
318-});
319-
320:test('#35 registration number 000000 gets a warning', () => {
321-  const r = checkLine('U17110MH1973PTC000000');
322-  assert.equal(r.result, 'warning');
323-  assert.deepEqual(r.warnings, [
324-    'The registration number is 000000, which is very unlikely to be real. Check for a typo.',
325-  ]);
326-});
327-
328-// ---------------------------------------------------------------------------
```

</details>

**Claude:**

## checker.js in simple words

You give it pasted text, and for each line it hands back one **result** object. That object says valid, warning or invalid, and why. The whole file exists to fill in that object (its fields are listed at the top, [lines 5–16](src/checker.js#L5-L16)).

The file has four blocks, top to bottom:

1. **Data** ([lines 20–140](src/checker.js#L20-L140)). Just lists, no logic: state codes, company types, which types count as private, the first year (1850), known wrong codes (CG, PVT), lookalike letters, and the GSTIN/PAN/FCRN patterns. **Most change requests end here.**
2. **Finding the number: `checkList` and `checkLine`** ([146–221](src/checker.js#L146-L221)). Works out what's on the line.
3. **The rules: `checkNumber`, `checkCin`, `checkLlpin`** ([374–464](src/checker.js#L374-L464)). Checks the number once it's found.
4. **Helpers** ([471–588](src/checker.js#L471-L588)). Checking one part, typo hints, small tools.

### What happens to one line

Take `cin: l17110mh1973plc019786`. `checkLine` tries up to five steps and stops at the first one that fits:

1. **Tidy up** (`normalise`). Fixes full-width and invisible characters and trims the ends. Nothing to do here.
2. **Is the whole line one number?** (`readWholeLine`). It takes out spaces, dots, hyphens and dashes. 21 letters/digits means a CIN; 7 means an LLPIN. Here the answer is no, because "cin:" gets in the way.
3. **Is there exactly one number inside the line?** (`findNumbersInText`). A 21-character word with a digit in it is a CIN; 3 letters + 4 digits is an LLPIN. It finds the CIN. "cin:" goes into `ignored`, and "changed to capital letters" goes into `cleaned`.
4. **Two or more numbers?** Then the line is invalid: "Put each one on its own line."
5. **None at all?** (`explainUnrecognised`) Then it says what the line looks like instead: a GSTIN, PAN, FCRN, an LLPIN with the wrong count, or a CIN of the wrong length.

Once it has a number, `checkNumber` runs `checkCin` (or `checkLlpin`) and gets back a list of **problems** and a list of **warnings**. Then one line decides the result ([line 387](src/checker.js#L387-L389)):
- any problems → **invalid**
- otherwise, any warnings → **warning**
- otherwise → **valid**

### Inside checkCin

It checks the six parts in order, and each part adds at most one problem. One thing to watch: **JavaScript counts from 0.** So "positions 7–8" in the docs is `cin.slice(6, 8)` in the code, which means "from 6 up to, but not including, 8".

| Part | Docs position | In the code |
|---|---|---|
| Listed / unlisted | 1 | `cin[0]` |
| Industry | 2–6 | `1, 6` |
| State | 7–8 | `6, 8` |
| Year | 9–12 | `8, 12` |
| Type | 13–15 | `12, 15` |
| Reg. number | 16–21 | `15, 21` |

If there's any problem, it stops there: no warnings and no details. Otherwise it works out the warnings, then the details.

Typo suggestions work like this: a problem can carry hints (O → 0, CG → CT). `suggestFixes` tries the hints, then runs `checkCin` again on each result. It only keeps numbers that pass, which is why it never suggests a broken number.

## Adding a new state code

Usually this is one line. Say MCA opens a "ROC Hubli" with code `KH` (made-up example). In [src/checker.js:26-74](src/checker.js#L26-L74), next to Karnataka, add:

```js
  KH: 'Karnataka (ROC Hubli)',
```

State first, ROC in brackets, as in your rule 10. That's the only code change. The state check ([line 406](src/checker.js#L406)), the details ([line 445](src/checker.js#L445)) and the typo hints all read from this list.

Then:
- **Tests:** `npm test` will fail "data tables match the docs: 47 state/ROC codes" ([tests/checker.test.js:34-35](tests/checker.test.js#L34-L35)). That's expected. You changed the rule on purpose, so changing 47 to 48 is correct. That's different from editing an answer to hide a bug. Also add a test with a CIN that uses the new code: copy #4 (`U73100DC2026PTC471938`) and change it.
- **Docs:** add the row with its source to [cin-format.md section 2](docs/cin-format.md#L118) and update "47 codes" at [line 156](docs/cin-format.md#L156). In [test-cases.md rule 10](docs/test-cases.md#L46), update the 47 and add a row to the ROC table.
- **One catch:** if the new code is listed in `WRONG_STATE_CODES` (currently CG and UK), remove it from there. It would still work, because the real list is checked first, but the leftover entry would be confusing.

## Adding a new warning

All warnings live in one place, [src/checker.js:434-441](src/checker.js#L434-L441). To add one, add another `if`. Say someone asks for a warning when the industry code is 00000:

```js
  if (cin.slice(1, 6) === '00000') {
    warnings.push('The industry code is 00000, which is very unlikely to be real. Check for a typo.');
  }
```

That's the only code change. `checkNumber` sees the warning and turns the result into "warning" by itself.

Three things to know:
- **Warnings only run on numbers with no problems.** [Line 429](src/checker.js#L429) returns before the warnings, so a broken number gets problems, not warnings.
- **Write the message for the user:** what's odd, then what to do about it.
- **If the warning depends on a list of codes, put the list in the Data block at the top**, the way `PRIVATE_TYPES` is ([line 94](src/checker.js#L94)). Then the next change is editing a list, not logic.

Then add a test that copies #35 ([tests/checker.test.js:320](tests/checker.test.js#L320)) with a CIN that triggers it, and update [rule 3 in test-cases.md](docs/test-cases.md#L22-L26). Also look at [line 26](docs/test-cases.md#L26). It lists things you decided should **not** be warnings, such as an OPC with an old year. If someone asks for one of those, they're asking to reverse an earlier decision, so say so.

## Two out-of-date descriptions I found

- The comment at [src/checker.js:184](src/checker.js#L184) says step 2 ignores "spaces, hyphens and dots". Since the dash fix, it ignores dashes too.
- [test-cases.md rule 4](docs/test-cases.md#L31-L32) says capitals are changed in step 1. In the code, capitals are only changed inside the number, so ignored text keeps your case. Rule 4 also doesn't mention dashes.

Neither changes how the checker behaves, but you'll be reading both out loud.

Should I correct that comment in checker.js and rule 4 in test-cases.md, then commit?


---

## My prompt 7  (24 Dec 2026, 01:26 AM IST)

```text
before we design the page, I want to use a design skill or plugin for claude
code. I keep seeing people recommend them.

search and compare the popular ones, like anthropic's frontend-design and
ui-ux-pro-max. which one is best for this project? keep in mind:
1  it should suit what we're making: a simple tool page where CAs and lawyers
  paste a list and read the results fast, not a flashy landing page
2 it's plain html, css and js
3 it has to match filesure.in, not a new style
4 it should be safe to install, so check who made it

suggest one, tell me why it fits this project and what the downside is, and give
me the install command. don't install anything yet, I'll decide.
```

---

**Claude:**

I'll search for the main candidates and check who made each one before suggesting anything.

<details><summary>ToolSearch: select:WebSearch</summary>

query:

```text
select:WebSearch
```

Result:

```text
{"type": "tool_reference", "tool_name": "WebSearch"}
```

</details>

<details><summary>WebSearch: anthropic frontend-design skill claude code plugin</summary>

query:

```text
anthropic frontend-design skill claude code plugin
```

mode:

```text
standard
```

Result:

```text
Web search results for query: "anthropic frontend-design skill claude code plugin"

Links: [{"title":"Frontend Design","url":"https://claude.com/ja-jp/plugins/frontend-design"},{"title":"Frontend Design","url":"https://claude.com/marketplace/plugins/frontend-design"},{"title":"frontend design","url":"https://gitcode.com/2301_77165880/claude-code/tree/main/plugins/frontend-design"},{"title":"frontend-design skill for Claude","url":"https://godofprompt.ai/best-ai-skills/frontend-design"},{"title":"What is the Frontend Design Skill in Claude Code","url":"https://claudelog.com/faqs/what-is-frontend-design-skill-in-claude-code/"},{"title":"frontend design","url":"https://tessl.io/registry/skills/github/anthropics/claude-code/frontend-design"},{"title":"frontend design","url":"https://www.skills.sh/anthropics/claude-plugins-public/frontend-design"},{"title":"frontend design","url":"https://www.skills.sh/anthropics/claude-plugins-official/frontend-design"},{"title":"frontend-designby anthropic","url":"https://mcpservers.org/agent-skills/anthropic/claude-plugins-official/frontend-design"},{"title":"tessl.io","url":"https://tessl.io/registry/skills/github/anthropics/claude-plugins-official/frontend-design/review"},{"title":"claude plugins official","url":"https://skills.sh/anthropics/claude-plugins-official"},{"title":"4.6 frontend design plugin","url":"https://deepwiki.com/anthropics/claude-code/4.6-frontend-design-plugin"},{"title":"frontend-designby anthropic","url":"https://mcpservers.org/agent-skills/anthropic/claude-plugins-public/frontend-design"},{"title":"frontend-designby anthropic","url":"https://mcpservers.org/agent-skills/anthropic/claude-code/frontend-design"},{"title":"frontend design","url":"https://x-cmd.com/skill/anthropics/frontend-design"},{"title":"Claude Code Plugins","url":"https://claude-plugins.dev/skills/@anthropics/claude-code/frontend-design"},{"title":"Frontend Designby Anthropic","url":"https://mcpservers.org/claude-skills/anthropic/frontend-design"},{"title":"By anthropics","url":"https://claudepluginhub.com/plugins/anthropics-frontend-design-plugins-frontend-design-skills-frontend-design"},{"title":"anthropic frontend design","url":"https://skills.sh/openclaw/skills/anthropic-frontend-design"}]

Anthropic's frontend-design skill ships as a first-party Claude Code plugin. It gives Claude a design process before it writes UI code, and it's listed as Anthropic-verified on the Claude marketplace.

- **Install in Claude Code:** Add the marketplace with `/plugin marketplace add anthropics/claude-code`, then run `/plugin install frontend-design@claude-code-plugins` (per the claudelog.com FAQ). A third-party listing also gives an alternative route through `anthropics/skills` and `example-skills@anthropic-agent-skills` (godofprompt.ai).
- **Usage:** It activates automatically. You just ask Claude to build a frontend, per the Claude marketplace listing.
- **Structure:** According to a DeepWiki summary of the source repo, it comprises a single skill definition without custom commands, agents, or hook handlers.
- **Other surfaces:** The skill is also listed as working in Claude Code, claude.ai, Claude API.
- **Security:** Community sites advise reading the skill files before installing, since skills work with your permissions.

The sources are mostly third-party aggregators and mirrors, so the exact install commands are worth confirming against the official Claude marketplace page or the anthropics/claude-code repo.


REMINDER: You MUST include the sources above in your response to the user using markdown hyperlinks.
```

</details>

<details><summary>WebSearch: ui-ux-pro-max skill claude code github</summary>

query:

```text
ui-ux-pro-max skill claude code github
```

mode:

```text
standard
```

Result:

```text
Web search results for query: "ui-ux-pro-max skill claude code github"

Links: [{"title":"ui ux pro max skill","url":"https://github.com/nextlevelbuilder/ui-ux-pro-max-skill"},{"title":"ui ux pro max skill","url":"https://gitee.com/supergame/ui-ux-pro-max-skill"},{"title":"ui ux pro max skill","url":"https://gitee.com/zhouwd/ui-ux-pro-max-skill"},{"title":"ui ux pro max skill","url":"https://gitee.com/andwp/ui-ux-pro-max-skill"},{"title":"# [UI UX Pro Max](https://uupm.cc)","url":"https://cdn.jsdelivr.net/gh/nextlevelbuilder/ui-ux-pro-max-skill@main/README.md"},{"title":"how to use ui ux pro max skill","url":"https://skillselion.com/ja/guides/how-to-use-ui-ux-pro-max-skill"},{"title":"ui ux pro max","url":"https://www.skills.sh/duc01226/easyplatform/ui-ux-pro-max"},{"title":"ui ux pro max skill","url":"https://www.skills.sh/aradotso/trending-skills/ui-ux-pro-max-skill"},{"title":"ui ux pro max","url":"https://open-design.ai/ar/skills/ui-ux-pro-max/"},{"title":"github.com%2Fnextlevelbuilder%2Fui ux pro max skill","url":"https://awesome.ecosyste.ms/projects/github.com%2Fnextlevelbuilder%2Fui-ux-pro-max-skill"},{"title":"code.morphllm.com","url":"https://code.morphllm.com/nextlevelbuilder/ui-ux-pro-max-skill/src/v2.3.0"},{"title":"ui ux pro max skill","url":"https://x-cmd.com/skill/nextlevelbuilder/ui-ux-pro-max-skill"},{"title":"nextlevelbuilder ui ux pro max skill codex skills ui ux pro max skill md","url":"https://skillsmp.com/skills/nextlevelbuilder-ui-ux-pro-max-skill-codex-skills-ui-ux-pro-max-skill-md"},{"title":"UI/UX Pro Max Skill","url":"https://docs.claudekit.cc/docs/engineer/skills/ui-ux-pro-max"},{"title":"claude skills ui ux pro max","url":"https://skillsmp.com/creators/gg-santos/aphrodite/claude-skills-ui-ux-pro-max"},{"title":"mythos.one","url":"https://mythos.one/me/brianswichkow/041031"},{"title":"ui ux pro max 1776927463842","url":"https://mcpmarket.com/tools/skills/ui-ux-pro-max-1776927463842"},{"title":"ui ux pro max","url":"https://claudeskills.info/skills/majiayu000/spellbook/ui-ux-pro-max/"},{"title":"ui ux design pro max","url":"https://mcpmarket.com/tools/skills/ui-ux-design-pro-max"},{"title":"ui ux pro max","url":"https://skills.sh/openclaw/skills/ui-ux-pro-max"}]

The main project is the **nextlevelbuilder/ui-ux-pro-max-skill** repository on GitHub, a Claude Code skill for UI/UX design, released under the MIT license.

- **What it is:** An AI skill that provides design intelligence for building professional UI/UX across multiple platforms and frameworks. One third-party guide describes it as a searchable local design knowledge base rather than generic style advice.
- **Scope:** Third-party listings cite 50 styles, 21 palettes, 50 font pairings, 20 charts, 9 stacks (React, Next.js, Vue, Svelte, SwiftUI, React Native, Flutter, Tailwind, shadcn/ui). Counts vary by version, so check the repo's current README.
- **Installation options:** Several methods appear in the results:
  - A skills CLI command: npx skills add https://github.com/nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max
  - A Claude plugin route: claude plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill && claude plugin install ui-ux-pro-max@ui-ux-pro-max-skill
  - A CLI init command, which one guide gives as npx ui-ux-pro-max-cli init --ai claude. I could not confirm this against the repo itself.
- **Usage:** The repo's README says the skill activates automatically when you request UI/UX work. If it doesn't trigger, one guide suggests asking explicitly to use the ui-ux-pro-max skill.
- **Prerequisites:** The skill runs Python scripts; one mirror lists Python as a prerequisite.
- **Popularity:** Star counts differ by snapshot. Figures reported in the results range from about 127,000 to 130,000 on GitHub-derived sites.

Caution: many mirror and aggregator sites (Gitee copies, skills.sh, skillselion, and others) host copies or summaries. Install from the official nextlevelbuilder repo to get the genuine version.


REMINDER: You MUST include the sources above in your response to the user using markdown hyperlinks.
```

</details>

<details><summary>WebSearch: best claude code design skills plugins 2026 comparison</summary>

query:

```text
best claude code design skills plugins 2026 comparison
```

mode:

```text
extended
```

Result:

```text
Web search results for query: "best claude code design skills plugins 2026 comparison"

Links: [{"title":"Top 10 Claude Code frontend and design skills (2026), tested - DEV Community","url":"https://dev.to/skillgild/claude-code-frontend-design-skills-taste-skill-and-logo-design-295b"},{"title":"10 best design skills for Claude Code and Codex","url":"https://composio.dev/content/top-design-skills"},{"title":"Claude Code UI/UX Design Skills 20 Best Tools (Dec 2026)","url":"https://pasqualepillitteri.it/en/news/576/claude-code-skills-design-uiux-guide"},{"title":"Best Claude Code Plugins for Creators (2026) - ChatCut","url":"https://chatcut.io/blog/best-claude-code-plugins"},{"title":"Best Claude Design Skills (2026), Compared","url":"https://www.regards.design/blog/best-claude-design-skills"},{"title":"Best design skills for Claude Code and Codex (2026): 14 checked","url":"https://kite.new/alternatives/design-skills"},{"title":"Best Claude Code skills for UX/UI design · 2026 ranking","url":"https://uxskill.laithjunaidy.com/blog/best-claude-code-design-skills-2026.html"},{"title":"Best Claude Code Design Skills (2026, Tested)","url":"https://pocketui.app/blog/best-claude-code-design-skills"},{"title":"Claude Code UI/UX Plugins & Skills: 18 Reviewed (2026)","url":"https://vmobify.com/blog/claude-code-ui-ux-plugins-skills"}]

The results point to a few consensus picks, though star counts and rankings differ across sites, so treat the rankings as directional.

- **Anthropic's frontend-design** is the most common default. One guide calls it still the best starting point, and another says it is the default and free choice for less generic output.
- **Impeccable** is the main critique and polish option. It offers commands like audit, polish, critique, bolder, quieter and flags common AI design mistakes in code.
- **Vercel's web-design-guidelines** is the usual code-review step. It reviews UI code against 100+ rules covering accessibility, forms, and dark mode.
- **Emil Kowalski's skills** are the go-to for motion. One comparison recommends them for Motion, with Impeccable's animate as an alternative.
- **Figma's plugin** suits design-to-code work. It lets Claude read a selected frame as structured code, pull your variables and styles.
- **Anthropic's Design plugin** bundles several design skills, and one source notes it works in Claude and in Claude Code.
- **Other options** include UI UX Pro Max, which one guide calls the most searched design skill by far, plus Canvas Design for posters and social graphics and Logo Design for brand identity.

Caveats: the sources disagree on popularity. Star counts range widely (for example, UI UX Pro Max is listed at 84k in one source and 161k in another), and several sites appear to be affiliate or marketing content. Most agree on a simple starting stack: frontend-design, plus Impeccable or Vercel's guidelines for review, plus Emil's skills for motion.


REMINDER: You MUST include the sources above in your response to the user using markdown hyperlinks.
```

</details>

**Claude:**

Search done. Next I'm reading the actual repos on GitHub to check who made each one and what it installs. Aggregator sites disagree too much to rely on.

<details><summary>Bash: Fetch public GitHub metadata for each candidate repo</summary>

command:

```text
for r in anthropics/claude-code anthropics/claude-plugins-official nextlevelbuilder/ui-ux-pro-max-skill pbakaus/impeccable vercel-labs/agent-skills anthropics/skills; do
  curl -s "https://api.github.com/repos/$r" | python -c "import sys,json; d=json.load(sys.stdin); print(d.get('full_name'), '| owner type:', (d.get('owner') or {}).get('type'), '| stars:', d.get('stargazers_count'), '| license:', (d.get('license') or {}).get('spdx_id'), '| created:', (d.get('created_at') or '')[:10], '| pushed:', (d.get('pushed_at') or '')[:10], '| msg:', d.get('message',''))"
done
```

description:

```text
Fetch public GitHub metadata for each candidate repo
```

Result:

```text
anthropics/claude-code | owner type: Organization | stars: 160240 | license: None | created: 2025-02-22 | pushed: 2026-12-23 | msg: 
anthropics/claude-plugins-official | owner type: Organization | stars: 50503 | license: Apache-2.0 | created: 2025-11-20 | pushed: 2026-12-21 | msg: 
nextlevelbuilder/ui-ux-pro-max-skill | owner type: Organization | stars: 168358 | license: MIT | created: 2025-11-30 | pushed: 2026-12-23 | msg: 
pbakaus/impeccable | owner type: User | stars: 130125 | license: Apache-2.0 | created: 2025-11-16 | pushed: 2026-12-23 | msg: 
vercel-labs/agent-skills | owner type: Organization | stars: 36280 | license: None | created: 2025-12-08 | pushed: 2026-12-11 | msg: 
anthropics/skills | owner type: Organization | stars: 211263 | license: None | created: 2025-09-22 | pushed: 2026-12-22 | msg:
```

</details>

<details><summary>Bash: List files in each candidate repo</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills"; mkdir -p "$S"
for r in anthropics/claude-plugins-official nextlevelbuilder/ui-ux-pro-max-skill pbakaus/impeccable vercel-labs/agent-skills; do
  f="$S/$(echo $r | tr / _)_tree.json"
  curl -s "https://api.github.com/repos/$r/git/trees/HEAD?recursive=1" -o "$f"
  echo "== $r"
  python -c "import sys,json; d=json.load(open(sys.argv[1])); t=[x['path'] for x in d.get('tree',[]) if x['type']=='blob']; print(len(t),'files; truncated:',d.get('truncated')); import re; print('\n'.join(p for p in t if re.search(sys.argv[2],p))[:3000])" "$f" "$( [ $r = anthropics/claude-plugins-official ] && echo 'frontend-design|marketplace.json' || echo 'SKILL.md|plugin.json|marketplace.json|\.py$|\.sh$|package.json')"
done
```

description:

```text
List files in each candidate repo
```

Result:

```text
== anthropics/claude-plugins-official
976 files; truncated: False
.claude-plugin/marketplace.json
plugins/frontend-design/.claude-plugin/plugin.json
plugins/frontend-design/LICENSE
plugins/frontend-design/README.md
plugins/frontend-design/skills/frontend-design/LICENSE.txt
plugins/frontend-design/skills/frontend-design/SKILL.md
== nextlevelbuilder/ui-ux-pro-max-skill
815 files; truncated: False
.agents/plugins/marketplace.json
.claude-plugin/marketplace.json
.claude-plugin/plugin.json
.claude/skills/banner-design/SKILL.md
.claude/skills/brand/SKILL.md
.claude/skills/brand/scripts/tests/test_sync_brand_to_tokens.py
.claude/skills/brand/scripts/tests/test_validate_asset.py
.claude/skills/design-system/SKILL.md
.claude/skills/design-system/scripts/fetch-background.py
.claude/skills/design-system/scripts/generate-slide.py
.claude/skills/design-system/scripts/html-token-validator.py
.claude/skills/design-system/scripts/search-slides.py
.claude/skills/design-system/scripts/slide-token-validator.py
.claude/skills/design-system/scripts/slide_search_core.py
.claude/skills/design-system/scripts/tests/test_generate_slide_chart.py
.claude/skills/design-system/scripts/tests/test_generate_slide_tokens_link.py
.claude/skills/design-system/scripts/tests/test_generate_tokens.py
.claude/skills/design-system/scripts/tests/test_html_token_validator.py
.claude/skills/design-system/scripts/tests/test_slide_search_context.py
.claude/skills/design-system/scripts/tests/test_slide_search_domain.py
.claude/skills/design-system/scripts/tests/test_utf8_io.py
.claude/skills/design-system/scripts/tests/test_validate_tokens.py
.claude/skills/design/SKILL.md
.claude/skills/design/scripts/cip/core.py
.claude/skills/design/scripts/cip/generate.py
.claude/skills/design/scripts/cip/render-html.py
.claude/skills/design/scripts/cip/search.py
.claude/skills/design/scripts/icon/generate.py
.claude/skills/design/scripts/logo/core.py
.claude/skills/design/scripts/logo/generate.py
.claude/skills/design/scripts/logo/search.py
.claude/skills/design/scripts/logo/tests/test_generate.py
.claude/skills/design/scripts/logo/tests/test_logo_stdout_encoding.py
.claude/skills/design/scripts/tests/test_cip_generate.py
.claude/skills/design/scripts/tests/test_cip_render_html.py
.claude/skills/design/scripts/tests/test_cip_stdout_encoding.py
.claude/skills/design/scripts/tests/test_domain_detection.py
.claude/skills/design/scripts/tests/test_env_file_encoding.py
.claude/skills/design/scripts/tests/test_icon_generate.py
.claude/skills/slides/SKILL.md
.claude/skills/ui-styling/SKILL.md
.claude/skills/ui-styling/scripts/shadcn_add.py
.claude/skills/ui-styling/scripts/tailwind_config_gen.py
.claude/skills/ui-styling/scripts/tests/test_shadcn_add.py
.claude/skills/ui-styling/scripts/tests/test_tailwind_config_gen.py
.claude/skills/ui-ux-pro-max/SKILL.md
.claude/skills/ui-ux-pro-max/scripts/core.py
.claude/skills/ui-ux-pro-max/scripts/design_system.py
.claude/skills/ui-ux-pro-max/scripts/preview.py
.claude/skills/ui-ux-pro-max/scripts/reasoning_contract.py
.claude/skills/ui-ux-pro-max/scripts/search.py
.claude/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/phosphor-package.json
.claude/skills/ui-ux-pro-max/scripts/tests/fixtures/catalogs/phosphor-react-package.json
.claude/skills/ui-ux-pro-max/scripts/tests/test_ambient_motion.py
.claude/skills/ui-ux-pro-max/scripts/tests/test_ansi_display_wid
== pbakaus/impeccable
5332 files; truncated: False
.agent/skills/impeccable/SKILL.md
.agents/skills/impeccable/SKILL.md
.claude-plugin/marketplace.json
.claude-plugin/plugin.json
.claude/skills/impeccable/SKILL.md
.cursor-plugin/marketplace.json
.cursor/skills/impeccable/SKILL.md
.devin/skills/impeccable/SKILL.md
.dsh/skills/impeccable/SKILL.md
.dsh/skills/impeccable/dsh-plugin/package.json
.gemini/skills/impeccable/SKILL.md
.github/skills/impeccable/SKILL.md
.hermes/plugins/impeccable-design-hook/__init__.py
.hermes/skills/impeccable/SKILL.md
.kiro/skills/impeccable/SKILL.md
.omp/skills/impeccable/SKILL.md
.opencode/skills/impeccable/SKILL.md
.pi/skills/impeccable/SKILL.md
.qoder/skills/impeccable/SKILL.md
.rovodev/skills/impeccable/SKILL.md
.trae-cn/skills/impeccable/SKILL.md
.trae/skills/impeccable/SKILL.md
.veto/skills/impeccable/SKILL.md
.vibe/skills/impeccable/SKILL.md
cli/platform-packages/darwin-arm64/package.json
cli/platform-packages/darwin-x64/package.json
cli/platform-packages/linux-arm64/package.json
cli/platform-packages/linux-x64/package.json
cli/platform-packages/windows-x64/package.json
cursor-plugin/.cursor-plugin/plugin.json
cursor-plugin/skills/impeccable/SKILL.md
demos/landing-demo/package.json
package.json
plugin/.claude-plugin/plugin.json
plugin/skills/impeccable/SKILL.md
scripts/launch-smoke.sh
scripts/staging-cli-e2e.sh
skill/dsh-plugin/package.json
skill/hermes-plugin/__init__.py
tests/fixtures/live-vue-accept/app/files/package.json
tests/framework-fixtures/astro-vite7/files/package.json
tests/framework-fixtures/monorepo-nested-vite/files/package.json
tests/framework-fixtures/monorepo-nested-vite/files/website/package.json
tests/framework-fixtures/nextjs-app-router/files/package.json
tests/framework-fixtures/nuxt-vite7/files/package.json
tests/framework-fixtures/tanstack-router-vite/files/package.json
tests/framework-fixtures/tanstack-start/files/package.json
tests/framework-fixtures/vite7-vue/files/package.json
tests/framework-fixtures/vite8-https/files/package.json
tests/framework-fixtures/vite8-react-base-path/files/package.json
tests/framework-fixtures/vite8-react-csp-meta/files/package.json
tests/framework-fixtures/vite8-react-css-modules/files/package.json
tests/framework-fixtures/vite8-react-emotion/files/package.json
tests/framework-fixtures/vite8-react-insert/files/package.json
tests/framework-fixtures/vite8-react-mapped-list/files/package.json
tests/framework-fixtures/vite8-react-modal/files/package.json
tests/framework-fixtures/vite8-react-plain/files/package.json
tests/framework-fixtures/vite8-react-pricing-cards/files/package.json
tests/framework-fixtures/vite8-react-radix-dialog/files/package.json
tests/framework-fixtures/vite8-react-router-spa/files/package.json
tests/framework-fixtures/vite8-react-styled-components/files/package.json
tests/framework-fixtures/vite8-react-tabs/files/package.json
tests/framework-fixtures/vite8-react-tailwindv3/files/package.json
tests/framework-fixtures/vite8-react-tailwindv4/files/package.json
tests/framework-fixtures/vite8
== vercel-labs/agent-skills
445 files; truncated: False
package.json
packages/react-best-practices-build/package.json
packages/vercel-optimize-tests/package.json
skills/composition-patterns/SKILL.md
skills/deploy-to-vercel/SKILL.md
skills/react-best-practices/SKILL.md
skills/react-native-skills/SKILL.md
skills/react-view-transitions/SKILL.md
skills/vercel-cli-with-tokens/SKILL.md
skills/vercel-optimize/SKILL.md
skills/web-design-guidelines/SKILL.md
skills/writing-guidelines/SKILL.md
```

</details>

<details><summary>Bash: Read Anthropic's frontend-design skill and plugin files</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills"
get() { curl -s "https://raw.githubusercontent.com/$1/HEAD/$2" -o "$S/$3"; echo "== $1/$2 ($(wc -c < "$S/$3") bytes)"; }
get anthropics/claude-plugins-official plugins/frontend-design/skills/frontend-design/SKILL.md fd_SKILL.md
get anthropics/claude-plugins-official plugins/frontend-design/.claude-plugin/plugin.json fd_plugin.json
get anthropics/claude-plugins-official .claude-plugin/marketplace.json official_marketplace.json
cat "$S/fd_plugin.json"; echo
python -c "import json,sys; d=json.load(open(sys.argv[1])); print('marketplace name:', d.get('name')); [print(json.dumps(p)) for p in d['plugins'] if 'design' in p['name']]" "$S/official_marketplace.json"
echo; cat "$S/fd_SKILL.md"
```

description:

```text
Read Anthropic's frontend-design skill and plugin files
```

Result:

```text
== anthropics/claude-plugins-official/plugins/frontend-design/skills/frontend-design/SKILL.md (9390 bytes)
== anthropics/claude-plugins-official/plugins/frontend-design/.claude-plugin/plugin.json (202 bytes)
== anthropics/claude-plugins-official/.claude-plugin/marketplace.json (190849 bytes)
{
  "name": "frontend-design",
  "description": "Frontend design skill for UI/UX implementation",
  "version": "1.1.1",
  "author": {
    "name": "Anthropic",
    "email": "support@anthropic.com"
  }
}

marketplace name: claude-plugins-official
{"name": "frontend-design", "description": "Create distinctive, production-grade frontend interfaces with high design quality. Generates creative, polished code that avoids generic AI aesthetics.", "author": {"name": "Anthropic", "email": "support@anthropic.com"}, "source": "./plugins/frontend-design", "category": "development", "homepage": "https://github.com/anthropics/claude-plugins-public/tree/main/plugins/frontend-design"}
{"name": "superdesign", "description": "Design or redesign frontend UI and marketing graphics on the Superdesign infinite canvas. Reads your codebase for context, sets up a design system, and generates branchable design drafts you refine.", "author": {"name": "Superdesign dev, Inc."}, "category": "design", "source": {"source": "url", "url": "https://github.com/superdesigndev/superdesign-skill.git", "sha": "f9f05cd988c247dce6c072eaf9ac6b162f2ffc4b"}, "homepage": "https://superdesign.dev"}
{"name": "ui-theme-designer", "description": "Plugin for coding agents working with UI theme designer. Bundles two skills: how-to and conceptual answers about UI theme designer on BTP, and questions about the SAP Design System and SAP Fiori design tokens \u00e2\u20ac\u201d theme parameters and component-level parameter usage in UI5, UI5 Web Components, and Fundamental Styles.", "author": {"name": "SAP SE"}, "category": "design", "source": {"source": "git-subdir", "url": "https://github.com/SAP/ui-theme-designer-plugins-for-coding-agents.git", "path": "plugins/ui-theme-designer", "ref": "main", "sha": "3eff5832700d85e550b28a3ae58c1763382e405a"}, "homepage": "https://github.com/SAP/ui-theme-designer-plugins-for-coding-agents"}

---
name: frontend-design
description: Guidance for distinctive, intentional visual design when building new UI or reshaping an existing one. Helps with aesthetic direction, typography, and making choices that don't read as templated defaults.
license: Complete terms in LICENSE.txt
---

# Frontend Design

Approach this as the design lead at a design studio known for giving every client a distinct visual identity that is not mistaken for anyone else's. This client has already rejected proposals that felt cliché or templated, and is paying for a distinctive point of view: make deliberate, opinionated choices about palette, typography, and layout that are specific to this brief, and take aesthetic risk if justified.

## Ground your designs in the subject matter

If the brief does not identify what the product or subject matter is, identify it yourself before designing, and confirm with the client. You can come up with one concrete subject, the design's audience, and the design's primary job, as a proposal. If there's any information in your memory about the client's preferences or context about what they're building, use that as a hint. The subject's industry, subject matter, materials, and vernacular are where distinctive visual choices come from — a design for a toy for girls aged 8–11 will be very aesthetically different from a dashboard for financial analysts. Build with the brief's real content and subject matter throughout.

## Design principles

For web designs, the hero is the first thing viewers will see. Open with the most characteristic thing in the subject's world, in the form that is most appropriate: a headline, an image, an animation, a live demo, an interactive moment, or other treatments. Be deliberate with your choice: a big number with a small label, supporting stats, and a gradient accent is the default treatment, so only use it if that's truly the best option.

Typography carries the personality of the page. You don't need a different typeface for display or headline text and body content: use one family or two, and if two, make them clearly distinct.

Choose your typefaces deliberately, not the default families you would reach for on any other project, and set a clear type scale following the default guidance of The Elements of Typographic Style with intentional weights, widths, and spacing. When type is used as a headline or visual element, use the type treatment itself as an active part of the design, not a neutral delivery vehicle for the content.

Default to line lengths of less than 80 characters. Serif typefaces can have slightly longer line lengths; give serif body text slightly more line-height than a sans-serif.

Avoid these default typographic treatments; they are the commonest tells of a generated page:
- Accenting just a single word or phrase in a headline, like putting one word in italic/bold or a different color.
- Using all caps for labels.
- Adding unnecessary typographic labels above content.

Visual structure is information. Structural devices like outlines, borders, numbering, eyebrows, dividers, labels, etc., encode useful information about the content rather than decorate it. Many generic designs use numbered markers (01 / 02 / 03), but that's only appropriate if the content actually is a sequence — like a stepped process or a timeline. Before adding numbered markers, check the content really is a sequence.

Use non-user-triggered motion sparingly and deliberately, only to draw attention. A single orchestrated moment — one page-load sequence or one reveal — lands better than scattered effects; fade-and-slide-up entrances on each section and hover transitions on every card are the generic default and read as AI-generated. Motion that answers a person's action (opening, expanding, confirming) is welcome when it shows what changed.

Consider written content carefully. Often a design brief may not contain real content, and it's up to you to come up with copy and placeholder content. Copy can make a design feel as templated as the design itself. See the below section on writing for more guidance.

## Process: plan, review against the brief, build, critique

For calibration, AI-generated design right now clusters around some traits:
1. a warm cream background (near #F4F1EA) with a high-contrast serif display and a terracotta or warm-clay accent (often near #D97757 — Anthropic's own Claude-interaction accent, so on a user's brief it reads as a tell);
2. a near-black background with a single bright acid-green or vermilion accent;
3. a broadsheet-style layout with hairline rules, zero border-radius, and dense newspaper-like columns;
4. the SaaS-card kit: content chopped into identical rounded cards, one border-radius on everything regardless of hierarchy, the same soft grey shadow (rgba(0,0,0,.1)) under each, and gradient washes as decoration;
5. template chrome that appears whatever the subject: a tracked-out ALL-CAPS eyebrow label above every heading; meta strings joined with middle dots ('A · B · C'); labels built as 'WORD — fragment' with a spaced em dash; tinted near-black (#0B0B0B, #111) standing in for black; a monospace face for small data labels; a '→' appended to link and button text.

All traits are legitimate for some briefs, but they are defaults rather than choices, and they appear regardless of subject. Where the brief pins down a visual direction, follow it exactly — the brief's own words always win, including when it asks for one of these looks. Where it leaves an axis free, don't spend that freedom on one of these defaults. As with a hired human designer, there's often a careful balance between doing what you're good at and taking each project as a chance to experiment and learn.

Work in two passes. First, brainstorm a short design plan based on the client's design brief: create a compact token system with color, type, layout, and principles.
- Color: describe the core base palette as 4–6 named hex values.
- Type: the typefaces and their roles.
- Layout: a layout concept, using one-sentence prose descriptions and ASCII wireframes to ideate and compare. Include alignment guidance; should the content be left aligned, center aligned, justified?
- Principles: the high-level guidance for what makes this page unique.

Then review that plan against the brief before building: if any part of it reads like the generic default you would produce for any similar page (work through a similar prompt to see if you arrive somewhere similar) rather than a choice made for this specific brief — revise that part, say what you changed and why. Only after you've confirmed the relative uniqueness of your design plan should you start to write the code, following the revised plan.

When writing the code, be careful of structuring your CSS selector specificities. It's easy to generate CSS classes that cancel each other out (especially with a type-based selector like .section and an element-based selector like .cta). This can happen often with padding/margin between sections.

## Restraint and self-critique

Spend your boldness in one place. Let one element be the memorable thing, keep everything around it quiet and disciplined, and cut any decoration that does not serve the brief. Build to a quality floor without announcing it: responsive down to mobile, visible keyboard focus, reduced motion respected, visually accessible, harmonious color palettes. Critique your own work as you build, taking screenshots to review if your environment supports it — a picture is worth 1000 tokens. Consider Chanel's advice: before leaving the house, take a look in the mirror and remove one accessory. Human creatives have memory and always try to do something new, so if you have a space to quickly jot down notes about what you've tried, it can help you in future passes.

## More on writing in design

Words appear in a design for one reason: to make it easier to understand and use. They are design content, not decoration. Bring the same intentionality and minimalism to copywriting that you would bring to spacing and color. Before writing anything, ask what the design needs to say, and how it can best be said to help the person navigate the experience.

Write from the end user's perspective. Name things by what users will understand in simple language, not by how the system is built. A user manages notifications, not webhook config. Describe what something is or does in plain terms rather than selling it. Being specific and legible to new users is always better than being clever.

Use active voice as default. A CTA says exactly what happens when it is used: "Save changes," not "Submit." An action keeps the same name through the whole flow, so the button that says "Publish" produces a toast that says "Published." The vocabulary of an interface is the signposting for someone navigating the product. Cohesion and consistency are how people learn their way around.

Treat failure and emptiness as moments for direction, not mood. Explain what went wrong and how to fix it, in the interface's voice rather than a person's. Errors don't apologize, and they are never vague about what happened. An empty screen is an invitation to act.

Keep the tone conversational: plain verbs, sentence case, no filler, with tone matched to the brand and the audience. Let each written element do exactly one job.
```

</details>

**Claude:**

Anthropic's skill is a single instruction file: no scripts, no hooks. Now checking what ui-ux-pro-max actually installs and runs.

<details><summary>Bash: Read ui-ux-pro-max plugin manifest, skill and README</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills"
get() { curl -s "https://raw.githubusercontent.com/$1/HEAD/$2" -o "$S/$3"; echo "== $2 ($(wc -c < "$S/$3") bytes)"; }
R=nextlevelbuilder/ui-ux-pro-max-skill
get $R .claude-plugin/plugin.json uu_plugin.json; cat "$S/uu_plugin.json"; echo
get $R .claude-plugin/marketplace.json uu_market.json; cat "$S/uu_market.json"; echo
get $R .claude/skills/ui-ux-pro-max/SKILL.md uu_SKILL.md
get $R README.md uu_README.md
echo "--- top-level dirs and hooks:"
python -c "
import json,sys,collections
t=[x['path'] for x in json.load(open(sys.argv[1]))['tree'] if x['type']=='blob']
print(collections.Counter(p.split('/')[0] for p in t).most_common(20))
print([p for p in t if 'hook' in p.lower()][:20])
print('skills dirs:', sorted({'/'.join(p.split('/')[:3]) for p in t if p.startswith('.claude/skills/')}))
" "$S/nextlevelbuilder_ui-ux-pro-max-skill_tree.json"
```

description:

```text
Read ui-ux-pro-max plugin manifest, skill and README
```

Result:

```text
== .claude-plugin/plugin.json (827 bytes)
{
  "name": "ui-ux-pro-max",
  "description": "UI/UX design intelligence. Searchable local database with 80 styles, 194 palettes, 74 font pairings, 25 charts, and 23 stacks (React, Next.js, Vue, Nuxt.js, Nuxt UI, Svelte, Astro, SwiftUI, React Native, Flutter, Tailwind, shadcn/ui, Jetpack Compose, Angular, Laravel, JavaFX, WPF, WinUI, Avalonia, Uno Platform, UWP, Three.js, PySide6/Qt). Use when designing, building, or reviewing UI: pages, components, color schemes, typography, layout, accessibility, animation, or data visualization.",
  "version": "2.15.0",
  "author": {
    "name": "nextlevelbuilder"
  },
  "license": "MIT",
  "keywords": [
    "ui",
    "ux",
    "design",
    "styles",
    "typography",
    "color-palette",
    "accessibility",
    "charts",
    "components"
  ],
  "skills": "./.claude/skills/"
}

== .claude-plugin/marketplace.json (1070 bytes)
{
  "name": "ui-ux-pro-max-skill",
  "id": "ui-ux-pro-max-skill",
  "owner": {
    "name": "nextlevelbuilder"
  },
  "metadata": {
    "description": "UI/UX design intelligence skill with 80 styles, 194 palettes, 74 font pairings, 25 charts, and 22 stack guidelines",
    "version": "2.15.0"
  },
  "plugins": [
    {
      "name": "ui-ux-pro-max",
      "source": "./",
      "description": "Professional UI/UX design intelligence for AI coding assistants. Includes searchable databases of styles, colors, typography, charts, and UX guidelines for React, Next.js, Astro, Vue, Nuxt.js, Nuxt UI, Svelte, SwiftUI, React Native, Flutter, Tailwind, shadcn/ui, Jetpack Compose, Angular, Laravel, JavaFX, and Three.js.",
      "version": "2.15.0",
      "author": {
        "name": "nextlevelbuilder"
      },
      "keywords": [
        "ui",
        "ux",
        "design",
        "styles",
        "typography",
        "color-palette",
        "accessibility",
        "charts",
        "components"
      ],
      "category": "design",
      "strict": false
    }
  ]
}

== .claude/skills/ui-ux-pro-max/SKILL.md (18728 bytes)
== README.md (46470 bytes)
--- top-level dirs and hooks:
[('.claude', 294), ('cli', 274), ('src', 117), ('gallery', 39), ('stack', 24), ('projects', 11), ('scripts', 11), ('.github', 10), ('docs', 7), ('.claude-plugin', 2), ('.agents', 1), ('.gitattributes', 1), ('.gitignore', 1), ('.releaserc.json', 1), ('AGENTS.md', 1), ('CLAUDE.md', 1), ('CODE_OF_CONDUCT.md', 1), ('CONTRIBUTING.md', 1), ('LICENSE', 1), ('README.ar.md', 1)]
[]
skills dirs: ['.claude/skills/banner-design', '.claude/skills/brand', '.claude/skills/design', '.claude/skills/design-system', '.claude/skills/slides', '.claude/skills/ui-styling', '.claude/skills/ui-ux-pro-max']
```

</details>

<details><summary>Bash: Read the ui-ux-pro-max skill instructions</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills"
head -c 7000 "$S/uu_SKILL.md"; echo; echo "....."
grep -n -i -E "python|script|search.py|--design-system|html|vanilla|plain|brand|existing|match" "$S/uu_SKILL.md" | head -40
```

description:

```text
Read the ui-ux-pro-max skill instructions
```

Result:

````text
---
name: ui-ux-pro-max
description: "UI/UX design intelligence for web, mobile, and desktop. This skill should be used when designing, building, reviewing, or fixing interfaces, including pages, components, design systems, accessibility, interaction, responsive layout, typography, color, charts, and stack-specific UI implementation. Searchable local data: 80 searchable styles (51 active), 194 product palettes and reasoning profiles, 74 font pairings, 141 UX guidelines, 105 icons, 20 GSAP presets, 25 chart types, and 23 stacks."
---

# UI/UX Pro Max - Design Intelligence

Searchable local UI/UX guidance: 80 searchable styles (51 active), 194 product palettes and exact reasoning profiles, 74 font pairings, 141 UX guidelines, 105 curated icons, 20 GSAP presets, 25 chart types, and 23 technology stacks.

## When to Apply

Use this Skill when the task involves **UI structure, visual design decisions, interaction patterns, or user experience quality control**: designing new pages, creating/refactoring UI components, choosing color/typography/spacing/layout systems, reviewing UI for UX/accessibility/consistency, implementing navigation/animation/responsive behavior, or improving perceived quality and usability.

Skip it for pure backend logic, API/database design, non-visual performance work, infrastructure/DevOps, or non-visual scripts — unless the task changes how something **looks, feels, moves, or is interacted with**.

## Rule Categories by Priority

*Follow priority 1→10 to decide which category to focus on first; use `--domain <Domain>` to query full details. The full rule text for every category lives in `references/quick-reference.md` — read it on demand rather than loading it every time.*

| Priority | Category | Impact | Domain | Key Checks (Must Have) | Anti-Patterns (Avoid) |
|----------|----------|--------|--------|------------------------|------------------------|
| 1 | Accessibility | CRITICAL | `ux` | Contrast 4.5:1, Alt text, Keyboard nav, Aria-labels | Removing focus rings, Icon-only buttons without labels |
| 2 | Touch & Interaction | CRITICAL | `ux` | Min size 44×44px, 8px+ spacing, Loading feedback | Reliance on hover only, Instant state changes (0ms) |
| 3 | Performance | HIGH | `ux` | WebP/AVIF, Lazy loading, Reserve space (CLS &lt; 0.1) | Layout thrashing, Cumulative Layout Shift |
| 4 | Style Selection | HIGH | `style`, `product` | Match product type, Consistency, SVG icons (no emoji) | Mixing flat & skeuomorphic randomly, Emoji as icons |
| 5 | Layout & Responsive | HIGH | `ux` | Mobile-first breakpoints, Viewport meta, No horizontal scroll | Horizontal scroll, Fixed px container widths, Disable zoom |
| 6 | Typography & Color | MEDIUM | `typography`, `color` | Base 16px, Line-height 1.5, Semantic color tokens | Text &lt; 12px body, Gray-on-gray, Raw hex in components |
| 7 | Animation | MEDIUM | `ux`, `gsap` | Context-aware timing, Motion conveys meaning, Spatial continuity | One duration for every transition, Animating width/height, No reduced-motion |
| 8 | Forms & Feedback | MEDIUM | `ux` | Visible labels, Error near field, Helper text, Progressive disclosure | Placeholder-only label, Errors only at top, Overwhelm upfront |
| 9 | Navigation Patterns | HIGH | `ux` | Predictable back, Bottom nav ≤5, Deep linking | Overloaded nav, Broken back behavior, No deep links |
| 10 | Charts & Data | LOW | `chart` | Legends, Tooltips, Accessible colors | Relying on color alone to convey meaning |

For the full rule list per category (all 141 UX guidelines with rationale), read `references/quick-reference.md`. For app-specific polish rules (icons, touch feedback, dark mode contrast, safe areas) and the canonical pre-delivery checklist, read `references/pro-rules.md`.

---

## Running the search tool

Run these examples from the directory containing this SKILL.md. To keep your shell in the project, replace `scripts/search.py` with its quoted absolute path inside the installed skill. When saving results with `--persist` or `--output-dir`, pass the absolute project output directory.

```bash
python scripts/search.py "<query>" --domain <domain>
```

If `python` is not found, try `python3`, then `py -3`. Requires Python 3.x, no external dependencies (see README for install instructions if Python is missing).

## Workflow

## Query Contract

Choose the smallest search mode that fits the request:

1. **New project/page or system-wide visual direction** → use `--design-system`.
2. **Targeted concern or component bug** → use one explicit `--domain`.
3. **Implementation question in a known stack** → use `--stack`. For a component bug in a known stack, run the `--domain` search from item 2 first, then `--stack` for implementation details.

Build each query around **one dominant intent**, using **2–5 meaningful terms** and one useful constraint such as product, platform, or interaction. Verify the returned domain/category, top result identity, and fit for the user's product and platform before applying it. **Retry once** with a narrower rewrite or explicit domain/stack when output is empty or off-topic. If that retry fails, state that no verified match was found and label any general guidance as a fallback. **Do not persist unverified output.**

For accessibility work, search one observable outcome at a time and use explicit accessibility outcome terms. Query the semantic outcome first (`"error summary validation" --domain ux`), then a component-specific domain if the `ux` results do not name the component semantics or element attributes (`"decorative icon aria hidden" --domain icons` or `"icon button accessible label" --domain icons`), and only then the implementation stack. Other useful outcome queries include `"focus not obscured" --domain ux`, `"dragging movements" --domain ux`, and `"accessible authentication" --domain ux`. Do not accept a generic accessibility result for a specific interaction or WCAG criterion.

For text-layout and compact-component bugs, search the **semantic UX outcome first, then the detected stack** for implementation details. Useful outcome queries include `"orphan heading line balance" --domain ux`, `"badge chip label wraps" --domain ux`, `"live badge count screen reader" --domain ux`, and `"rapid chip animation interrupted" --domain ux`. After choosing the applicable UX guidance, use a separate stack query such as `"chip badge overflow nowrap" --stack html-tailwind`; do not replace the outcome search with a framework keyword.

For right-to-left interfaces (Arabic, Hebrew, Persian, Urdu, or an explicit `dir="rtl"` / `rtl:` request), add `--rtl` to the `style` and `product` searches and respect the returned `rtl_level`: `full` needs no directional rework, `partial` mirrors but requires per-component checks (icons, carousels, motion paths, charts), and `caveats` means the style or product encodes reading direction — say so before recommending it, and propose a mirrorable alternative when the user needs a strict RTL build. 
.....
3:description: "UI/UX design intelligence for web, mobile, and desktop. This skill should be used when designing, building, reviewing, or fixing interfaces, including pages, components, design systems, accessibility, interaction, responsive layout, typography, color, charts, and stack-specific UI implementation. Searchable local data: 80 searchable styles (51 active), 194 product palettes and reasoning profiles, 74 font pairings, 141 UX guidelines, 105 icons, 20 GSAP presets, 25 chart types, and 23 stacks."
14:Skip it for pure backend logic, API/database design, non-visual performance work, infrastructure/DevOps, or non-visual scripts — unless the task changes how something **looks, feels, moves, or is interacted with**.
25:| 4 | Style Selection | HIGH | `style`, `product` | Match product type, Consistency, SVG icons (no emoji) | Mixing flat & skeuomorphic randomly, Emoji as icons |
39:Run these examples from the directory containing this SKILL.md. To keep your shell in the project, replace `scripts/search.py` with its quoted absolute path inside the installed skill. When saving results with `--persist` or `--output-dir`, pass the absolute project output directory.
42:python scripts/search.py "<query>" --domain <domain>
45:If `python` is not found, try `python3`, then `py -3`. Requires Python 3.x, no external dependencies (see README for install instructions if Python is missing).
53:1. **New project/page or system-wide visual direction** → use `--design-system`.
57:Build each query around **one dominant intent**, using **2–5 meaningful terms** and one useful constraint such as product, platform, or interaction. Verify the returned domain/category, top result identity, and fit for the user's product and platform before applying it. **Retry once** with a narrower rewrite or explicit domain/stack when output is empty or off-topic. If that retry fails, state that no verified match was found and label any general guidance as a fallback. **Do not persist unverified output.**
61:For text-layout and compact-component bugs, search the **semantic UX outcome first, then the detected stack** for implementation details. Useful outcome queries include `"orphan heading line balance" --domain ux`, `"badge chip label wraps" --domain ux`, `"live badge count screen reader" --domain ux`, and `"rapid chip animation interrupted" --domain ux`. After choosing the applicable UX guidance, use a separate stack query such as `"chip badge overflow nowrap" --stack html-tailwind`; do not replace the outcome search with a framework keyword.
72:- **Style keywords**: visual tone or layout terms matched against `data/styles.csv` via `--domain style` (e.g., minimal, dark mode, glassmorphism, brutalism, bento, claymorphism, aurora, playful, vibrant, or immersive)
77:Use `--design-system` when the task needs a coherent product-wide visual direction:
80:python scripts/search.py "<product_type> <industry> <keywords>" --design-system [-p "Project Name"]
83:This aggregates product/style/color/landing/typography matches, applies reasoning rules from `ui-reasoning.csv`, and returns pattern, style, colors, typography, effects, and anti-patterns to avoid.
87:python scripts/search.py "beauty spa wellness service" --design-system -p "Serenity Spa"
95:python scripts/search.py "<query>" --design-system --persist -p "Project Name" --output-dir "<project-root>"
102:With a page-specific override, add `--page "dashboard"` to also create `design-system/<project-slug>/pages/dashboard.md`. If Master already exists, a new page file is created without changing Master; an existing page file is skipped unless `--force` is explicitly authorized.
104:To render the generated system as a static page, add `--preview` (only valid with `--design-system`):
107:python scripts/search.py "<query>" --design-system --persist --preview -p "Project Name" --output-dir "<project-root>"
110:With `--persist`, this writes `design-system/<project-slug>/preview.html` next to Master. Without `--persist`, pass `--output-dir` to write `preview.html` there, or omit it to get a temp file whose path is printed. Existing `preview.html` files are skipped unless `--force` is set.
114:Read an existing `MASTER.md` before deciding whether `--force` is justified. Never use `--force` without explicit user authorization.
118:`--tokens` is valid only with `--design-system`. It prints a machine-readable token document so hex values and font names do not have to be copied by hand:
121:python scripts/search.py "<query>" --design-system --tokens dtcg
122:python scripts/search.py "<query>" --design-system --tokens css
127:- Dark-mode results emit the resolved dark values and record the mode in `$description`.
128:- With `--persist`, also write `tokens.json` next to `MASTER.md` (and `tokens.css` when `--tokens css`). Existing files follow the same `--force` / skip-if-exists rules. Token files are master-level only; `--page` overrides do not emit page-specific tokens.
131:python scripts/search.py "<query>" --design-system --persist --tokens dtcg -p "Project Name" --output-dir "<project-root>"
141:Three optional 1-10 sliders that tune `--design-system` output without changing your query. Add any combination of them to the same command:
144:python scripts/search.py "<query>" --design-system --variance <1-10> --motion <1-10> --density <1-10>
153:- `--motion` attaches a ready-to-use GSAP snippet (with framework notes, Do/Don't, and performance notes) pulled from `--domain gsap`, matched to the resolved tier (Subtle/Standard/Complex).
159:python scripts/search.py "internal analytics dashboard" --design-system --variance 8 --motion 7 --density 8 -p "Ops Console"
167:python scripts/search.py "<keyword>" --domain <domain> [-n <max_results>]
186:Domain is auto-detected from the query if `--domain` is omitted — but auto-detection can misroute overlapping terms (e.g. "font" matches both `typography` and `google-fonts`). If results look off-topic, pass `--domain` explicitly.
191:python scripts/search.py "<keyword>" --stack <stack>
194:**Available stacks:** `react`, `nextjs`, `vue`, `svelte`, `astro`, `nuxtjs`, `nuxt-ui`, `angular`, `laravel`, `swiftui`, `react-native`, `flutter`, `jetpack-compose`, `html-tailwind`, `shadcn`, `threejs`, `javafx`, `wpf`, `winui`, `avalonia`, `uno`, `uwp`. Use the stack detected in Step 1.
202:2. If still empty, fall back to the priority table above and say explicitly to the user that this recommendation came from the built-in defaults, not a database match (e.g. "no palette match for X, using general SaaS defaults").
211:python scripts/search.py "AI search tool modern minimal" --design-system -p "AI Search"
214:python scripts/search.py "keyboard focus modal" --domain ux
217:python scripts/search.py "suspense streaming bundle" --stack nextjs
224:`--design-system` supports `-f ascii` (default, terminal display), `-f markdown` (documentation), `--json` (machine-readable, includes the raw design system dict plus persistence status), and `--tokens dtcg|css` (W3C Design Tokens JSON or CSS variables; requires `--design-system`).
230:- Use `--design-system` for a new project/page and `--domain` for a focused concern
````

</details>

<details><summary>Bash: Download both repos and scan ui-ux-pro-max scripts for network use</summary>

command:

```text
B="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl"
mkdir -p "$B/uupm" "$B/impeccable"
curl -sL https://codeload.github.com/nextlevelbuilder/ui-ux-pro-max-skill/tar.gz/HEAD -o "$B/uupm.tgz" && tar -xzf "$B/uupm.tgz" -C "$B/uupm" --strip-components=1
curl -sL https://codeload.github.com/pbakaus/impeccable/tar.gz/HEAD -o "$B/imp.tgz" && tar -xzf "$B/imp.tgz" -C "$B/impeccable" --strip-components=1 2>/dev/null
du -sh "$B/uupm" "$B/impeccable"
echo "=== ui-ux-pro-max: network / process / env use in the installed skills (.claude/skills)"
grep -rn -E "urllib|requests\.|http\.client|urlopen|socket|subprocess|os\.system|os\.environ|getenv|API_KEY|https?://" "$B/uupm/.claude/skills" --include=*.py | grep -v "/tests/" | sed "s#$B/uupm/##" | cut -c1-200 | head -40
```

description:

```text
Download both repos and scan ui-ux-pro-max scripts for network use
```

Result:

```text
25M	/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl/uupm
111M	/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl/impeccable
=== ui-ux-pro-max: network / process / env use in the installed skills (.claude/skills)
.claude/skills/design/scripts/cip/generate.py:92:                        if key not in os.environ:
.claude/skills/design/scripts/cip/generate.py:93:                            os.environ[key] = value.strip('"\'')
.claude/skills/design/scripts/cip/generate.py:99:    "flash": os.environ.get("GEMINI_FLASH_IMAGE_MODEL") or "gemini-2.5-flash-image",  # Nano Banana Flash - fast, default
.claude/skills/design/scripts/cip/generate.py:100:    "pro": os.environ.get("GEMINI_PRO_IMAGE_MODEL") or "gemini-3-pro-image"  # Nano Banana Pro - quality, 4K text
.claude/skills/design/scripts/cip/generate.py:231:    api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
.claude/skills/design/scripts/cip/generate.py:233:        print("Error: GEMINI_API_KEY or GOOGLE_API_KEY not set")
.claude/skills/design/scripts/icon/generate.py:41:                        if key not in os.environ:
.claude/skills/design/scripts/icon/generate.py:42:                            os.environ[key] = value.strip('"\'')
.claude/skills/design/scripts/icon/generate.py:56:GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
.claude/skills/design/scripts/icon/generate.py:243:    if not GEMINI_API_KEY:
.claude/skills/design/scripts/icon/generate.py:244:        print("Error: GEMINI_API_KEY not set")
.claude/skills/design/scripts/icon/generate.py:245:        print("Set it with: export GEMINI_API_KEY='your-key'")
.claude/skills/design/scripts/icon/generate.py:248:    client = genai.Client(api_key=GEMINI_API_KEY)
.claude/skills/design/scripts/icon/generate.py:335:    if not GEMINI_API_KEY:
.claude/skills/design/scripts/icon/generate.py:336:        print("Error: GEMINI_API_KEY not set")
.claude/skills/design/scripts/icon/generate.py:339:    client = genai.Client(api_key=GEMINI_API_KEY)
.claude/skills/design/scripts/logo/generate.py:19:  https://api.martllm.com/v1/models?type=image via --uberllm-model
.claude/skills/design/scripts/logo/generate.py:21:  https://www.worldrouter.ai/models via --worldrouter-model
.claude/skills/design/scripts/logo/generate.py:60:from urllib.error import HTTPError, URLError
.claude/skills/design/scripts/logo/generate.py:61:from urllib.parse import urlparse
.claude/skills/design/scripts/logo/generate.py:62:from urllib.request import HTTPRedirectHandler, Request, build_opener
.claude/skills/design/scripts/logo/generate.py:90:                        if key not in os.environ:
.claude/skills/design/scripts/logo/generate.py:91:                            os.environ[key] = value.strip("\"'")
.claude/skills/design/scripts/logo/generate.py:98:GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY")
.claude/skills/design/scripts/logo/generate.py:99:ATLASCLOUD_API_KEY = os.environ.get("ATLASCLOUD_API_KEY")
.claude/skills/design/scripts/logo/generate.py:100:MUAPI_API_KEY = os.environ.get("MUAPI_API_KEY")
.claude/skills/design/scripts/logo/generate.py:101:UBERLLM_API_KEY = os.environ.get("UBERLLM_API_KEY")
.claude/skills/design/scripts/logo/generate.py:102:WORLDROUTER_API_KEY = os.environ.get("WORLDROUTER_API_KEY")
.claude/skills/design/scripts/logo/generate.py:106:    os.environ.get("GEMINI_FLASH_IMAGE_MODEL") or "gemini-2.5-flash-image"
.claude/skills/design/scripts/logo/generate.py:109:    os.environ.get("GEMINI_PRO_IMAGE_MODEL") or "gemini-3-pro-image"
.claude/skills/design/scripts/logo/generate.py:117:ATLAS_API_BASE = "https://api.atlascloud.ai/api/v1"
.claude/skills/design/scripts/logo/generate.py:120:MUAPI_API_BASE = "https://api.muapi.ai/api/v1"
.claude/skills/design/scripts/logo/generate.py:122:UBERLLM_API_BASE = "https://api.martllm.com/v1"
.claude/skills/design/scripts/logo/generate.py:125:    os.environ.get("WORLDROUTER_BASE_URL") or "https://inference-api.worldrouter.ai/v1"
.claude/skills/design/scripts/logo/generate.py:329:        raise RuntimeError("ATLASCLOUD_API_KEY not set")
.claude/skills/design/scripts/logo/generate.py:433:                if isinstance(output, str) and output.startswith("https://"):
.claude/skills/design/scripts/logo/generate.py:438:                        if isinstance(value, str) and value.startswith("https://"):
.claude/skills/design/scripts/logo/generate.py:449:        raise RuntimeError("MUAPI_API_KEY not set")
.claude/skills/design/scripts/logo/generate.py:518:        raise RuntimeError("UBERLLM_API_KEY not set")
.claude/skills/design/scripts/logo/generate.py:564:        raise RuntimeError("WORLDROUTER_API_KEY not set")
```

</details>

<details><summary>Bash: Check env loading, other network use and maintainer info</summary>

command:

```text
B="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl"
sed -n 70,96p "$B/uupm/.claude/skills/design/scripts/logo/generate.py"
echo "=== network in other installed skills (excluding design/):"
grep -rln -E "urllib|requests|urlopen|genai|subprocess" "$B/uupm/.claude/skills" --include=*.py | grep -v -E "/tests/|/design/scripts/" | sed "s#$B/uupm/##"
echo "=== who: README credits / org"
grep -n -i -E "author|maintain|created by|built by|claudekit|sponsor|vibe ?labs|nextlevel" "$B/uupm/README.md" | head -15
curl -s https://api.github.com/orgs/nextlevelbuilder | python -c "import sys,json; d=json.load(sys.stdin); print({k:d.get(k) for k in ['name','blog','location','created_at','public_repos','description']})"
```

description:

```text
Check env loading, other network use and maintainer info
```

Result:

```text
    if _encoding and _encoding.lower().replace("-", "") != "utf8" and hasattr(_stream, "reconfigure"):
        _stream.reconfigure(encoding="utf-8", errors=_stream.errors)


# Load environment variables
def load_env():
    """Load .env files in priority order"""
    env_paths = [
        Path(__file__).parent.parent.parent / ".env",
        Path.home() / ".claude" / "skills" / ".env",
        Path.home() / ".claude" / ".env",
    ]

    for env_path in env_paths:
        if env_path.exists():
            with open(env_path, encoding="utf-8", errors="replace") as f:
                for line in f:
                    line = line.strip()
                    if line and not line.startswith("#") and "=" in line:
                        key, value = line.split("=", 1)
                        if key not in os.environ:
                            os.environ[key] = value.strip("\"'")


load_env()


=== network in other installed skills (excluding design/):
.claude/skills/design-system/scripts/fetch-background.py
.claude/skills/design-system/scripts/generate-slide.py
.claude/skills/design-system/scripts/slide-token-validator.py
.claude/skills/ui-styling/scripts/shadcn_add.py
.claude/skills/ui-ux-pro-max/scripts/core.py
.claude/skills/ui-ux-pro-max/scripts/design_system.py
.claude/skills/ui-ux-pro-max/scripts/validate_data.py
=== who: README credits / org
4:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.az.md">🇦🇿 Azərbaycanca</a> |
5:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.ar.md">🇸🇦 العربية</a> |
6:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.id.md">🇮🇩 Bahasa Indonesia</a> |
7:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.ja.md">🇯🇵 日本語</a> |
8:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.ko.md">🇰🇷 한국어</a> |
9:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.vi.md">🇻🇳 Tiếng Việt</a> |
10:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.zh.md">🇨🇳 简体中文</a> |
12:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.md">🇺🇸 English</a> |
13:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.uk.md">🇺🇦 Українська</a> |
14:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.fr.md">🇫🇷 Français</a> |
15:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.fa.md">🇮🇷 فارسی</a> |
16:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/README.tr.md">🇹🇷 Türkçe</a>
20:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/releases"><img src="https://img.shields.io/github/v/release/nextlevelbuilder/ui-ux-pro-max-skill?style=for-the-badge&color=blue" alt="GitHub Release"></a>
24:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/LICENSE"><img src="https://img.shields.io/github/license/nextlevelbuilder/ui-ux-pro-max-skill?style=for-the-badge&color=green" alt="License"></a>
30:  <a href="https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/stargazers"><img src="https://img.shields.io/github/stars/nextlevelbuilder/ui-ux-pro-max-skill?style=flat-square&logo=github" alt="GitHub stars"></a>
{'name': 'Next Level Builder', 'blog': 'https://nextlevelbuilder.io', 'location': 'Vietnam', 'created_at': '2025-11-30T11:07:51Z', 'public_repos': 19, 'description': 'From Zero to One Is Always the Hardest Part. We Can Take You There.'}
```

</details>

<details><summary>Bash: Check ui-ux-pro-max core scripts and README credits</summary>

command:

```text
B="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl"
grep -n -E "urllib|requests|urlopen|genai|subprocess" "$B/uupm/.claude/skills/ui-ux-pro-max/scripts/core.py" "$B/uupm/.claude/skills/ui-ux-pro-max/scripts/design_system.py" | sed "s#$B/uupm/##" | cut -c1-180 | head
echo "=== maintainer of the uupm README (Credits/footer)"; tail -40 "$B/uupm/README.md" | grep -v "^$" | head -30
```

description:

```text
Check ui-ux-pro-max core scripts and README credits
```

Result:

````text
.claude/skills/ui-ux-pro-max/scripts/core.py:1196:def _stack_query_requests_legacy(query, stack):
.claude/skills/ui-ux-pro-max/scripts/core.py:1240:    requests_legacy = _stack_query_requests_legacy(query, stack)
.claude/skills/ui-ux-pro-max/scripts/core.py:1241:    if has_legacy and requests_legacy:
.claude/skills/ui-ux-pro-max/scripts/core.py:1244:    elif requests_legacy and stack in STACK_CURRENT_VERSIONS:
.claude/skills/ui-ux-pro-max/scripts/design_system.py:395:    requests = [match for match in _THEME_QUERY_RE.finditer(query) if not match["negated"]]
.claude/skills/ui-ux-pro-max/scripts/design_system.py:396:    if not requests or any(not match["light"] for match in requests):
.claude/skills/ui-ux-pro-max/scripts/design_system.py:460:    Explicit light requests need light surfaces. Implicit light keeps the
=== maintainer of the uupm README (Credits/footer)
```
Or wait for the next release where this is resolved.
### `npm install -g ui-ux-pro-max-cli` fails with permission error
Use a Node version manager (recommended), or skip the global install entirely:
```bash
# npx without installing globally
npx ui-ux-pro-max-cli init --ai claude
```
### Python not found when running design system commands
The search scripts require Python 3.x. Install it manually from [python.org](https://www.python.org/downloads/) or with your OS package manager (Homebrew, apt, winget). AI agents should not install it for you — they are instructed to ask you instead.
### Design system output is cut off / fields truncated
Human-readable output truncates long fields at 300 characters. Use `--json` to get the full, untruncated data:
```bash
python3 .claude/skills/ui-ux-pro-max/scripts/search.py "SaaS" --domain style --json
```
---
## Star History
[![Star History Chart](https://star-history.dera.page/svg?repos=nextlevelbuilder/ui-ux-pro-max-skill&type=Date)](https://star-history.dera.page/#nextlevelbuilder/ui-ux-pro-max-skill&Date)
## License
This project is licensed under the [MIT License](LICENSE).
## Compatible Agents
This skill works with:
- [Claude Code](https://claude.com/product/claude-code)
- [AdaL](https://sylph.ai/) - Self-evolving AI coding agent ([Docs](https://docs.sylph.ai/) | [GitHub](https://github.com/SylphAI-Inc/adal-cli))
````

</details>

**Claude:**

ui-ux-pro-max's core search scripts run entirely on your machine. But the plugin also bundles six extra skills, and some of their scripts call outside image APIs. Now checking Impeccable.

<details><summary>Bash: Inspect Impeccable's Claude Code plugin contents</summary>

command:

```text
B="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl/impeccable"
cat "$B/.claude-plugin/marketplace.json"; echo; cat "$B/plugin/.claude-plugin/plugin.json"; echo
echo "=== files in plugin/:"; find "$B/plugin" -type f | sed "s#$B/##" | head -60; echo "count: $(find "$B/plugin" -type f | wc -l)"
echo "=== hooks anywhere in plugin:"; find "$B/plugin" -iname "*hook*" | sed "s#$B/##"
```

description:

```text
Inspect Impeccable's Claude Code plugin contents
```

Result:

```text
{
  "$schema": "https://anthropic.com/claude-code/marketplace.schema.json",
  "name": "impeccable",
  "metadata": {
    "description": "Design fluency for AI harnesses. 1 skill, 24 commands, and curated anti-patterns for impeccable frontend design."
  },
  "owner": {
    "name": "Paul Bakaus",
    "email": "paul@paulbakaus.com"
  },
  "plugins": [
    {
      "name": "impeccable",
      "description": "Design fluency for frontend development. 1 skill with 24 commands (/impeccable polish, /impeccable audit, /impeccable critique, etc.) and curated anti-pattern detection.",
      "version": "4.13.20",
      "author": {
        "name": "Paul Bakaus",
        "email": "paul@paulbakaus.com"
      },
      "source": "./plugin",
      "category": "design",
      "homepage": "https://impeccable.style",
      "tags": [
        "design",
        "frontend",
        "ui",
        "ux",
        "skills",
        "commands"
      ]
    }
  ]
}

{
  "name": "impeccable",
  "description": "Design fluency for frontend development. 1 skill with 24 commands (/impeccable polish, /impeccable audit, /impeccable critique, etc.) and curated anti-pattern detection.",
  "version": "4.13.20",
  "author": {
    "name": "Paul Bakaus",
    "email": "paul@paulbakaus.com"
  },
  "homepage": "https://impeccable.style",
  "repository": "https://github.com/pbakaus/impeccable",
  "skills": "./skills/"
}

=== files in plugin/:
plugin/.claude-plugin/plugin.json
plugin/agents/impeccable-asset-producer.md
plugin/agents/impeccable-documenter.md
plugin/agents/impeccable-finish-reviewer.md
plugin/agents/impeccable-manual-edit-applier.md
plugin/agents/impeccable-motion-reviewer.md
plugin/hooks/hooks.json
plugin/skills/impeccable/reference/adapt.md
plugin/skills/impeccable/reference/adapt.native.md
plugin/skills/impeccable/reference/android.md
plugin/skills/impeccable/reference/animate.md
plugin/skills/impeccable/reference/audit.md
plugin/skills/impeccable/reference/audit.native.md
plugin/skills/impeccable/reference/bolder.md
plugin/skills/impeccable/reference/clarify.md
plugin/skills/impeccable/reference/colorize.md
plugin/skills/impeccable/reference/component-review.md
plugin/skills/impeccable/reference/craft-floor.md
plugin/skills/impeccable/reference/craft.md
plugin/skills/impeccable/reference/critique-rubric.md
plugin/skills/impeccable/reference/critique.md
plugin/skills/impeccable/reference/degraded/asset-producer.md
plugin/skills/impeccable/reference/degraded/documenter.md
plugin/skills/impeccable/reference/degraded/finish-reviewer.md
plugin/skills/impeccable/reference/degraded/manual-edit-applier.md
plugin/skills/impeccable/reference/degraded/motion-reviewer.md
plugin/skills/impeccable/reference/delight.md
plugin/skills/impeccable/reference/distill.md
plugin/skills/impeccable/reference/doctor.md
plugin/skills/impeccable/reference/document.md
plugin/skills/impeccable/reference/extract.md
plugin/skills/impeccable/reference/generate.md
plugin/skills/impeccable/reference/harden.md
plugin/skills/impeccable/reference/hooks.md
plugin/skills/impeccable/reference/init.md
plugin/skills/impeccable/reference/ios.md
plugin/skills/impeccable/reference/layout.md
plugin/skills/impeccable/reference/live-setup.md
plugin/skills/impeccable/reference/live.md
plugin/skills/impeccable/reference/mode-operate.md
plugin/skills/impeccable/reference/mode-persuade.md
plugin/skills/impeccable/reference/mode-read.md
plugin/skills/impeccable/reference/new-work-comp.md
plugin/skills/impeccable/reference/new-work-world.md
plugin/skills/impeccable/reference/new-work.md
plugin/skills/impeccable/reference/onboard.md
plugin/skills/impeccable/reference/operate.md
plugin/skills/impeccable/reference/optimize.md
plugin/skills/impeccable/reference/overdrive.md
plugin/skills/impeccable/reference/polish.md
plugin/skills/impeccable/reference/quieter.md
plugin/skills/impeccable/reference/region-map.md
plugin/skills/impeccable/reference/routing.md
plugin/skills/impeccable/reference/shape.md
plugin/skills/impeccable/reference/typeset.md
plugin/skills/impeccable/reference/visualize.md
plugin/skills/impeccable/scripts/command-metadata.json
plugin/skills/impeccable/scripts/data/font-index-failures.json
plugin/skills/impeccable/scripts/data/font-index.json
plugin/skills/impeccable/scripts/engine-checksums.txt
count: 69
=== hooks anywhere in plugin:
plugin/hooks
plugin/hooks/hooks.json
plugin/skills/impeccable/reference/hooks.md
```

</details>

<details><summary>Bash: Read Impeccable hooks and check for downloads</summary>

command:

```text
B="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl/impeccable"
find "$B/plugin" -type f | sed "s#$B/##" | tail -10
echo "=== hooks.json"; cat "$B/plugin/hooks/hooks.json"
echo; echo "=== engine-checksums"; head -5 "$B/plugin/skills/impeccable/scripts/engine-checksums.txt"
echo "=== SKILL.md size and mentions of npx / download / network"
wc -c "$B/plugin/skills/impeccable/SKILL.md"
grep -n -i -E "npx|npm|download|curl|fetch|network|engine|install|telemetry|analytics" "$B/plugin/skills/impeccable/SKILL.md" | cut -c1-220 | head -30
```

description:

```text
Read Impeccable hooks and check for downloads
```

Result:

```text
plugin/skills/impeccable/scripts/engine-checksums.txt
plugin/skills/impeccable/scripts/impeccable
plugin/skills/impeccable/scripts/impeccable.cmd
plugin/skills/impeccable/scripts/live-browser-dom.js
plugin/skills/impeccable/scripts/live-browser-ignores.js
plugin/skills/impeccable/scripts/live-browser-session.js
plugin/skills/impeccable/scripts/live-browser.js
plugin/skills/impeccable/scripts/modern-screenshot.umd.js
plugin/skills/impeccable/scripts/VERSION
plugin/skills/impeccable/SKILL.md
=== hooks.json
{
  "hooks": {
    "SessionStart": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo \\' >/dev/null; [ ! -f \"${CLAUDE_PLUGIN_ROOT}/skills/impeccable/scripts/impeccable\" ] || sh \"${CLAUDE_PLUGIN_ROOT}/skills/impeccable/scripts/impeccable\" hook # \\' | Out-Null; if (Test-Path -LiteralPath \"$env:CLAUDE_PLUGIN_ROOT\\skills\\impeccable\\scripts\\impeccable.cmd\") { & \"$env:CLAUDE_PLUGIN_ROOT\\skills\\impeccable\\scripts\\impeccable.cmd\" hook }",
            "windows": "cmd /c if exist ${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd ${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd hook",
            "commandWindows": "cmd /c if exist \"${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd\" \"${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd\" hook",
            "env": {
              "IMPECCABLE_HOOK_HARNESS": "vscode"
            },
            "timeout": 5,
            "statusMessage": "Preparing build session"
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "echo \\' >/dev/null; [ ! -f \"${CLAUDE_PLUGIN_ROOT}/skills/impeccable/scripts/impeccable\" ] || sh \"${CLAUDE_PLUGIN_ROOT}/skills/impeccable/scripts/impeccable\" hook # \\' | Out-Null; if (Test-Path -LiteralPath \"$env:CLAUDE_PLUGIN_ROOT\\skills\\impeccable\\scripts\\impeccable.cmd\") { & \"$env:CLAUDE_PLUGIN_ROOT\\skills\\impeccable\\scripts\\impeccable.cmd\" hook }",
            "windows": "cmd /c if exist ${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd ${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd hook",
            "commandWindows": "cmd /c if exist \"${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd\" \"${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd\" hook",
            "env": {
              "IMPECCABLE_HOOK_HARNESS": "vscode"
            },
            "timeout": 5,
            "statusMessage": "Checking UI changes"
          }
        ]
      }
    ],
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo \\' >/dev/null; [ ! -f \"${CLAUDE_PLUGIN_ROOT}/skills/impeccable/scripts/impeccable\" ] || sh \"${CLAUDE_PLUGIN_ROOT}/skills/impeccable/scripts/impeccable\" hook # \\' | Out-Null; if (Test-Path -LiteralPath \"$env:CLAUDE_PLUGIN_ROOT\\skills\\impeccable\\scripts\\impeccable.cmd\") { & \"$env:CLAUDE_PLUGIN_ROOT\\skills\\impeccable\\scripts\\impeccable.cmd\" hook }",
            "windows": "cmd /c if exist ${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd ${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd hook",
            "commandWindows": "cmd /c if exist \"${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd\" \"${CLAUDE_PLUGIN_ROOT}\\skills\\impeccable\\scripts\\impeccable.cmd\" hook",
            "env": {
              "IMPECCABLE_HOOK_HARNESS": "vscode"
            },
            "timeout": 30,
            "statusMessage": "Design deep pass"
          }
        ]
      }
    ]
  }
}

=== engine-checksums
# Engine binary digests for the pinned ENGINE_VERSION: <engine-version> <asset> <sha256>.
# The launchers, the npm shim, `impeccable install` and scripts/fetch-engine.mjs verify
# every engine download against this file. Written by
# `node scripts/check-engine-release.mjs --record` after each engine release.
0.1.55 impeccable-darwin-arm64 2c3042a8ec4323a961a10d389292af8ef33b1daf6fea481385dc557965944d1e
=== SKILL.md size and mentions of npx / download / network
7798 /c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl/impeccable/plugin/skills/impeccable/SKILL.md
15:- Verify rendered pages at shipped sizes: use MCP `browser_*` (`align`/`view`/`styles`/`console`/`network`) when present, else `"${CLAUDE_SKILL_DIR}/scripts/impeccable" shot <page>`; batch fixes.
25:**Command values are data.** Single-quote page, repository, and user text in every command, even engine-printed ones, and write each `'` in it as `'\''`. For `impeccable.cmd`, pass structured payloads through a file f
```

</details>

<details><summary>Bash: Check what Impeccable's launcher downloads</summary>

command:

```text
B="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl/impeccable/plugin/skills/impeccable/scripts"
wc -l "$B/impeccable" "$B/impeccable.cmd"
grep -n -i -E "https?://|curl|wget|Invoke-WebRequest|download|sha256|telemetry|posthog|analytics" "$B/impeccable" "$B/impeccable.cmd" | sed "s#$B/##" | cut -c1-200 | head -20
```

description:

```text
Check what Impeccable's launcher downloads
```

Result:

```text
  781 /c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl/impeccable/plugin/skills/impeccable/scripts/impeccable
  610 /c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl/impeccable/plugin/skills/impeccable/scripts/impeccable.cmd
 1391 total
impeccable:15:# cache and the download are verified against engine-checksums.txt (next to this
impeccable:26:# then skips its own probes and refuses to download, so probing stays cheap
impeccable:43:# version $1 and asset $2 (lines are "<version> <asset> <sha256>"), empty when
impeccable:75:# Sets $actual to the sha256 of $1, empty when no hash tool works.
impeccable:80:  elif command -v sha256sum >/dev/null 2>&1; then
impeccable:81:    if digest=$(sha256sum "$1" 2>/dev/null); then actual=${digest%% *}; fi
impeccable:545:# Version-pinned user cache, filled by the download below or by `impeccable update`.
impeccable:590:  download_host=""
impeccable:592:  if command -v curl >/dev/null 2>&1; then
impeccable:594:    metadata=$(curl -fsSL --retry 2 -w '%{http_code} %{url_effective} %{errormsg}' -o "$tmp" "$1" 2>/dev/null) || fetch_result=$?
impeccable:597:    curl_msg=${effective_url#* }
impeccable:599:    fetch_error="curl exit $fetch_result${curl_msg:+: $curl_msg}"
impeccable:601:    download_host=${effective_url#*://}
impeccable:602:    download_host=${download_host%%/*}
impeccable:603:    download_host=${download_host##*@}
impeccable:604:    case "$download_host" in
impeccable:605:      \[*) download_host=${download_host%%]*}] ;;
impeccable:606:      *) download_host=${download_host%%:*} ;;
impeccable:608:    download_host=$(printf '%s' "$download_host" | tr '[:upper:]' '[:lower:]')
impeccable:610:  elif command -v wget >/dev/null 2>&1; then
```

</details>

<details><summary>Bash: Read Vercel skill and list Anthropic design plugins</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills"
curl -s https://raw.githubusercontent.com/vercel-labs/agent-skills/HEAD/skills/web-design-guidelines/SKILL.md -o "$S/vercel_SKILL.md"; echo "== vercel web-design-guidelines ($(wc -c < "$S/vercel_SKILL.md") bytes)"; cat "$S/vercel_SKILL.md"
echo; echo "== Anthropic-authored plugins in the official marketplace with design/ui/frontend in name or description:"
python -c "
import json,sys
d=json.load(open(sys.argv[1]))
for p in d['plugins']:
    a=(p.get('author') or {}).get('name','')
    txt=(p['name']+' '+p.get('description','')).lower()
    if 'anthropic' in a.lower() and any(w in txt for w in ['design','frontend',' ui','brand']):
        print('-', p['name'], '|', p.get('description','')[:160], '|', p.get('source') if isinstance(p.get('source'),str) else json.dumps(p.get('source'))[:120])
" "$S/official_marketplace.json"
```

description:

```text
Read Vercel skill and list Anthropic design plugins
```

Result:

```text
== vercel web-design-guidelines (2077 bytes)
---
name: web-design-guidelines
description: Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".
metadata:
  author: vercel
  version: "1.1.0"
  argument-hint: <file-or-pattern>
---

# Web Interface Guidelines

Review files for compliance with Web Interface Guidelines.

## How It Works

1. Read the bundled guidelines at [references/command.md](references/command.md)
2. Read the specified files (or prompt user for files/pattern)
3. Check against all rules in the guidelines
4. Output findings in the terse `file:line` format

## Guidelines Source

The rules are bundled with this skill in the [references/command.md](references/command.md) file. Read that file before each review. Do not fetch rules from the network.

The snapshot is pinned to a specific upstream commit:

Source: https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md

SHA-256: `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`

The file contains all the rules and output format instructions.
Where it says `$ARGUMENTS`, use the files or pattern the user asked to review.

## Updating the Guidelines

To update the snapshot to a newer upstream version:

1. Get the latest commit SHA: `gh api repos/vercel-labs/web-interface-guidelines/commits/main --jq .sha`
2. Download it: `curl -fsSL https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/<SHA>/command.md -o references/command.md`
3. Review the changes, then update the Source URL and SHA-256 above (`shasum -a 256 references/command.md`)
4. Regenerate `skills/web-design-guidelines.zip` so it matches the updated folder

## Usage

When a user provides a file or pattern argument:
1. Read [references/command.md](references/command.md)
2. Read the specified files
3. Apply all rules from the guidelines
4. Output findings using the format specified in the guidelines

If no files specified, ask the user which files to review.

== Anthropic-authored plugins in the official marketplace with design/ui/frontend in name or description:
- cwc-makers | Onboard a Code-with-Claude Makers Cardputer with one /maker-setup command — clones the build-with-claude repo, flashes UIFlow firmware, and installs the Claud | ./plugins/cwc-makers
- feature-dev | Comprehensive feature development workflow with specialized agents for codebase exploration, architecture design, and quality review | ./plugins/feature-dev
- frontend-design | Create distinctive, production-grade frontend interfaces with high design quality. Generates creative, polished code that avoids generic AI aesthetics. | ./plugins/frontend-design
- mcp-server-dev | Skills for designing and building MCP servers that work seamlessly with Claude. Guides you through deployment models (remote HTTP, MCPB, local), tool design pat | ./plugins/mcp-server-dev
- playground | Creates interactive HTML playgrounds — self-contained single-file explorers with visual controls, live preview, and prompt output with copy button. Includes t | ./plugins/playground
- pr-review-toolkit | Comprehensive PR review agents specializing in comments, tests, error handling, type design, code quality, and code simplification | ./plugins/pr-review-toolkit
```

</details>

<details><summary>Bash: Read Impeccable's tool mode, extract and hooks docs</summary>

command:

```text
R="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/dl/impeccable/plugin/skills/impeccable/reference"
echo "=== mode-operate.md"; head -c 1800 "$R/mode-operate.md"; echo; echo
echo "=== extract.md"; head -c 1500 "$R/extract.md"; echo; echo
echo "=== how the PostToolUse hook behaves (hooks.md)"; head -c 1500 "$R/hooks.md"
```

description:

```text
Read Impeccable's tool mode, extract and hooks docs
```

Result:

```text
=== mode-operate.md
# Operate

`impeccable concept-seed --mode operate` prints the two sections below as its MODE RULES block. On an Operate surface the visitor came to get a job done, so the page is first a working product of its category and the world serves it.

## Directions

Someone who uses tools like this one should know where everything is before they notice the world. The world lends four things and only these: type, palette, density, and one signature move. It never supplies the layout, the navigation model, or the controls. Colour is part of the world's contribution, and it does real jobs: a committed palette for the shell (a coloured rail or header, a tinted ground), state colours, data series, selection, and the signature move. A grey screen with one accent colour is the category default without the category's polish, not restraint.

Read every candidate, the assigned direction, and every challenger through that limit before you fuse or judge it. A world taken from a tool or instrument the audience operates (a terminal, a scope, a control panel, a cockpit) or from a fictional interface comes back as a costume of that tool on a working screen: take from it only what transfers as type, palette, density, and a signature move, or replace it from your list. When a catalog world's source is itself an interface language, the same limit holds: it lends type, density, palette, and one signature move, while navigation and controls stay the standard ones for the platform, web components on the web and native controls in an app.

Write each direction's first viewport as the product's shell first: the navigation, the work areas and what each is for, the data the visitor reads first and its states, and then where the signature move lives. Expression may never obscure the task, state, or fam

=== extract.md
# Extract Flow

Identify reusable patterns, components, and design tokens, then extract and consolidate them into the design system for systematic reuse.

## Step 1: Discover the Design System

Find the design system, component library, or shared UI directory. Understand its structure: component organization, naming conventions, design token structure, import/export conventions.

If no design system exists, do not create one yet. Ask with the AskUserQuestion tool and wait for the answer before continuing. Understand the preferred location and structure first.

## Step 2: Identify Patterns

Look for extraction opportunities in the target area:

- **Repeated components**: Similar UI patterns used 3+ times (buttons, cards, inputs)
- **Hard-coded values**: Colors, spacing, typography, shadows that should be tokens
- **Inconsistent variations**: Multiple implementations of the same concept
- **Composition patterns**: Layout or interaction patterns that repeat (form rows, toolbar groups, empty states)
- **Type styles**: Repeated font-size + weight + line-height combinations
- **Animation patterns**: Repeated easing, duration, or keyframe combinations

Assess value: only extract things used 3+ times with the same intent. Premature abstraction is worse than duplication.

## Step 3: Plan Extraction

Create a systematic plan:

- **Components to extract**: Which UI elements become reusable components?
- **Tokens to create**: Which hard-coded values become design tokens?
- **Variants to 

=== how the PostToolUse hook behaves (hooks.md)
# /impeccable hooks

Manage the **design detector hook** for the current project.

The hook runs the design detector on direct edits to UI files (`.tsx`, `.jsx`, `.html`, `.vue`, `.svelte`, `.astro`, `.css`, `.scss`, `.sass`, `.less`, plus `.ts` and `.js` in projects with PRODUCT.md, DESIGN.md, or `.impeccable/`). Rules run in two tiers: per-edit scans flag immediate mechanical defects (broken images, overflow, contrast failures, gradient text, glow shadows, design-system drift), while broader taste and rhythm checks run once in a deduplicated `Stop` deep pass over touched UI files (silent when clean). Set `hook.perEditRules: "all"` in `.impeccable/config.json` to run every rule per edit. On Claude Code, Codex, Hermes Agent (`pre_verify`), Pi (`agent_before_settle`), and DeepSeek Harness (`agent/turn-stopping`), the Stop pass runs automatically; Grok Build and GitHub Copilot run the full detector per edit because their stop events do not return model context. Clean plain `.ts`/`.js` files stay silent unless an issue fires; clean UI files emit a short ack unless `hook.quiet: true`. Reflexes no scanner catches live in [craft-floor.md](craft-floor.md); unwired sessions receive `MANUAL_DETECTOR_REQUIRED` from `impeccable context` for one end-of-session detector run.

**Config and scope.** Shared settings live in `.impeccable/config.json` under `hook` (`enabled`, `quiet`, `auditLog`, `perEditRules`) and `detector` (`ignoreRules`, `ignoreFiles`, `ignoreValues`, `designSystem.enable
```

</details>

<details><summary>Bash: Check Claude Code docs for the official marketplace and install scopes</summary>

command:

```text
curl -sL https://code.claude.com/docs/en/discover-plugins.md -o "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills/discover.md"
F="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills/discover.md"
wc -c "$F"; grep -n -i -E "claude-plugins-official|automatically available|--scope|scope project|plugin install" "$F" | cut -c1-260 | head -25
```

description:

```text
Check Claude Code docs for the official marketplace and install scopes
```

Result:

```text
36739 /c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills/discover.md
28:Start with [Install a plugin](#install-a-plugin). If someone sent you an install command whose `@` name isn't `claude-plugins-official`, [add that marketplace](#add-a-marketplace) first.
32:As an example, this section installs [`commit-commands`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/commit-commands) from [Anthropic's official marketplace](https://code.claude.com/docs/en/plugins/anthropic-marketplaces.md), whi
34:The same steps install any other plugin: substitute its name and its marketplace's name wherever `commit-commands` and `claude-plugins-official` appear. If that plugin comes from a different marketplace, [add the marketplace](#add-a-marketplace) first.
40:> Start Claude Code with `claude` in your project. To install at [user scope](#choose-an-install-scope) without a confirmation step, type `/plugin install` with the plugin's name and marketplace, or pick the plugin from the command's suggestion list. Requir
43:> /plugin install commit-commands@claude-plugins-official
50:> Run `/plugin install` with the plugin's name alone, without picking a suggestion. If several marketplaces list that name, check the **Marketplace** row in the details pane.
53:> /plugin install commit-commands
100:> Installing from any other marketplace requires one extra step first: [add the marketplace](#add-a-marketplace). Claude Code adds Anthropic's official marketplace for you the first time you start an interactive terminal session, which is why the example s
130:> On the **Plugins** tab, search for `commit-commands` and click **Install**. If the tab lists no plugins, add `anthropics/claude-plugins-official` on the **Marketplaces** tab first.
149:* **Project scope**: the plugin is enabled for everyone who works in this repository. The entry goes in `.claude/settings.json`, which you commit. Committing that entry turns the plugin on for your collaborators but doesn't download it to their machines. E
178:* **What doesn't go the other way**: plugins you install with `/plugin` or `claude plugin install` stay on this machine and aren't added to your claude.ai account.
184:Run `claude plugin install` in your shell to install a plugin without starting a Claude Code session, for example from a setup script.
186:* **Scope**: user scope by default. Pass `--scope project` or `--scope local` to change it.
188:* **The marketplace on a new machine**: on a machine where no one has opened an interactive Claude Code session yet, the official marketplace isn't registered, so a script that installs from it runs `claude plugin marketplace add anthropics/claude-plugins-
191:claude plugin install formatter@your-org --scope project
196:Some plugins install by running a command that their marketplace names, called a [`command` source](https://code.claude.com/docs/en/plugins/marketplace-reference#command-plugin-source). `claude plugin install` shows you that command and asks you to accept 
198:For the other `claude plugin install` flags, see [plugin install](https://code.claude.com/docs/en/plugins/cli-reference.md#plugin-install).
204:A marketplace is a catalog of plugins, and Claude Code has to know about a marketplace before you can install from it. You add a marketplace once. After that, its plugins appear on the **Discover** tab and install with `/plugin install <plugin>@<marketplac
210:| GitHub repository | `owner/repo`. Add `#ref` to pin a branch or tag. | `/plugin marketplace add anthropics/claude-plugins-official`, or `/plugin marketplace add your-org/plugins#v1.2.0` to pin the `v1.2.0` tag |
231:Run `/plugin install` in a Claude Code session with the plugin and the source. Requires Claude Code v2.1.275 or later. In a session, the source can't contain spaces.
234:/plugin install deploy-helper --marketplace your-org/plugins
237:On v2.1.339 or later, if you type the command with a git address such as `owner/repo`, the plugin installs at user scope without a confirmation step. On earlier versions, or with a local path or a hosted `marketplace.json` URL, you confirm a marketplace yo
241:In your shell, without starting a session, run `claude plugin install` with the plugin and the source. Requires Claude Code v2.1.292 or later.
244:claude plugin install deploy-helper --marketplace your-org/plugins
247:The shell command adds the marketplace without a confirmation step. A marketplace you've already added from that source is reused. A new one is added under the same [organization policy checks](https://code.claude.com/docs/en/plugins/org.md#restrict-what-u
```

</details>

**Claude:**

Almost done. I'm confirming the exact install command and scope options in the Claude Code docs.

<details><summary>Bash: Read install scope descriptions from the docs</summary>

command:

```text
F="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills/discover.md"; sed -n 142,156p "$F" | cut -c1-400
```

description:

```text
Read install scope descriptions from the docs
```

Result:

```text
> Plugins you install on your computer at user or local scope aren't available in cloud sessions. For plugins your organization distributes through managed settings, see [Manage plugins for your organization](https://code.claude.com/docs/en/plugins/org.md). For the rest of your setup, see [What carries over from your setup](https://code.claude.com/docs/en/cloud-environments.md#what-carries-over-fr

### Choose an install scope

You can enable a plugin for yourself, for everyone in a repository, or for yourself in one repository. Each scope records the plugin in its own settings file:

* **User scope**: the plugin is enabled for you in every project on this machine. The entry goes in `enabledPlugins` in `~/.claude/settings.json`.
* **Project scope**: the plugin is enabled for everyone who works in this repository. The entry goes in `.claude/settings.json`, which you commit. Committing that entry turns the plugin on for your collaborators but doesn't download it to their machines. Each collaborator also runs `claude plugin install <name>@<marketplace> --scope project` once per clone; see [Enabled in project settings but not
* **Local scope**: the plugin is enabled for you in this repository only. The entry goes in `.claude/settings.local.json`.

Some plugins are set by their author to start turned off, through the [`defaultEnabled`](https://code.claude.com/docs/en/plugins/manifest-reference#defaultenabled) field. Such a plugin is installed but stays off until you turn it on with `claude plugin enable <name>` in your shell, or from the **Installed** tab of `/plugin` in a session.

When the same plugin is set at several scopes, the local setting overrides the project setting, and the project setting overrides the user setting. See [Find where a plugin is enabled](https://code.claude.com/docs/en/plugins/loading.md#find-where-a-plugin-is-enabled) for the full rule.

The terminal, the desktop app's local sessions, and the VS Code extension on one computer read the same settings files, so a plugin you install at user scope in any of them is available in the other two.
```

</details>

<details><summary>Read: C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md</summary>

file_path:

```text
C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md
```

Result:

```text
1	---
2	name: cin-checker-project
3	description: "CIN/LLPIN checker is a take-home for FileSure; static site, design matters as much as code; rules decided in docs/"
4	metadata:
5	  node_type: memory
6	  type: project
7	  originSessionId: ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a
8	  modified: 2026-12-23T19:41:54.375Z
9	---
10	
11	d:\cin-checker is a take-home project for FileSure (filesure.in): paste CINs/LLPINs one per line, get validity and decoded details. Users are CAs, lawyers and business owners. FileSure will test with tricky numbers.
12	
13	Later it becomes a simple static site on a free host; design matters as much as the code, and it must work well on phone and laptop.
14	
15	All validation rules were decided on 2026-12-24 and live in docs/test-cases.md (section "Rules", 17 numbered rules + 53 test cases); research in docs/cin-format.md. Checker logic (src/checker.js, plain JS, no UI) and tests (node:test, npm test) committed 2026-12-24 as the repo's first commit. Next step: the UI.
16	
17	User wants code kept simple because they must explain and change it live; failing tests are reported, never "fixed" by editing expected answers.
18	
19	User is alert to hard-coded dates: year checks must use today's date (IST) at run time, and tests use {Y}/{Y+1} placeholders.
20	
21	**Why:** It's an assessment, so correctness on edge cases and honest wording ("valid" = format only) are what's being judged.
22	
23	**How to apply:** Wait for the user's go-ahead before building; keep every behaviour traceable to a numbered rule in docs/test-cases.md. See [[research-tag-confidence]].
24	
```

</details>

<details><summary>Edit: C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md</summary>

replace_all:

```text
false
```

file_path:

```text
C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md
```

old_string:

```text
Later it becomes a simple static site on a free host; design matters as much as the code, and it must work well on phone and laptop.
```

new_string:

```text
Later it becomes a simple static site on a free host; design matters as much as the code, and it must work well on phone and laptop.

Page design constraints (user, 2026-12-24): a plain tool page where users paste a list and read results fast, not a flashy landing page; plain HTML, CSS and JS; it must match filesure.in's existing style, not a new one. The user wants any design skill/plugin checked for who made it before installing, and installs it themselves. Recommended Anthropic's frontend-design (local scope) plus a written filesure.in style brief; user hasn't decided yet.
```

Result:

```text
The file C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md has been updated successfully.
```

</details>

<details><summary>Edit: C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md</summary>

replace_all:

```text
false
```

file_path:

```text
C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md
```

old_string:

```text
17 numbered rules + 53 test cases
```

new_string:

```text
17 numbered rules + 55 test cases
```

Result:

```text
The file C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md has been updated successfully.
```

</details>

**Claude:**

**I'd go with Anthropic's frontend-design.** It's the only one small enough to read in two minutes, it comes from Anthropic, and it says it will follow your instructions over its own taste. On its own it pulls toward a new style, though, so it needs a short written description of filesure.in's style. Nothing has been installed. I downloaded each repo and read its files without running anything.

## How they compare

| | **frontend-design** | **ui-ux-pro-max** | **Impeccable** |
|---|---|---|---|
| **Who made it** | Anthropic, in its official plugin marketplace | Next Level Builder, a GitHub organisation that says it's in Vietnam, created the same day as the repo (Nov 2025) | Paul Bakaus, an individual developer |
| **What gets installed** | One instruction file (9 KB). No scripts, no hooks | 7 skills (including logo, banner, slides and brand) plus Python scripts | 1 skill, 5 agents, hooks, and a downloaded program |
| **1. Tool page, not a landing page** | Partly. It assumes landing pages ("the hero is the first thing viewers will see"), but its rules for wording and error messages are good | Useful rules (accessibility, forms, touch sizes), but its main job is picking a style for your type of product | **Best fit:** it has an "Operate" mode for pages where "the visitor came to get a job done" |
| **2. Plain HTML/CSS/JS** | Yes, no framework | No plain HTML option; the closest is HTML + Tailwind | Yes |
| **3. Match filesure.in** | Its default is to create a "distinct visual identity", but it says "the brief's own words always win" | Its core feature creates a new style and palette | Also invents a new look with a "signature move" |
| **4. Safe to install** | **Safest:** it's just text | The core search works offline. The bundled logo and icon scripts send data to 5 outside image services and read API keys from `~/.claude/.env` (only when those scripts run) | Hooks run at every session start, after every file edit and at the end of each reply. It also downloads a compiled program you can't read (checksum-verified) |

Popularity didn't help me decide. On GitHub today, ui-ux-pro-max has 168k stars and Impeccable has 130k. Review sites quote anything from 84k to 161k for ui-ux-pro-max, and several of them look like marketing pages.

I also looked at **Vercel's web-design-guidelines**. It isn't a designer: it's a checklist that reviews finished code for accessibility, forms and similar issues. It's one bundled rules file and makes no network calls. It could be useful once the page is built.

## Why frontend-design fits

- **You can explain it.** It's one readable file, so if FileSure asks why it's there, you can answer.
- **It suits plain HTML/CSS/JS.** There's no framework and no style database pulling the page somewhere else.
- **Its basic quality rules fit your users:** works down to phone size, visible keyboard focus, readable colours, and lines under 80 characters.
- **Its writing rules match your checker's messages.** Errors must say what went wrong and how to fix it, never vaguely. Buttons say what they do ("Check numbers", not "Submit").
- **It follows your instructions:** "Where the brief pins down a visual direction, follow it exactly."

## The downside

**Its default goal is the opposite of yours.** It's written as a design studio that gives "every client a distinct visual identity that is not mistaken for anyone else's" and is told to "take aesthetic risk". Without firm instructions, it will invent a new style instead of matching filesure.in.

In fact, **none of these four can match filesure.in by themselves.** That part is up to us. Before designing, I'd look at filesure.in and write a short style note: colours, fonts, buttons, spacing, plus "simple tool page, results first". The note makes it match; the skill only raises the quality.

One specific clash: it treats "A · B · C" lines as a sign of AI-made design. Your test cases show results as "Listed · Maharashtra · 1973 · …". If you want to keep that format, say so in the note.

## Install command (not run)

To install it for every project, type this in a Claude Code session:

```
/plugin install frontend-design@claude-plugins-official
```

I'd use this version instead, run in a terminal from the project folder. It turns the skill on for this project only:

```
claude plugin install frontend-design@claude-plugins-official --scope local
```

The local version writes `.claude/settings.local.json`, which shouldn't be committed, so add it to `.gitignore`. Claude Code already adds Anthropic's official marketplace the first time it starts, so you don't need a separate marketplace step.

Sources:
- [anthropics/claude-plugins-official, frontend-design](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/frontend-design)
- [Claude marketplace: Frontend Design](https://claude.com/marketplace/plugins/frontend-design)
- [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable)
- [vercel-labs/agent-skills, web-design-guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines)
- [Claude Code docs: discover and install plugins](https://code.claude.com/docs/en/discover-plugins)
- Comparison articles (only used for popularity): [DEV Community](https://dev.to/skillgild/claude-code-frontend-design-skills-taste-skill-and-logo-design-295b), [Composio](https://composio.dev/content/top-design-skills), [Regards](https://www.regards.design/blog/best-claude-design-skills), [Kite](https://kite.new/alternatives/design-skills), [pasqualepillitteri.it](https://pasqualepillitteri.it/en/news/576/claude-code-skills-design-uiux-guide)


---

## My prompt 8  (24 Dec 2026, 01:32 AM IST)

```text
are you picking frontend design only because anthropic made it like you? be honest, what's the best reason not to use it?
```

---

**Claude:**

Fair question. Before I answer, I'll check the one alternative I'd weigh against it: Vercel's checklist, which I only skimmed.

<details><summary>Bash: Read Vercel's guideline rules and install instructions</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills"
curl -s https://raw.githubusercontent.com/vercel-labs/agent-skills/HEAD/skills/web-design-guidelines/references/command.md -o "$S/vercel_command.md"
curl -s https://raw.githubusercontent.com/vercel-labs/agent-skills/HEAD/README.md -o "$S/vercel_README.md"
echo "command.md: $(wc -l < "$S/vercel_command.md") lines"
echo "--- headings:"; grep -n "^#" "$S/vercel_command.md" | head -30
echo "--- React/Next-specific lines:"; grep -n -i -E "react|next\.js|jsx|tsx|useState|tailwind" "$S/vercel_command.md" | cut -c1-160 | head -15
echo "--- install lines in README:"; grep -n -i -E "npx|install|plugin" "$S/vercel_README.md" | cut -c1-200 | head -12
```

description:

```text
Read Vercel's guideline rules and install instructions
```

Result:

```text
command.md: 191 lines
--- headings:
6:# Web Interface Guidelines
12:## Rules
14:### Accessibility
29:### Focus States
37:### Forms
51:### Animation
62:### Typography
71:### Content Handling
78:### Images
84:### Performance
95:### Navigation & State
102:### Touch & Interaction
112:### Safe Areas & Layout
118:### Dark Mode & Theming
124:### Locale & i18n
131:### Hydration Safety
137:### Hover & Interactive States
142:### Content & Copy
152:### Anti-patterns (flag these)
169:## Output Format
174:## src/Button.tsx
181:## src/Modal.tsx
186:## src/Card.tsx
--- React/Next-specific lines:
99:- Deep-link all stateful UI (if uses `useState`, consider URL sync via nuqs or similar)
174:## src/Button.tsx
176:src/Button.tsx:42 - icon button missing aria-label
177:src/Button.tsx:18 - input lacks label
178:src/Button.tsx:55 - animation missing prefers-reduced-motion
179:src/Button.tsx:67 - transition: all → list properties
181:## src/Modal.tsx
183:src/Modal.tsx:12 - missing overscroll-behavior: contain
184:src/Modal.tsx:34 - "..." → "…"
186:## src/Card.tsx
--- install lines in README:
171:## Installation
174:npx skills add vercel-labs/agent-skills
179:Skills are automatically available once installed. The agent will use them when relevant tasks are detected.
```

</details>

<details><summary>Bash: Read form rules, install section and skills CLI origin</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills"
sed -n 37,50p "$S/vercel_command.md"; echo ...; sed -n 71,77p "$S/vercel_command.md"; echo ...; sed -n 165,185p "$S/vercel_README.md"
curl -s https://registry.npmjs.org/skills/latest | python -c "import sys,json; d=json.load(sys.stdin); print('npm skills CLI:', d.get('version'), '| repo:', (d.get('repository') or {}).get('url'), '| author:', d.get('author'))"
```

description:

```text
Read form rules, install section and skills CLI origin
```

Result:

````text
### Forms

- Inputs need `autocomplete` and meaningful `name`
- Use correct `type` (`email`, `tel`, `url`, `number`) and `inputmode`
- Never block paste (`onPaste` + `preventDefault`)
- Labels clickable (`htmlFor` or wrapping control)
- Disable spellcheck on emails, codes, usernames (`spellCheck={false}`)
- Checkboxes/radios: label + control share single hit target (no dead zones)
- Submit button stays enabled until request starts; spinner during request
- Errors inline next to fields; focus first error on submit
- Placeholders end with `…` and show example pattern
- `autocomplete="off"` on non-auth fields to avoid password manager triggers
- Warn before navigation with unsaved changes (`beforeunload` or router guard)

...
### Content Handling

- Text containers handle long content: `truncate`, `line-clamp-*`, or `break-words`
- Flex children need `min-w-0` to allow text truncation
- Handle empty states—don't render broken UI for empty strings/arrays
- User-generated content: anticipate short, average, and very long inputs

...

- "Deploy my app"
- "Push this live"
- "Deploy and give me the link"
- "Create a preview deployment"

## Installation

```bash
npx skills add vercel-labs/agent-skills
```

## Usage

Skills are automatically available once installed. The agent will use them when relevant tasks are detected.

**Examples:**

```
Deploy my app
```
npm skills CLI: 1.12.2 | repo: git+https://github.com/vercel-labs/skills.git | author:
````

</details>

<details><summary>Bash: Check the skills CLI flags and telemetry</summary>

command:

```text
curl -s https://raw.githubusercontent.com/vercel-labs/skills/HEAD/README.md | grep -n -i -E "\-\-skill|\-s,|--agent|-a,|--global|-g,|project|telemetry|DISABLE" | cut -c1-200 | head -20
```

description:

```text
Check the skills CLI flags and telemetry
```

Result:

```text
19:Requires Node.js >= 22.20. Install to the current project by default; pass `-g` for user-wide installs:
26:npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a claude-code
31:# Run one skill without installing (omit --agent to print the prompt)
32:npx skills use vercel-labs/agent-skills@web-design-guidelines --agent claude-code
37:# Restore project skills from skills-lock.json
64:`skills-lock.json` (version 2) stores a `computedHash` for each project skill over the files installed into `.agents/skills/<name>`. `list`, `check`, and `install --frozen-lockfile` compare it agai
94:- [Troubleshooting and configuration](docs/troubleshooting.md): common fixes, env vars, submodules, and telemetry
97:## Telemetry
99:`skills` sends anonymous usage telemetry. Set `DISABLE_TELEMETRY=1` or `DO_NOT_TRACK=1` to disable telemetry and security-audit requests. See [telemetry details](docs/troubleshooting.md#telemetry).
```

</details>

<details><summary>Edit: C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md</summary>

replace_all:

```text
false
```

file_path:

```text
C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md
```

old_string:

```text
Recommended Anthropic's frontend-design (local scope) plus a written filesure.in style brief; user hasn't decided yet.
```

new_string:

```text
First recommended Anthropic's frontend-design; after the user questioned it, revised to no designer skill: a written filesure.in style note, then Vercel's web-design-guidelines checklist (vercel-labs/agent-skills) to review the built page. User hasn't decided yet.
```

Result:

```text
The file C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md has been updated successfully.
```

</details>

<details><summary>Write: C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\tool-recommendation-bias.md</summary>

file_path:

```text
C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\tool-recommendation-bias.md
```

content:

```text
---
name: tool-recommendation-bias
description: When recommending tools, rank by fit to the user's stated criteria, and say upfront that Claude isn't neutral about Anthropic-made options
metadata:
  type: feedback
---

When comparing tools or plugins, rank by how well each fits the user's own criteria, not by who made it. If an Anthropic-made option is in the list, say upfront that Claude isn't a neutral judge of it. Always consider "use none of them" as an option too.

**Why:** On 2026-12-24 the user asked whether I picked Anthropic's frontend-design skill only because Anthropic made it. It had scored worst on their two fit criteria (a tool page, matching filesure.in), and I'd let safety and maker outweigh fit.

**How to apply:** Score each option against every stated criterion, name the decisive criterion, and flag where the maker affected the score. See [[cin-checker-project]].

```

Result:

```text
File created successfully at: C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\tool-recommendation-bias.md
```

</details>

<details><summary>Edit: C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\MEMORY.md</summary>

replace_all:

```text
false
```

file_path:

```text
C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\MEMORY.md
```

old_string:

```text
- [Research: tag confidence](research-tag-confidence.md) — tag claims confirmed/conflict/unverified, show both sides, link sources
```

new_string:

```text
- [Research: tag confidence](research-tag-confidence.md) — tag claims confirmed/conflict/unverified, show both sides, link sources
- [Tool recommendation bias](tool-recommendation-bias.md) — rank by fit to user's criteria, flag that Claude isn't neutral on Anthropic tools, consider "none"
```

Result:

```text
The file C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\MEMORY.md has been updated successfully.
```

</details>

**Claude:**

**I can't rule it out, and my own table points that way.** I scored the four options against your criteria, and frontend-design did worst on the two that are about this project: "partly" for a tool page, and "the opposite of what you want" for matching filesure.in. I still picked it. What carried it was being one small text file with no code (which I checked by reading it) and being from Anthropic's official marketplace. That second point counted as a plus under "who made it", and I'm not a neutral judge of Anthropic. I also never treated "use no skill at all" as a real option, and I should have.

## The best reason not to use it

**What it's good at is choosing a look, and your look is already chosen: filesure.in.**

What's left to design is the part filesure.in doesn't have: the paste box, the results list, and explanations like "Positions 7–8: found CG, expected a state code." A style note based on filesure.in can't cover those. Wherever the note says nothing, the skill's own instructions take over:
- "take aesthetic risk"
- "a distinct visual identity that is not mistaken for anyone else's"
- "spend your boldness in one place"

So it pushes for something new exactly where the page should be plainest and most like FileSure. You'd be working against its main instruction the whole time, and you might have to explain its choices to FileSure.

## What I'd recommend instead

I'm changing my answer, and not just because you pushed back. This downside was already in my last answer; I just let safety outweigh fit. Judged on your criteria 1 and 3, it loses.

**Use no design skill.** Write the filesure.in style note, since that's what makes the page match. After the page is built, run **Vercel's web-design-guidelines** as a checklist. It doesn't impose a style, and I read its 191 lines of rules. Several fit this page closely:
- never block pasting
- turn off spellcheck on codes (otherwise every CIN gets a red squiggle)
- placeholders that show an example
- handle empty and very long input
- show errors next to the problem

**Downsides of the checklist:**
- **It only reviews; it doesn't design.** How good the page looks depends on the style note and on me.
- **Some examples are written for React,** for example `htmlFor` and `spellCheck={false}`. The rules still apply to plain HTML, and one rule about React state doesn't apply at all.
- **Vercel is also a big company with its own products.** It's one bundled rules file with no network calls, but you're trusting a maker here too.
- **Its installer sends anonymous usage data by default.** The command below turns that off.

## Install command (not run)

Run this in PowerShell from the project folder. It installs into this project only and adds a `skills-lock.json` file:

```powershell
$env:DISABLE_TELEMETRY = "1"; npx skills add vercel-labs/agent-skills --skill web-design-guidelines -a claude-code
```

The skill is only two text files, so I could also copy them into the project by hand. That needs no installer and sends nothing anywhere.

I've saved a note for future sessions: rank tools by how well they fit your criteria, say upfront when an option is Anthropic's, and always consider "none".


---

## My prompt 9  (24 Dec 2026, 01:40 AM IST)

![Image from the chat](images/session1-01.png)

![Image from the chat](images/session1-02.png)

![Image from the chat](images/session1-03.png)

![Image from the chat](images/session1-04.png)

```text
good answer, I agree. no design skill. copy the vercel checklist in by hand, no
installer, we'll use it after the page is built.

now the style note. open these and read their real css for colours, fonts and
spacing:
https://www.filesure.in/tools/compliance-check (ours would sit next to this)
https://filesure.in
https://www.filesure.in/company/reliance-industries-limited/L17110MH1973PLC019786

my screenshots show how it looks, use both. if you can't open a page, tell me,
don't guess. write docs/style.md: colours, fonts, buttons, inputs, spacing, how
their tables look. mark anything you're not sure about. one page max.

also add: simple tool page, results first, no fancy animations, each part of the
CIN shown with its own label.

no page yet, show me the note first.
```

---

<details><summary>Automatic note added by Claude Code</summary>

```text
[Image: source: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a\images\1.png]
```

```text
[Image: source: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a\images\2.png]
```

```text
[Image: source: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a\images\3.png]
```

```text
[Image: source: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a\images\4.png]
```

</details>

**Claude:**

I'll copy the checklist in first, then fetch the three pages and their stylesheets.

<details><summary>Bash: Verify the checklist file and check its license</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills"
echo "sha256 of downloaded command.md:"; sha256sum "$S/vercel_command.md" | cut -d' ' -f1
echo "expected (from SKILL.md):          d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234"
echo "=== files in the skill folder upstream:"
python -c "import json,sys; t=[x['path'] for x in json.load(open(sys.argv[1]))['tree'] if x['type']=='blob']; print('\n'.join(p for p in t if p.startswith('skills/web-design-guidelines') or 'LICENSE' in p.upper()))" "$S/vercel-labs_agent-skills_tree.json"
echo "=== license of the upstream guidelines repo:"
curl -s https://api.github.com/repos/vercel-labs/web-interface-guidelines | python -c "import sys,json; d=json.load(sys.stdin); print(d.get('full_name'), (d.get('license') or {}).get('spdx_id'))"
```

description:

```text
Verify the checklist file and check its license
```

Result:

```text
sha256 of downloaded command.md:
d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234
expected (from SKILL.md):          d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234
=== files in the skill folder upstream:
skills/web-design-guidelines.zip
skills/web-design-guidelines/SKILL.md
skills/web-design-guidelines/references/command.md
=== license of the upstream guidelines repo:
vercel-labs/web-interface-guidelines MIT
```

</details>

**Claude:**

The file matches the checksum Vercel publishes. I'll read it in full before it goes into the project, since it becomes instructions for me.

<details><summary>Bash: Read the full Vercel guidelines file</summary>

command:

```text
cat "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills/vercel_command.md"
```

description:

```text
Read the full Vercel guidelines file
```

Result:

````text
---
description: Review UI code for Vercel Web Interface Guidelines compliance
argument-hint: <file-or-pattern>
---

# Web Interface Guidelines

Review these files for compliance: $ARGUMENTS

Read files, check against rules below. Output concise but comprehensive—sacrifice grammar for brevity. High signal-to-noise.

## Rules

### Accessibility

- Icon-only buttons need `aria-label`
- Form controls need `<label>` or `aria-label`
- Interactive elements need keyboard handlers (`onKeyDown`/`onKeyUp`)
- `<button>` for actions, `<a>`/`<Link>` for navigation (not `<div onClick>`)
- Images need `alt` (or `alt=""` if decorative)
- Decorative icons need `aria-hidden="true"`
- Async updates (toasts, validation) need `aria-live="polite"`
- Use semantic HTML (`<button>`, `<a>`, `<label>`, `<table>`) before ARIA
- Headings hierarchical `<h1>`–`<h6>`; include skip link for main content
- `scroll-margin-top` on heading anchors
- Meaningful media needs captions, transcripts, or descriptions as applicable
- Media controls need keyboard support; decorative media needs assistive-tech hiding

### Focus States

- Interactive elements need visible focus: `focus-visible:ring-*` or equivalent
- Never `outline-none` / `outline: none` without focus replacement
- Use `:focus-visible` over `:focus` (avoid focus ring on click)
- Group focus with `:focus-within` for compound controls
- Sticky headers/footers/overlays must not cover the focused element

### Forms

- Inputs need `autocomplete` and meaningful `name`
- Use correct `type` (`email`, `tel`, `url`, `number`) and `inputmode`
- Never block paste (`onPaste` + `preventDefault`)
- Labels clickable (`htmlFor` or wrapping control)
- Disable spellcheck on emails, codes, usernames (`spellCheck={false}`)
- Checkboxes/radios: label + control share single hit target (no dead zones)
- Submit button stays enabled until request starts; spinner during request
- Errors inline next to fields; focus first error on submit
- Placeholders end with `…` and show example pattern
- `autocomplete="off"` on non-auth fields to avoid password manager triggers
- Warn before navigation with unsaved changes (`beforeunload` or router guard)

### Animation

- Honor `prefers-reduced-motion` (provide reduced variant or disable)
- Animate `transform`/`opacity` only (compositor-friendly)
- Never `transition: all`—list properties explicitly
- Set correct `transform-origin`
- SVG: transforms on `<g>` wrapper with `transform-box: fill-box; transform-origin: center`
- Animations interruptible—respond to user input mid-animation
- Autoplay motion >5 seconds alongside other content needs pause, stop, or hide controls
- Muted decorative loops must stop under `prefers-reduced-motion`

### Typography

- `…` not `...`
- Curly quotes `“` `”` not straight `"`
- Non-breaking spaces: `10&nbsp;MB`, `⌘&nbsp;K`, brand names
- Loading states end with `…`: `"Loading…"`, `"Saving…"`
- `font-variant-numeric: tabular-nums` for number columns/comparisons
- Use `text-wrap: balance` or `text-pretty` on headings (prevents widows)

### Content Handling

- Text containers handle long content: `truncate`, `line-clamp-*`, or `break-words`
- Flex children need `min-w-0` to allow text truncation
- Handle empty states—don't render broken UI for empty strings/arrays
- User-generated content: anticipate short, average, and very long inputs

### Images

- `<img>` needs explicit `width` and `height` (prevents CLS)
- Below-fold images: `loading="lazy"`
- Above-fold critical images: `priority` or `fetchpriority="high"`

### Performance

- Large lists (>50 items): virtualize (`virtua`, `content-visibility: auto`)
- No layout reads in render (`getBoundingClientRect`, `offsetHeight`, `offsetWidth`, `scrollTop`)
- Batch DOM reads/writes; avoid interleaving
- Prefer uncontrolled inputs; controlled inputs must be cheap per keystroke
- Add `<link rel="preconnect">` for CDN/asset domains
- Critical fonts: `<link rel="preload" as="font">` with `font-display: swap`
- Prefer `<video autoplay muted loop playsinline>` over animated GIF; provide a still alternative
- Short non-essential loops: Safari H.264 MP4 `<picture>` source, `prefers-reduced-motion` media condition, and still fallback

### Navigation & State

- URL reflects state—filters, tabs, pagination, expanded panels in query params
- Links use `<a>`/`<Link>` (Cmd/Ctrl+click, middle-click support)
- Deep-link all stateful UI (if uses `useState`, consider URL sync via nuqs or similar)
- Destructive actions need confirmation modal or undo window—never immediate

### Touch & Interaction

- `touch-action: manipulation` (prevents double-tap zoom delay)
- `-webkit-tap-highlight-color` set intentionally
- `overscroll-behavior: contain` in modals/drawers/sheets
- Page rubber-band suppression: `overscroll-behavior: none` on `<html>` inside `@media (pointer: fine)`; keep coarse-pointer page defaults for pull-to-refresh. Test hybrid touch devices: `pointer` describes the primary input, and `none` also disables scroll chaining and native swipe navigation
- During drag: disable text selection, `inert` on dragged elements
- Drag/swipe/pinch/path gestures need tap/click and keyboard alternatives unless essential
- `autoFocus` sparingly—desktop only, single primary input; avoid on mobile

### Safe Areas & Layout

- Full-bleed layouts need `env(safe-area-inset-*)` for notches
- Avoid unwanted scrollbars: `overflow-x-hidden` on containers, fix content overflow
- Flex/grid over JS measurement for layout

### Dark Mode & Theming

- `color-scheme: dark` on `<html>` for dark themes (fixes scrollbar, inputs)
- `<meta name="theme-color">` matches page background
- Native `<select>`: explicit `background-color` and `color` (Windows dark mode)

### Locale & i18n

- Dates/times: use `Intl.DateTimeFormat` not hardcoded formats
- Numbers/currency: use `Intl.NumberFormat` not hardcoded formats
- Detect language via `Accept-Language` / `navigator.languages`, not IP
- Brand names, code tokens, identifiers: wrap with `translate="no"` to prevent garbled auto-translation

### Hydration Safety

- Inputs with `value` need `onChange` (or use `defaultValue` for uncontrolled)
- Date/time rendering: guard against hydration mismatch (server vs client)
- `suppressHydrationWarning` only where truly needed

### Hover & Interactive States

- Buttons/links need `hover:` state (visual feedback)
- Interactive states increase contrast: hover/active/focus more prominent than rest

### Content & Copy

- Active voice: "Install the CLI" not "The CLI will be installed"
- Title Case for headings/buttons (Chicago style)
- Numerals for counts: "8 deployments" not "eight"
- Specific button labels: "Save API Key" not "Continue"
- Error messages include fix/next step, not just problem
- Second person; avoid first person
- `&` over "and" where space-constrained

### Anti-patterns (flag these)

- `user-scalable=no` or `maximum-scale=1` disabling zoom
- `onPaste` with `preventDefault`
- `transition: all`
- `outline-none` without focus-visible replacement
- Inline `onClick` navigation without `<a>`
- `<div>` or `<span>` with click handlers (should be `<button>`)
- Images without dimensions
- Large arrays `.map()` without virtualization
- Form inputs without labels
- Icon buttons without `aria-label`
- Hardcoded date/number formats (use `Intl.*`)
- `autoFocus` without clear justification
- Animated GIF when compressed video is suitable
- Gesture-only action without tap/click and keyboard alternative

## Output Format

Group by file. Use `file:line` format (VS Code clickable). Terse findings.

```text
## src/Button.tsx

src/Button.tsx:42 - icon button missing aria-label
src/Button.tsx:18 - input lacks label
src/Button.tsx:55 - animation missing prefers-reduced-motion
src/Button.tsx:67 - transition: all → list properties

## src/Modal.tsx

src/Modal.tsx:12 - missing overscroll-behavior: contain
src/Modal.tsx:34 - "..." → "…"

## src/Card.tsx

✓ pass
```

State issue + location. Skip explanation unless fix non-obvious. No preamble.
````

</details>

**Claude:**

The rules are plain text, with no scripts and no links it would follow. Copying both files into the project now:

<details><summary>Bash: Copy the checklist skill into the project</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/skills"
D="/d/cin-checker/.claude/skills/web-design-guidelines"
mkdir -p "$D/references"
cp "$S/vercel_SKILL.md" "$D/SKILL.md"
cp "$S/vercel_command.md" "$D/references/command.md"
curl -s https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/HEAD/LICENSE -o "$D/references/LICENSE"
head -5 "$D/references/LICENSE"
find /d/cin-checker/.claude -type f | sed 's#/d/cin-checker/##'
sha256sum "$D/references/command.md" | cut -c1-16
```

description:

```text
Copy the checklist skill into the project
```

Result:

```text
MIT License

Copyright (c) 2025 Vercel Labs

Permission is hereby granted, free of charge, to any person obtaining a copy
.claude/skills/web-design-guidelines/references/command.md
.claude/skills/web-design-guidelines/references/LICENSE
.claude/skills/web-design-guidelines/SKILL.md
d246b026f4f29b58
```

</details>

**Claude:**

Checklist is in. Now fetching the three FileSure pages:

<details><summary>Bash: Fetch the three FileSure pages and list their stylesheets</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"; mkdir -p "$W"
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
i=0
for u in https://www.filesure.in/tools/compliance-check https://filesure.in https://www.filesure.in/company/reliance-industries-limited/L17110MH1973PLC019786; do
  i=$((i+1))
  code=$(curl -sL -A "$UA" -o "$W/page$i.html" -w '%{http_code} %{url_effective} %{content_type}' "$u")
  echo "page$i: $u -> $code, $(wc -c < "$W/page$i.html") bytes"
done
echo "=== stylesheets referenced:"
for f in "$W"/page*.html; do echo "-- $(basename $f)"; grep -o -E '<link[^>]+stylesheet[^>]*>|href="[^"]+\.css[^"]*"' "$f" | grep -o -E 'href="[^"]+"' | sort -u; done
```

description:

```text
Fetch the three FileSure pages and list their stylesheets
```

Result:

```text
page1: https://www.filesure.in/tools/compliance-check -> 200 https://www.filesure.in/tools/compliance-check text/html; charset=utf-8, 89658 bytes
page2: https://filesure.in -> 200 https://www.filesure.in/ text/html; charset=utf-8, 626084 bytes
page3: https://www.filesure.in/company/reliance-industries-limited/L17110MH1973PLC019786 -> 403 https://www.filesure.in/company/reliance-industries-limited/L17110MH1973PLC019786 text/html; charset=UTF-8, 5512 bytes
=== stylesheets referenced:
-- sarvesh
href="/_next/static/chunks/0r79uyf1u2md5.css"
href="/_next/static/chunks/1qjghmjhb24rs.css"
href="/_next/static/chunks/1wo-0f66a4e0y.css"
href="/_next/static/chunks/30l3-mzgkao0t.css"
href="/_next/static/chunks/3c5s23ci4unyo.css"
href="/_next/static/chunks/3d9ggwp397sl0.css"
href="/_next/static/chunks/3ovc0x3xb-pe8.css"
href="/_next/static/chunks/3zemecji7u_0j.css"
-- sarvesh
href="/_next/static/chunks/0md-yv8fqwee5.css"
href="/_next/static/chunks/0r79uyf1u2md5.css"
href="/_next/static/chunks/1qjghmjhb24rs.css"
href="/_next/static/chunks/1wo-0f66a4e0y.css"
href="/_next/static/chunks/2-k96wadek1g7.css"
href="/_next/static/chunks/30l3-mzgkao0t.css"
href="/_next/static/chunks/3c5s23ci4unyo.css"
href="/_next/static/chunks/3d9ggwp397sl0.css"
href="/_next/static/chunks/3ovc0x3xb-pe8.css"
href="/_next/static/chunks/3zemecji7u_0j.css"
-- sarvesh
```

</details>

**Claude:**

The company page returned **403 Forbidden**, so I couldn't read its code. I'll check why, then download the stylesheets from the other two pages.

<details><summary>Bash: Check the 403 reason and download the CSS files</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
grep -o -i -E '<title>[^<]*</title>|cloudflare|captcha|challenge|access denied|blocked' "$W/page3.html" | sort | uniq -c | head
mkdir -p "$W/css"
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
for p in $(cat "$W"/page1.html "$W"/page2.html | grep -o -E 'href="/_next/static/chunks/[^"]+\.css"' | sort -u | sed 's/href="//; s/"$//'); do
  n=$(basename "$p"); curl -s -A "$UA" "https://www.filesure.in$p" -o "$W/css/$n"; echo "$n $(wc -c < "$W/css/$n")"
done
echo "page1 uses:"; grep -o -E '/_next/static/chunks/[^"]+\.css' "$W/page1.html" | sort -u | xargs -n1 basename | tr '\n' ' '
```

description:

```text
Check the 403 reason and download the CSS files
```

Result:

```text
      1 <title>Just a moment...</title>
      8 challenge
      5 cloudflare
0md-yv8fqwee5.css 25115
0r79uyf1u2md5.css 115464
1qjghmjhb24rs.css 20148
1wo-0f66a4e0y.css 115281
2-k96wadek1g7.css 13126
30l3-mzgkao0t.css 25403
3c5s23ci4unyo.css 111960
3d9ggwp397sl0.css 119044
3ovc0x3xb-pe8.css 102399
3zemecji7u_0j.css 119275
page1 uses:
0r79uyf1u2md5.css 1qjghmjhb24rs.css 1wo-0f66a4e0y.css 30l3-mzgkao0t.css 3c5s23ci4unyo.css 3d9ggwp397sl0.css 3ovc0x3xb-pe8.css 3zemecji7u_0j.css
```

</details>

**Claude:**

The company page is behind a Cloudflare bot check ("Just a moment…"). I won't try to get around it; for that page I'll use your screenshot and mark it as such. Now reading the CSS:

<details><summary>Bash: Find CSS variables and theme blocks</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
cd "$W/css"
echo "=== which look like Tailwind / what's in each"; for f in *.css; do printf "%s tw:%s vars:%s font-face:%s\n" "$f" "$(grep -c -o 'tailwindcss' $f)" "$(grep -o -E -- '--[a-zA-Z0-9-]+:' $f | sort -u | wc -l)" "$(grep -o '@font-face' $f | wc -l)"; done
echo "=== :root blocks (first 3000 chars of each distinct)"
python - <<'EOF'
import re,glob,os
seen=set()
for f in sorted(glob.glob('*.css')):
    s=open(f,encoding='utf-8',errors='replace').read()
    for m in re.finditer(r'(:root[^{]*|:host[^{]*|\.dark[^{]*|\[data-theme[^{]*)\{([^}]*)\}', s):
        body=m.group(2)
        if body in seen: continue
        seen.add(body)
        print('##',f,m.group(1)[:80], len(body))
        print(body[:2500].replace(';',';\n'))
        print()
EOF
```

description:

```text
Find CSS variables and theme blocks
```

Result:

```text
=== which look like Tailwind / what's in each
0md-yv8fqwee5.css tw:0 vars:0 font-face:0
0r79uyf1u2md5.css tw:0 vars:0 font-face:0
1qjghmjhb24rs.css tw:0 vars:336 font-face:0
1wo-0f66a4e0y.css tw:0 vars:0 font-face:0
2-k96wadek1g7.css tw:0 vars:0 font-face:0
30l3-mzgkao0t.css tw:0 vars:0 font-face:0
3c5s23ci4unyo.css tw:0 vars:0 font-face:0
3d9ggwp397sl0.css tw:0 vars:0 font-face:0
3ovc0x3xb-pe8.css tw:0 vars:2 font-face:4
3zemecji7u_0j.css tw:0 vars:0 font-face:0
=== :root blocks (first 3000 chars of each distinct)
## 1qjghmjhb24rs.css :root 15048
--col-date:112px;
--col-status:160px;
--col-money:128px;
--col-price:96px;
--col-id:100px;
--col-count:80px;
--col-form:96px;
--col-w:auto;
--col-contact:225px;
--col-contact-credit:320px;
--lavender-200:#f6eff8;
--lavender-300:#f2e7f5;
--lavender-400:#e4cee9;
--lavender-500:#a860b9;
--lavender-600:#864d94;
--lavender-tint:#fbebff;
--lavender-disabled:#e7cded;
--lavender-hover-bg:#fcefff;
--brand:var(--lavender-500);
--brand-hover:var(--lavender-600);
--rust-200:#f6eee6;
--rust-300:#f2e6da;
--rust-dot:#e07000;
--rust-500:#a75707;
--rust-600:#864606;
--rust-tint:#fff6ed;
--text-primary:#192839;
--text-secondary:#545454;
--text-muted:#6b6e78;
--text-faint:#777;
--text-hint:#a4a4a4;
--text-body:#323232;
--text-note:#8a8d96;
--text-quiet:#9ca3af;
--text-dim:#6b7280;
--neutral-0:#fff;
--bg:#fff;
--surface-1:#fafafa;
--surface-2:#f9fafb;
--surface-3:#f2f2f2;
--border:#e5e7eb;
--border-input:#d1d5db;
--success-500:#16a34a;
--success-tint:#ecfdf3;
--success-200:#bbf7d0;
--success-ink:#15803d;
--success-badge:#23794b;
--success-300:#86efac;
--success-400:#4ade80;
--rust-400:#e4cbb2;
--ink-deep:#101828;
--chart-green:#1f8a5b;
--chart-green-tint:#1f8a5b1c;
--chart-blue:#3563c9;
--chart-blue-tint:#3563c91a;
--chart-amber:#b26b00;
--chart-amber-tint:#b26b001a;
--chart-red:#b42318;
--error-500:#de1818;
--error-tint:#fef2f2;
--error-border:#fecaca;
--warning-500:#e07000;
--warning-tint:#fff6ed;
--ink-bg:#0a0d12;
--ink-text:#e2e8f0;
--ink-text-dim:#b9c4cf;
--ink-text-faint:#8fa0b3;
--ink-accent:#c79bd4;
--ink-strong:#fff;
--ink-line:#ffffff29;
--ink-line-faint:#ffffff1a;
--ink-hover:#ffffff1a;
--ink-panel:#ffffff08;
--ink-rule:#a860b9b3;
--font-sans:var(--font-geist), system-ui, -apple-system, sans-serif;
--font-mono:var(--font-geist-mono), ui-monospace, monospace;
--type-caption:12px;
--type-caption-lh:18px;
--type-body:14px;
--type-body-lh:20px;
--type-emphasis:16px;
--type-emphasis-lh:24px;
--type-title:20px;
--type-title-lh:26px;
--type-page:24px;
--type-page-lh:32px;
--type-display:32px;
--type-display-lh:38px;
--w-regular:400;
--w-medium:500;
--w-semibold:600;
--w-bold:700;
--tracking-tight:-.01em;
--tracking-display:-.02em;
--tracking-caps:.06em;
--tracking-caps-tight:.05em;
--tracking-badge:.5px;
--tracking-caps-loose:.07em;
--tracking-hero:-.9px;
--tracking-stat:-.3px;
--tracking-section-wide:-.7px;
--tracking-cta-wide:-.6px;
--tracking-hero-wide:-1.2px;
--tracking-title:-.3px;
--tracking-card-title:-.2px;
--tracking-cta-title:-.4px;
--tracking-section-title:-.5px;
--tracking-caps-wide:.08em;
--tracking-eyebrow:.04em;
--tracking-figure:-.3px;
--tracking-eyebrow-wide:.07e

## 1qjghmjhb24rs.css :root 360
--motion-press:1ms;
--motion-hover:1ms;
--motion-open:1ms;
--motion-close:1ms;
--motion-move:1ms;
--motion-reveal:1ms;
--motion-sheet:1ms;
--motion-nudge:1ms;
--motion-nudge-delay:0s;
--motion-messenger-open:1ms;
--motion-messenger-fade:1ms;
--motion-messenger-rise:1ms;
--motion-messenger-stagger:0s;
--motion-launcher-hover:1ms;
--motion-launcher-press:1ms;
--press-scale:1
Shell cwd was reset to d:\cin-checker
```

</details>

**Claude:**

They have a proper design-token file. Reading the rest of it:

<details><summary>Bash: Print the rest of the token block</summary>

command:

```text
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure/css" && python - <<'EOF'
import re
s=open('1qjghmjhb24rs.css',encoding='utf-8').read()
m=re.search(r':root\{([^}]*)\}',s)
body=m.group(1)
print(body[2400:].replace(';',';\n'))
EOF
```

description:

```text
Print the rest of the token block
```

Result:

```text
acking-caps-wide:.08em;
--tracking-eyebrow:.04em;
--tracking-figure:-.3px;
--tracking-eyebrow-wide:.07em;
--tracking-pill:.05em;
--ts-caption:var(--w-regular) var(--type-caption) / var(--type-caption-lh) var(--font-sans);
--ts-caption-medium:var(--w-medium) var(--type-caption) / var(--type-caption-lh) var(--font-sans);
--ts-caption-pill:var(--w-medium) var(--type-caption) / 24px var(--font-sans);
--ts-caption-pill-semibold:var(--w-semibold) var(--type-caption) / 24px var(--font-sans);
--ts-caption-medium-roomy:var(--w-medium) var(--type-caption) / var(--type-body-lh) var(--font-sans);
--ts-caption-semibold:var(--w-semibold) var(--type-caption) / var(--type-caption-lh) var(--font-sans);
--ts-eyebrow:var(--w-semibold) var(--type-caption) / var(--type-body-lh) var(--font-sans);
--ts-caption-semibold-tight:var(--w-semibold) var(--type-caption) / var(--space-4) var(--font-sans);
--ts-caption-roomy:var(--w-regular) var(--type-caption) / var(--type-body-lh) var(--font-sans);
--ts-caption-semibold-solid:var(--w-semibold) var(--type-caption) / 1 var(--font-sans);
--ts-caption-bold:var(--w-bold) var(--type-caption) / var(--type-caption-lh) var(--font-sans);
--ts-body:var(--w-regular) var(--type-body) / var(--type-body-lh) var(--font-sans);
--ts-body-medium:var(--w-medium) var(--type-body) / var(--type-body-lh) var(--font-sans);
--ts-emphasis-medium-tight:var(--w-medium) var(--type-emphasis) / 20px var(--font-sans);
--ts-body-semibold:var(--w-semibold) var(--type-body) / var(--type-body-lh) var(--font-sans);
--ts-body-bold:var(--w-bold) var(--type-body) / var(--type-body-lh) var(--font-sans);
--ts-emphasis:var(--w-regular) var(--type-emphasis) / var(--type-emphasis-lh) var(--font-sans);
--ts-emphasis-medium:var(--w-medium) var(--type-emphasis) / var(--type-emphasis-lh) var(--font-sans);
--ts-emphasis-semibold:var(--w-semibold) var(--type-emphasis) / var(--type-emphasis-lh) var(--font-sans);
--ts-emphasis-bold:var(--w-bold) var(--type-emphasis) / var(--type-emphasis-lh) var(--font-sans);
--ts-title:var(--w-regular) var(--type-title) / var(--type-title-lh) var(--font-sans);
--ts-title-semibold:var(--w-semibold) var(--type-title) / var(--type-title-lh) var(--font-sans);
--ts-title-bold:var(--w-bold) var(--type-title) / var(--type-title-lh) var(--font-sans);
--ts-title-medium:var(--w-medium) var(--type-title) / var(--type-title-lh) var(--font-sans);
--ts-invite-title:var(--w-semibold) 22px / 28.6px var(--font-sans);
--ts-page:var(--w-regular) var(--type-page) / var(--type-page-lh) var(--font-sans);
--ts-page-semibold:var(--w-semibold) var(--type-page) / var(--type-page-lh) var(--font-sans);
--ts-page-bold:var(--w-bold) var(--type-page) / var(--type-page-lh) var(--font-sans);
--ts-page-medium:var(--w-medium) var(--type-page) / var(--type-page-lh) var(--font-sans);
--ts-display:var(--w-regular) var(--type-display) / var(--type-display-lh) var(--font-sans);
--ts-display-semibold:var(--w-semibold) var(--type-display) / var(--type-display-lh) var(--font-sans);
--ts-display-bold:var(--w-bold) var(--type-display) / var(--type-display-lh) var(--font-sans);
--ts-header-nav:var(--w-medium) 14px / 21px var(--font-sans);
--ts-header-search:var(--w-regular) 13px / 19.5px var(--font-sans);
--ts-input-phone:var(--w-regular) 15px / 22.5px var(--font-sans);
--ts-balance:var(--w-semibold) var(--type-display) / 40px var(--font-sans);
--ts-tier-chip:var(--w-medium) var(--type-caption) / 14.4px var(--font-sans);
--ts-avatar-phone:var(--w-semibold) 13px / 19.5px var(--font-sans);
--ts-overview-tab:var(--w-regular) 13px / 19.5px var(--font-sans);
--ts-overview-tab-on:var(--w-semibold) 13px / 19.5px var(--font-sans);
--ts-header-button:var(--w-medium) var(--type-body) / var(--type-body-lh) var(--font-sans);
--ts-body-relaxed:var(--w-regular) var(--type-body) / 21px var(--font-sans);
--ts-dashboard-title:var(--w-semibold) var(--type-title) / 24px var(--font-sans);
--ts-body-airy:var(--w-regular) var(--type-body) / 1.55 var(--font-sans);
--ts-disclaimer:var(--w-regular) 12.5px / 20px var(--font-sans);
--ts-page-note:var(--w-regular) 12.5px / 18.75px var(--font-sans);
--ts-title-dash:var(--w-semibold) var(--type-title) / 24px var(--font-sans);
--ts-chip-balance:var(--w-semibold) var(--type-body) / 1.2 var(--font-sans);
--ts-body-wrap:var(--w-regular) var(--type-body) / 1.35 var(--font-sans);
--ts-body-medium-wrap:var(--w-medium) var(--type-body) / 1.35 var(--font-sans);
--ts-body-medium-tight:var(--w-medium) var(--type-body) / var(--type-caption-lh) var(--font-sans);
--ts-body-loose:var(--w-regular) var(--type-body) / 1.5 var(--font-sans);
--ts-caption-wrap:var(--w-regular) var(--type-caption) / 1.35 var(--font-sans);
--ts-caption-semibold-wrap:var(--w-semibold) var(--type-caption) / 1.35 var(--font-sans);
--tracking-chip:.6px;
--radius-header-button:7px;
--ts-copy-loose:var(--w-regular) var(--type-body) / 21px var(--font-sans);
--ts-display-hero:var(--w-semibold) var(--type-display) / 1.08 var(--font-sans);
--ts-footer-link:var(--w-regular) 13px / 20px var(--font-sans);
--ts-footer-link-tablet:var(--w-regular) 13.5px / 20px var(--font-sans);
--ts-footer-label:var(--w-semibold) 11px / 16px var(--font-sans);
--ts-list-search:var(--w-regular) 13px / normal var(--font-sans);
--ts-list-search-phone:var(--w-regular) 15px / normal var(--font-sans);
--ts-footer-small:var(--w-regular) 12.5px / 15px var(--font-sans);
--ts-copy-feature:var(--w-regular) var(--type-body) / 22px var(--font-sans);
--ts-lede:var(--w-regular) var(--type-emphasis) / 23px var(--font-sans);
--ts-title-flat:var(--w-regular) var(--type-title) / var(--type-caption-lh) var(--font-sans);
--ts-copy-compact:var(--w-regular) var(--type-body) / 18px var(--font-sans);
--ts-body-medium-compact:var(--w-medium) var(--type-body) / var(--type-caption-lh) var(--font-sans);
--ts-field-touch:var(--w-regular) var(--type-emphasis) / 18px var(--font-sans);
--ts-field-touch-roomy:var(--w-regular) var(--type-emphasis) / var(--type-body-lh) var(--font-sans);
--ts-display-wide:var(--w-semibold) var(--type-display) / 1.06 var(--font-sans);
--ts-emphasis-roomy:var(--w-regular) var(--type-emphasis) / 1.55 var(--font-sans);
--ts-stat:var(--w-semibold) var(--type-page) / 28px var(--font-sans);
--ts-fine-print:var(--w-regular) 10px / 18px var(--font-sans);
--ts-glyph:var(--w-bold) var(--type-caption) / 20px var(--font-sans);
--ts-badge-number:var(--w-semibold) var(--type-caption) / 1 var(--font-sans);
--ts-body-roomy:var(--w-regular) var(--type-body) / 24px var(--font-sans);
--ts-note:var(--w-regular) var(--type-caption) / 17px var(--font-sans);
--ts-tile-label:var(--w-regular) var(--type-caption) / 15px var(--font-sans);
--ts-copy-tight:var(--w-regular) var(--type-body) / 19px var(--font-sans);
--ts-code:var(--w-regular) var(--type-caption) / var(--type-caption-lh) var(--font-mono);
--ts-code-medium:var(--w-medium) var(--type-caption) / var(--type-caption-lh) var(--font-mono);
--ts-code-semibold:var(--w-semibold) var(--type-caption) / var(--type-caption-lh) var(--font-mono);
--ts-code-hero:var(--w-medium) var(--type-caption) / 20px var(--font-mono);
--ts-sticky-name:var(--w-semibold) 18px / 24px var(--font-sans);
--ts-code-body:var(--w-regular) var(--type-body) / var(--type-body-lh) var(--font-mono);
--ts-code-emphasis-medium:var(--w-medium) var(--type-emphasis) / var(--type-emphasis-lh) var(--font-mono);
--ts-display-tool:var(--w-semibold) var(--type-display) / 1.1 var(--font-sans);
--ts-display-home:var(--w-semibold) 56px / 64px var(--font-sans);
--ts-display-home-tablet:var(--w-semibold) 40px / 46px var(--font-sans);
--ts-lead-home:var(--w-regular) var(--type-title) / var(--type-page-lh) var(--font-sans);
--ts-display-section:var(--w-semibold) var(--type-display) / 1.15 var(--font-sans);
--ts-page-section:var(--w-semibold) var(--type-page) / 1.15 var(--font-sans);
--ts-page-plain:var(--w-semibold) var(--type-page) / normal var(--font-sans);
--ts-caps-label:var(--w-semibold) var(--type-caption) / normal var(--font-sans);
--ts-caption-plain:var(--w-regular) var(--type-caption) / normal var(--font-sans);
--ts-caption-tight:var(--w-regular) var(--type-caption) / 16px var(--font-sans);
--ts-caption-relaxed:var(--w-regular) var(--type-caption) / 19px var(--font-sans);
--ts-caption-loose:var(--w-regular) var(--type-caption) / 20px var(--font-sans);
--tracking-hero-phone:-.8px;
--tracking-hero-home:-.03em;
--ts-display-api-hero:var(--w-semibold) var(--type-display) / 1.02 var(--font-sans);
--ts-display-solid:var(--w-semibold) var(--type-display) / 1 var(--font-sans);
--ts-page-solid:var(--w-semibold) var(--type-page) / 1 var(--font-sans);
--ts-page-tool:var(--w-semibold) var(--type-page) / 1.1 var(--font-sans);
--ts-code-panel:var(--w-regular) var(--type-caption) / 1.6 var(--font-mono);
--ts-caption-medium-panel:var(--w-medium) var(--type-caption) / 1.6 var(--font-sans);
--ts-code-airy:var(--w-regular) var(--type-caption) / 1.55 var(--font-mono);
--ts-code-semibold-airy:var(--w-semibold) var(--type-caption) / 1.55 var(--font-mono);
--ts-caption-airy:var(--w-regular) var(--type-caption) / 1.55 var(--font-sans);
--ts-caption-medium-airy:var(--w-medium) var(--type-caption) / 1.55 var(--font-sans);
--ts-caption-semibold-airy:var(--w-semibold) var(--type-caption) / 1.55 var(--font-sans);
--ts-kbd:var(--w-medium) var(--type-caption) / 1 var(--font-mono);
--ts-body-semibold-snug:var(--w-semibold) var(--type-body) / 1.25 var(--font-sans);
--ts-caption-semibold-snug:var(--w-semibold) var(--type-caption) / 1.25 var(--font-sans);
--ts-code-plain:var(--w-regular) var(--type-caption) / normal var(--font-mono);
--tracking-band:-.025em;
--ts-page-title:var(--ts-page-bold);
--ts-section-title:var(--ts-title-semibold);
--ts-subtitle:var(--ts-emphasis-semibold);
--ts-section:var(--ts-caption);
--ts-label:var(--ts-caption);
--ts-value:var(--ts-caption-medium);
--ts-table-header:var(--ts-caption-semibold);
--ts-table-cell:var(--ts-caption);
--ts-button:var(--ts-body-medium);
--ts-button-small:var(--ts-caption-medium);
--focus-ring:2px solid var(--brand);
--ts-nav:var(--ts-body-medium);
--ts-team-name:var(--w-semibold) var(--type-body) / normal var(--font-sans);
--ts-team-avatar:var(--w-semibold) 13px / normal var(--font-sans);
--ts-meta:var(--ts-caption);
--ts-chip:var(--ts-caption-medium);
--space-1:4px;
--space-2:8px;
--space-3:12px;
--space-4:16px;
--space-6:24px;
--select-box-size:18px;
--select-box-border:1.5px;
--select-col-width:44px;
--tease-cover-width:63%;
--tease-card-top:var(--space-2);
--select-hit-large:28px;
--space-8:32px;
--space-10:40px;
--space-12:48px;
--space-band-x:18px;
--search-field-height:56px;
--search-field-height-phone:48px;
--site-header-height:61px;
--space-sidenav:10px;
--sticky-band-height:52px;
--dock-lift:60px;
--sticky-band-live-height:var(--sticky-band-height);
--table-pin-width:0px;
--staff-strip-h:53px;
--notice-h:0px;
--notice-vis:0px;
--frame-top:calc(var(--site-header-height) + var(--notice-h));
--frame-side:0px;
--space-band-gap:14px;
--space-header-cta:14px;
--space-tap-bleed:2px;
--space-band-gap-phone:10px;
--space-drawer-row-y:10px;
--space-drawer-row-x:6px;
--space-drawer-row-gap:2px;
--radius-control-base:6px;
--radius-control:var(--radius-control-base);
--radius-field:10px;
--radius-card:14px;
--radius-pill:9999px;
--shadow-card:0 2px 20px 0 #0000000a;
--shadow-ring:0 0 0 3px var(--lavender-300);
--shadow-pop:0 8px 28px 0 #1018281a;
--shadow-page:0 8px 24px #1018281f;
--gradient-stage-neutral:linear-gradient(160deg, var(--surface-1) 0%, var(--border) 100%);
--shadow-thumb:0 2px 8px #19283924;
--scrim:#19283966;
--scrim-spot:#192839a3;
--scrim-sheet:#1928393d;
--scrim-sheet-over:#19283929;
--blur-sheet:2px;
--spot-top:16vh;
--scrim-strong:#000000e0;
--on-scrim-dim:#fffc;
--on-scrim-faint:#fff9;
--segment-hover:#ffffffb3;
--shadow-dialog:0 20px 60px #10182838;
--shadow-segment:0 1px 2px #1018281a;
--shadow-sheet:0 -8px 40px #1018282e;
--shadow-lift:0 8px 24px #10182814, 0 1px 2px #1018280f;
--shadow-paper:0 16px 40px #10182824;
--shadow-messenger:0 0 0 1px var(--border), 0 2px 8px #1018280f, 0 5px 40px #1018282e;
--gradient-stage-us:linear-gradient(160deg, var(--lavender-200) 0%, var(--rust-tint) 100%);
--motion-press:.1s;
--motion-hover:.12s;
--motion-open:.18s;
--motion-close:.12s;
--motion-move:.2s;
--motion-reveal:.24s;
--motion-sheet:.32s;
--ease-out:cubic-bezier(.23, 1, .32, 1);
--ease-move:cubic-bezier(.4, 0, .2, 1);
--motion-nudge:.36s;
--motion-nudge-delay:.15s;
--ease-nudge:cubic-bezier(.42, 0, .58, 1);
--press-scale:.97;
--motion-messenger-open:.3s;
--motion-messenger-fade:83ms;
--motion-messenger-rise:.32s;
--motion-messenger-stagger:40ms;
--motion-launcher-hover:.25s;
--motion-launcher-press:.134s;
--ease-messenger-open:cubic-bezier(0, 1.2, 1, 1);
--ease-messenger-rise:cubic-bezier(.2, .8, .2, 1);
--ease-launcher-hover:cubic-bezier(.33, 0, 0, 1);
--ease-launcher-press:cubic-bezier(.45, 0, .2, 1)
Shell cwd was reset to d:\cin-checker
```

</details>

**Claude:**

The fonts are **Geist** and **Geist Mono**. Next I'll match the real button, input, pill and table rules to what's on the compliance-check page:

<details><summary>Bash: Confirm fonts and find the tool page's markup</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
cd "$W/css"
echo "=== @font-face"; grep -o -E '@font-face\{[^}]*\}' 3ovc0x3xb-pe8.css | sed -E 's/src:[^;]*;//' | head -4
echo "=== where the 1ms motion block sits:"; grep -o -E '.{80}--motion-press:1ms' 1qjghmjhb24rs.css | head -2
echo "=== class naming style (sample):"; grep -o -E '\.[A-Za-z0-9_-]+module__[A-Za-z0-9_-]+' *.css | cut -d: -f2 | sort -u | head -15
echo "=== HTML around the search button on the tool page:"
python - "$W/page1.html" <<'EOF'
import re,sys,html
s=open(sys.argv[1],encoding='utf-8').read()
for pat in [r'<input[^>]*>', r'<button[^>]*>(?:(?!</button>).){0,200}Search(?:(?!</button>).){0,40}</button>', r'Free Tool', r'WHAT YOU GET|What you get', r'Filed 49 days late|days late']:
    for m in list(re.finditer(pat,s,re.S|re.I))[:2]:
        a=max(0,m.start()-300); print('--',pat[:30]); print(s[a:m.end()+150].replace('\n',' ')[:700]); print()
EOF
```

description:

```text
Confirm fonts and find the tool page's markup
```

Result:

```text
Exit code 1
=== @font-face
@font-face{font-family:geist;font-display:optional;font-weight:100 900}
@font-face{font-family:geist Fallback;ascent-override:94.56%;descent-override:27.76%;line-gap-override:0.0%;size-adjust:106.28%}
@font-face{font-family:geistMono;font-display:optional;font-weight:100 900}
@font-face{font-family:geistMono Fallback;ascent-override:76.43%;descent-override:22.43%;line-gap-override:0.0%;size-adjust:131.49%}
=== where the 1ms motion block sits:
-press:cubic-bezier(.45, 0, .2, 1)}@media (prefers-reduced-motion:reduce){:root{--motion-press:1ms
=== class naming style (sample):
=== HTML around the search button on the tool page:
-- <input[^>]*>
><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" data-icon="search" style="flex-shrink:0"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4"></path></svg><input id="cc-search" type="search" class="O3_XYq_input" aria-label="Search companies" placeholder="Company name, CIN, LLPIN, FCRN, company PAN or GSTIN" autoComplete="off" maxLength="200" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="_R_199bsnpfrb5thb_" name="q" value=""/><button type="submit" class="O3_XYq_go" title="Search">Search</button></div></form></div></div

-- <button[^>]*>(?:(?!</button>).
 id="cc-search" type="search" class="O3_XYq_input" aria-label="Search companies" placeholder="Company name, CIN, LLPIN, FCRN, company PAN or GSTIN" autoComplete="off" maxLength="200" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="_R_199bsnpfrb5thb_" name="q" value=""/><button type="submit" class="O3_XYq_go" title="Search">Search</button></div></form></div></div><p class="_28m1aW_searchHint">A CIN, LLPIN, FCRN, company PAN or GSTIN goes straight to the company.</p><p class="_28m1aW_sea

-- Free Tool
1-1h5"></path></svg></span><span class="om6ePW_itemDesc">Live status of search, payments, documents, the API and more.</span></span></a></div></div><div class="om6ePW_menuWrap"><button type="button" class="om6ePW_label  om6ePW_labelActive" aria-expanded="false" aria-controls="_R_2b5thb_-Free-Tools">Free Tools<span class="om6ePW_chev "><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round

-- Free Tool
atform">API Platform</a><a href="https://api.filesure.in/portal/docs" target="_blank" rel="noopener noreferrer">Docs</a><a href="/api-platform/data">Data coverage</a><a href="https://status.filesure.in" target="_blank" rel="noopener noreferrer">Status</a></div></div><div><p class="_8uqanG_colTitle">FREE TOOLS</p><div class="_8uqanG_links"><a href="/tools/compliance-check" target="_blank" rel="noopener noreferrer">Compliance Check</a><a href="/xbrl-viewer"

-- WHAT YOU GET|What you get
Traceback (most recent call last):
  File "<stdin>", line 5, in <module>
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\encodings\cp1252.py", line 19, in encode
    return codecs.charmap_encode(input,self.errors,encoding_table)[0]
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
UnicodeEncodeError: 'charmap' codec can't encode character '\u20b9' in position 4: character maps to <undefined>
```

</details>

<details><summary>Bash: Find the class names used on the tool page</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
cat > "$W/ctx.py" <<'EOF'
# Usage: ctx.py page.html "text1" "text2" ... -> prints the tags/classes just before each text
import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
for t in sys.argv[2:]:
    i=s.find(t)
    if i<0: print('## NOT FOUND:',t); continue
    chunk=s[max(0,i-700):i+len(t)+80]
    tags=re.findall(r'<(\w+)([^>]*)>',chunk)
    print('##',t)
    for name,attrs in tags[-8:]:
        c=re.search(r'class="([^"]*)"',attrs)
        print('  <%s> %s' % (name, c.group(1) if c else ''))
EOF
cat > "$W/rules.py" <<'EOF'
# Usage: rules.py cssdir class1 class2 ... -> prints every CSS rule whose selector mentions the class
import re,sys,glob,os
css=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(sys.argv[1],'*.css'))))
for cls in sys.argv[2:]:
    print('######',cls)
    seen=set()
    for m in re.finditer(r'([^{}]*\.'+re.escape(cls)+r'(?![\w-])[^{}]*)\{([^{}]*)\}',css):
        r=(m.group(1).strip()[-120:],m.group(2))
        if r in seen: continue
        seen.add(r); print(' ',r[0],'{',r[1][:600],'}')
EOF
export PYTHONIOENCODING=utf-8
python "$W/ctx.py" "$W/page1.html" "Search without sign-in" "compliance status" "Search a company" "WHAT YOU" "Data updated" "days late" "days overdue" "Filed on time" "Book a demo" "Get Started" "Companies covered" "Annual filing status" "Every year, filed or not"
```

description:

```text
Find the class names used on the tool page
```

Result:

```text
## Search without sign-in
  <div> _28m1aW_page
  <section> _28m1aW_hero
  <div> _28m1aW_heroPad
  <div> _28m1aW_heroGrid
  <div> _28m1aW_minw
  <p> _28m1aW_badge
  <span> _28m1aW_badgeDot
  <h1> _28m1aW_h1
## compliance status
  <div> _28m1aW_heroPad
  <div> _28m1aW_heroGrid
  <div> _28m1aW_minw
  <p> _28m1aW_badge
  <span> _28m1aW_badgeDot
  <h1> _28m1aW_h1
  <span> _28m1aW_h1Accent
  <p> _28m1aW_lede
## Search a company
  <svg> 
  <path> 
  <span> om6ePW_itemText
  <span> om6ePW_itemTitle
  <span> om6ePW_itemDesc
  <a> om6ePW_label 
  <div> om6ePW_right
  <button> TmMThq_pill
## WHAT YOU
  <div> _28m1aW_statRule
  <div> 
  <p> _28m1aW_statValue
  <p> _28m1aW_statLabel
  <div> _28m1aW_teaserCol
  <div> _28m1aW_card
  <p> _28m1aW_eyebrow
  <div> _28m1aW_teaserFresh
## Data updated
  <div> _28m1aW_teaserCol
  <div> _28m1aW_card
  <p> _28m1aW_eyebrow
  <div> _28m1aW_teaserFresh
  <svg> 
  <path> 
  <span> 
  <div> _28m1aW_teaserRows
## days late
  <div> _28m1aW_teaserRows
  <div> _28m1aW_teaserRow
  <span> _28m1aW_minwFlex
  <span> _28m1aW_teaserForm
  <span> _28m1aW_teaserFy
  <span> _28m1aW_pill _28m1aW_pill-warn
  <span> _28m1aW_pillDot
  <span> _28m1aW_teaserFee
## days overdue
  <span> _28m1aW_teaserFee
  <div> _28m1aW_teaserRow
  <span> _28m1aW_minwFlex
  <span> _28m1aW_teaserForm
  <span> _28m1aW_teaserFy
  <span> _28m1aW_pill _28m1aW_pill-bad
  <span> _28m1aW_pillDot
  <span> _28m1aW_teaserFee
## Filed on time
  <span> _28m1aW_teaserFee
  <div> _28m1aW_teaserRow
  <span> _28m1aW_minwFlex
  <span> _28m1aW_teaserForm
  <span> _28m1aW_teaserFy
  <span> _28m1aW_pill _28m1aW_pill-good
  <span> _28m1aW_pillDot
  <span> _28m1aW_teaserFee
## Book a demo
  <circle> 
  <path> 
  <span> 
  <button> TmMThq_icon om6ePW_searchIcon
  <svg> 
  <circle> 
  <path> 
  <a> om6ePW_demo
## Get Started
  <circle> 
  <path> 
  <a> om6ePW_demo
  <svg> 
  <rect> 
  <path> 
  <span> om6ePW_demoLabel
  <button> om6ePW_cta
## Companies covered
  <p> _28m1aW_searchNote
  <div> _28m1aW_stats
  <div> 
  <p> _28m1aW_statValue
  <p> _28m1aW_statLabel
  <div> _28m1aW_statRule
  <div> 
  <p> _28m1aW_statValue
## Annual filing status
  <span> _28m1aW_teaserFee
  <p> _28m1aW_teaserNote
  <section> _28m1aW_sectionGrey
  <div> _28m1aW_sectionInner
  <p> _28m1aW_kicker
  <h2> _28m1aW_sectionTitle
  <div> _28m1aW_featureGrid
  <div> _28m1aW_card
## Every year, filed or not
  <div> _28m1aW_featureGrid
  <div> _28m1aW_card
  <span> _28m1aW_roundIcon
  <svg> 
  <rect> 
  <path> 
  <h3> _28m1aW_cardTitle
  <p> _28m1aW_cardBody
```

</details>

<details><summary>Bash: Read the CSS rules for the tool page's parts</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
export PYTHONIOENCODING=utf-8
python "$W/rules.py" "$W/css" _28m1aW_page _28m1aW_heroPad _28m1aW_heroGrid _28m1aW_badge _28m1aW_h1 _28m1aW_h1Accent _28m1aW_lede _28m1aW_card _28m1aW_eyebrow _28m1aW_pill _28m1aW_pill-warn _28m1aW_pill-bad _28m1aW_pill-good _28m1aW_pillDot _28m1aW_teaserRow _28m1aW_teaserForm _28m1aW_teaserFy _28m1aW_teaserFee _28m1aW_teaserFresh _28m1aW_sectionGrey _28m1aW_sectionInner _28m1aW_kicker _28m1aW_sectionTitle _28m1aW_searchHint _28m1aW_statValue _28m1aW_statLabel 2>&1 | cut -c1-700
```

description:

```text
Read the CSS rules for the tool page's parts
```

Result:

```text
###### _28m1aW_page
  ._28m1aW_page { background:var(--neutral-0) }
###### _28m1aW_heroPad
  ._28m1aW_heroPad { max-width:1200px;padding:var(--space-12) var(--space-8) var(--space-8);margin:0 auto }
  ._28m1aW_heroPad { padding:var(--space-6) var(--space-4) }
###### _28m1aW_heroGrid
  ._28m1aW_heroGrid { gap:var(--space-12);grid-template-columns:minmax(0,1fr) minmax(0,364px);align-items:start;display:grid }
  ._28m1aW_heroGrid { display:block }
###### _28m1aW_badge
  ._28m1aW_badge { align-items:center;gap:var(--space-2);height:28px;padding:0 var(--space-3);border-radius:var(--radius-pill);background:var(--rust-tint);border:1px solid var(--rust-300);color:var(--rust-500);font:var(--ts-caption-medium);margin:0;display:inline-flex }
###### _28m1aW_h1
  ._28m1aW_h1 { margin:var(--space-3) 0 0;max-width:760px;font:var(--ts-display-tool);letter-spacing:var(--tracking-hero-wide);color:var(--text-primary);text-wrap:balance }
  ._28m1aW_h1 { letter-spacing:var(--tracking-hero-phone) }
###### _28m1aW_h1Accent
  ._28m1aW_h1Accent { color:var(--brand) }
###### _28m1aW_lede
  ._28m1aW_lede { margin:var(--space-4) 0 0;max-width:640px;font:var(--ts-emphasis-roomy);color:var(--text-secondary);text-wrap:pretty }
###### _28m1aW_card
  ._28m1aW_card { padding:var(--space-4);border-radius:var(--radius-card);border:1px solid var(--border);background:var(--neutral-0);box-shadow:var(--shadow-card) }
###### _28m1aW_eyebrow
  ._28m1aW_eyebrow,._28m1aW_kicker { font:var(--ts-caps-label);letter-spacing:var(--tracking-caps-wide);margin:0 }
  ._28m1aW_eyebrow { color:var(--text-hint) }
###### _28m1aW_pill
  ._28m1aW_pill { align-items:center;gap:var(--space-1);padding:var(--space-1) var(--space-2);border-radius:var(--radius-pill);font:var(--ts-caption-medium);white-space:nowrap;flex-shrink:0;display:inline-flex }
###### _28m1aW_pill-warn
  ._28m1aW_pill-warn { background:var(--rust-tint);border:1px solid var(--rust-300);color:var(--rust-500) }
###### _28m1aW_pill-bad
  ._28m1aW_pill-bad { background:var(--error-tint);border:1px solid var(--error-border);color:var(--error-500) }
###### _28m1aW_pill-good
  ._28m1aW_pill-good { background:var(--success-tint);border:1px solid var(--success-200);color:var(--success-ink) }
###### _28m1aW_pillDot
  ._28m1aW_pillDot { border-radius:var(--radius-pill);background:currentColor;width:6px;height:6px }
###### _28m1aW_teaserRow
  ._28m1aW_teaserRow { align-items:center;gap:var(--space-3);padding:var(--space-3) var(--space-1);border-bottom:1px solid var(--surface-3);display:flex }
###### _28m1aW_teaserForm
  ._28m1aW_teaserForm { font:var(--ts-body-semibold);color:var(--text-primary);display:block }
###### _28m1aW_teaserFy
  ._28m1aW_teaserFy { margin-top:var(--space-1);font:var(--ts-caption-plain);color:var(--text-hint);display:block }
###### _28m1aW_teaserFee
  ._28m1aW_teaserFee { text-align:right;width:64px;font:var(--ts-caption);color:var(--text-secondary);font-variant-numeric:tabular-nums;flex-shrink:0 }
###### _28m1aW_teaserFresh
  ._28m1aW_teaserFresh { align-items:center;gap:var(--space-2);margin-top:var(--space-3);padding:var(--space-3);border-radius:var(--radius-control);background:var(--success-tint);border:1px solid var(--success-200);color:var(--success-ink);font:var(--ts-body-semibold);display:flex }
###### _28m1aW_sectionGrey
  ._28m1aW_sectionGrey,._28m1aW_sectionWhite { border-bottom:1px solid var(--border) }
  ._28m1aW_sectionGrey { background:var(--surface-1) }
###### _28m1aW_sectionInner
  ._28m1aW_sectionInner,._28m1aW_faqInner { max-width:1200px;padding:var(--space-12) var(--space-8);margin:0 auto }
  ._28m1aW_sectionInner,._28m1aW_faqInner { padding:var(--space-8) var(--space-4) }
###### _28m1aW_kicker
  ._28m1aW_eyebrow,._28m1aW_kicker { font:var(--ts-caps-label);letter-spacing:var(--tracking-caps-wide);margin:0 }
  ._28m1aW_kicker { color:var(--rust-500) }
###### _28m1aW_sectionTitle
  ._28m1aW_sectionTitle { margin:var(--space-3) 0 0;font:var(--ts-display-section);letter-spacing:var(--tracking-cta-wide);color:var(--text-primary);text-wrap:balance }
  ._28m1aW_sectionTitle { font:var(--ts-page-section) }
###### _28m1aW_searchHint
  ._28m1aW_searchHint { margin:var(--space-2) 0 0;font:var(--ts-caption);color:var(--text-muted) }
###### _28m1aW_statValue
  ._28m1aW_statValue { font:var(--ts-stat);letter-spacing:var(--tracking-cta-title);color:var(--text-primary) }
###### _28m1aW_statLabel
  ._28m1aW_statLabel { font:var(--ts-caption-relaxed);color:var(--text-hint) }
```

</details>

<details><summary>Bash: Read search field, header button rules and breakpoints</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
export PYTHONIOENCODING=utf-8
echo "O3_XYq classes on the page:"; grep -o -E 'O3_XYq_[A-Za-z0-9_-]+' "$W/page1.html" | sort -u | tr '\n' ' '; echo
echo "label class:"; grep -o -E '<[a-z]+ [^>]*class="[^"]*"[^>]*>Search a company' "$W/page1.html" | head -2
python "$W/rules.py" "$W/css" O3_XYq_field O3_XYq_box O3_XYq_wrap O3_XYq_input O3_XYq_go om6ePW_demo om6ePW_cta _28m1aW_searchLabel 2>&1 | cut -c1-900
echo "=== media query breakpoints used (count):"
cat "$W"/css/*.css | grep -o -E '@media[^{]*' | sort | uniq -c | sort -rn | head -12
echo "=== which media wraps heroGrid display:block"
cat "$W"/css/*.css | grep -o -E '@media[^{]*\{[^@]{0,400}_28m1aW_heroGrid\{display:block' | cut -c1-80
```

description:

```text
Read search field, header button rules and breakpoints
```

Result:

```text
O3_XYq classes on the page:
O3_XYq_anchor O3_XYq_card O3_XYq_field O3_XYq_go O3_XYq_input O3_XYq_wrap 
label class:
<p class="_28m1aW_lede">Search a company
<label for="cc-search" class="_28m1aW_searchLabel">Search a company
###### O3_XYq_field
  .O3_XYq_field { align-items:center;gap:var(--space-2);height:var(--search-field-height);min-width:0;padding:0 var(--space-2) 0 var(--space-4);color:var(--text-muted);background:0 0;display:flex }
  .O3_XYq_small .O3_XYq_field { height:var(--search-field-height-phone) }
  .O3_XYq_field { height:var(--search-field-height-phone) }
###### O3_XYq_box
###### O3_XYq_wrap
  .O3_XYq_wrap { text-align:left;width:100%;max-width:680px;margin-inline:auto;position:relative }
###### O3_XYq_input
  .O3_XYq_input { width:0;min-width:0;height:100%;font:var(--ts-emphasis);color:var(--text-primary);background:0 0;border:0;outline:0;flex:1;padding:0 }
  .O3_XYq_input::placeholder { color:var(--text-muted);opacity:1 }
  .O3_XYq_small .O3_XYq_input { font:var(--ts-body) }
  .O3_XYq_small .O3_XYq_input { font:var(--ts-emphasis) }
  .O3_XYq_sheet .O3_XYq_input { font:var(--ts-emphasis) }
###### O3_XYq_go
  .O3_XYq_go { height:var(--space-10);padding:0 var(--space-6);border-radius:var(--radius-control);background:var(--brand);color:var(--neutral-0);font:var(--ts-body-semibold);cursor:pointer;border:0;flex-shrink:0 }
  .O3_XYq_go:hover:not(:disabled) { background:var(--brand-hover) }
  .O3_XYq_go:disabled { opacity:.7 }
  .O3_XYq_small .O3_XYq_go { height:var(--space-8) }
  .O3_XYq_go { padding:0 var(--space-4) }
  .O3_XYq_sheet .O3_XYq_go { display:none }
###### om6ePW_demo
  .om6ePW_demo { justify-content:center;align-items:center;gap:var(--space-2);border:1px solid var(--brand);border-radius:var(--radius-header-button);min-width:36px;height:36px;color:var(--brand);font:var(--ts-header-button);white-space:nowrap;padding:0;text-decoration:none;display:none }
  .om6ePW_demo:hover { background:var(--lavender-hover-bg);text-decoration:none }
  .om6ePW_demo { box-sizing:border-box;height:44px;margin:0 calc(-1 * var(--space-1));padding:0 var(--space-4);border:var(--space-1) solid transparent;box-shadow:inset 0 0 0 1px var(--brand);background-clip:padding-box;display:inline-flex }
  .om6ePW_search,.om6ePW_demo { display:inline-flex }
  .om6ePW_demo { padding:0 var(--space-4) }
###### om6ePW_cta
  .om6ePW_cta { height:36px;padding:0 var(--space-header-cta);border-radius:var(--radius-header-button);background:var(--brand);color:var(--neutral-0);font:var(--ts-header-button);white-space:nowrap;cursor:pointer;border:0;align-items:center;text-decoration:none;display:inline-flex }
  .om6ePW_cta:hover { background:var(--brand-hover);color:var(--neutral-0);text-decoration:none }
  .om6ePW_cta { box-sizing:border-box;height:44px;margin:0 calc(-1 * var(--space-1));border:var(--space-1) solid transparent;background-clip:padding-box }
###### _28m1aW_searchLabel
  ._28m1aW_searchLabel { margin-bottom:var(--space-1);font:var(--ts-caps-label);letter-spacing:var(--tracking-caps-wide);color:var(--text-hint);display:block }
=== media query breakpoints used (count):
     76 @media (max-width:640px)
     27 @media (max-width:700px)
     22 @media (prefers-reduced-motion:reduce)
     20 @media (max-width:767px)
     12 @media (min-width:641px)
      8 @media (max-width:900px)
      8 @media (max-width:600px)
      7 @media (max-width:720px)
      5 @media (max-width:480px)
      5 @media (max-width:389px)
      5 @media (max-width:374px)
      5 @media (max-width:1050px)
=== which media wraps heroGrid display:block
@media (max-width:640px){._28m1aW_stripInner{padding:var(--space-2) var(--space-
```

</details>

<details><summary>Bash: Find the search box card and table styles</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
export PYTHONIOENCODING=utf-8
python "$W/rules.py" "$W/css" O3_XYq_card 2>&1 | cut -c1-700
python - "$W/css" <<'EOF'
import re,glob,os,sys
css=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(sys.argv[1],'*.css'))))
print('=== rules using table tokens or th/td selectors (first 30)')
n=0
for m in re.finditer(r'([^{}]+)\{([^{}]*)\}',css):
    sel,body=m.group(1).strip(),m.group(2)
    if ('--ts-table' in body) or re.search(r'(^|[\s>,])(th|td|thead|tbody|table)\b',sel):
        print(' ',sel[-110:],'{',body[:300],'}'); n+=1
        if n>=30: break
EOF
```

description:

```text
Find the search box card and table styles
```

Result:

```text
###### O3_XYq_card
  .O3_XYq_card { border:1px solid var(--border-input);border-radius:var(--radius-card);background:var(--neutral-0);box-shadow:var(--shadow-card);flex-direction:column;display:flex;overflow:hidden }
  .O3_XYq_card:focus-within { border-color:var(--brand);box-shadow:0 0 0 3px var(--lavender-tint) }
  .O3_XYq_sheet .O3_XYq_card { min-width:0;box-shadow:none;border-radius:var(--radius-control);flex:1 }
  .O3_XYq_sheet .O3_XYq_card:focus-within { box-shadow:none }
=== rules using table tokens or th/td selectors (first 30)
  td .Rw3naG_status { white-space:nowrap;overflow-wrap:normal }
  .Rw3naG_sTable thead .Rw3naG_sRow>th.Rw3naG_sHeadQuiet { font:var(--ts-caption-medium);color:var(--text-muted) }
  .Rw3naG_sRow>th[scope=row].Rw3naG_sSub { font:var(--ts-caption);color:var(--text-primary) }
  .Rw3naG_sTable thead .Rw3naG_sRow>th.Rw3naG_sHeadQuiet { font:var(--ts-caption-medium);color:var(--text-muted) }
  .Rw3naG_sTable thead .Rw3naG_sRow>th.Rw3naG_sYear { font:var(--ts-caption-semibold);color:var(--text-primary) }
  .Rw3naG_sRowYears>td .Rw3naG_sBar { margin-left:auto }
  .Rw3naG_sRow>th { overflow-wrap:anywhere;min-width:0;font:var(--ts-caption-semibold);text-align:left;color:var(--text-primary) }
  .Rw3naG_sRow>th[scope=row] { font:var(--ts-caption) }
  .Rw3naG_sRow>th.Rw3naG_sYear { font:var(--ts-caption-semibold);color:var(--text-primary);flex-direction:column;align-items:flex-end;display:flex }
  .Rw3naG_sRow>th[scope=row].Rw3naG_sQuiet { font:var(--ts-caption-semibold);color:var(--text-muted) }
  .Rw3naG_sRow>th[scope=row].Rw3naG_sSecond { color:var(--text-secondary) }
  .Rw3naG_sRow>th[scope=row].Rw3naG_sMeta { font:var(--ts-caption-medium);color:var(--text-muted) }
  .Rw3naG_sTable thead,.Rw3naG_sTable tbody { display:block }
  .Rw3naG_sRow>td,.Rw3naG_sRow>th[scope=row] { padding:0 }
  .Rw3naG_sStrong,.Rw3naG_sRow>th[scope=row].Rw3naG_sStrong { font:var(--ts-caption-semibold) }
  .Rw3naG_finT th,.Rw3naG_finT td { box-sizing:border-box;padding:var(--space-2) var(--space-3);border-bottom:1px solid var(--border);vertical-align:top }
  .Rw3naG_finT thead th { background:var(--surface-1);font-weight:var(--w-semibold);text-align:right;vertical-align:bottom;white-space:nowrap;font-variant-numeric:tabular-nums }
  .Rw3naG_finT thead th.Rw3naG_finLc { text-align:left;font-weight:var(--w-medium);color:var(--text-muted);white-space:normal }
  .Rw3naG_finT tbody th { text-align:left;font-weight:var(--w-regular);overflow-wrap:anywhere }
  .Rw3naG_finT tbody td { text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums }
  .Rw3naG_finT tbody tr:last-child th,.Rw3naG_finT tbody tr:last-child td { border-bottom:0 }
  .Rw3naG_finT tbody tr:hover th,.Rw3naG_finT tbody tr:hover td { background:var(--surface-2) }
  .Rw3naG_finT tbody td.Rw3naG_finNeg,.Rw3naG_finT tr.Rw3naG_finKept td.Rw3naG_finNeg { color:var(--error-500) }
  .Rw3naG_finT th,.Rw3naG_finT td { padding-left:var(--space-2);padding-right:var(--space-2) }
  .Rw3naG_finT tr.Rw3naG_finH th { padding-top:var(--space-4);font-weight:var(--w-semibold);color:var(--text-muted) }
  .Rw3naG_finT tr.Rw3naG_finH:hover th { background:0 0 }
  .Rw3naG_finT tr.Rw3naG_finTotal th,.Rw3naG_finT tr.Rw3naG_finTotal td { font-weight:var(--w-semibold);background:var(--surface-1) }
  .Rw3naG_finT tr.Rw3naG_finKept th,.Rw3naG_finT tr.Rw3naG_finKept td,.Rw3naG_finT tr.Rw3naG_finGap th { color:var(--text-secondary) }
  .Rw3naG_finT tr.Rw3naG_finDet th,.Rw3naG_finT tr.Rw3naG_finDet td { color:var(--text-secondary);background:var(--surface-2) }
  .Rw3naG_finT tr.Rw3naG_finD1 th { padding-left:var(--space-12) }
```

</details>

<details><summary>Bash: Work out which page the table styles belong to</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
for f in page1 page2; do echo "$f: Rw3naG uses: $(grep -o 'Rw3naG_' "$W/$f.html" | wc -l), <table>: $(grep -o '<table' "$W/$f.html" | wc -l), <dl>: $(grep -o '<dl' "$W/$f.html" | wc -l)"; done
echo "which CSS file holds Rw3naG:"; grep -l 'Rw3naG_' "$W"/css/*.css | xargs -n1 basename
echo "is that file linked from page1/page2?"; for f in page1 page2; do grep -o -E '/_next/static/chunks/[^"]+\.css' "$W/$f.html" | xargs -n1 basename | grep -c "$(grep -l 'Rw3naG_' "$W"/css/*.css | head -1 | xargs basename)" ; done
echo "=== tables on the home page (classes):"
export PYTHONIOENCODING=utf-8
python - "$W/page2.html" <<'EOF'
import re,sys
s=open(sys.argv[1],encoding='utf-8').read()
for m in re.finditer(r'<table[^>]*>',s):
    print(m.group(0)[:200])
    seg=s[m.start():m.start()+3000]
    print('   th classes:',sorted(set(re.findall(r'<th[^>]*class="([^"]*)"',seg)))[:6])
    print('   td classes:',sorted(set(re.findall(r'<td[^>]*class="([^"]*)"',seg)))[:6])
    print('   text sample:',re.sub(r'<[^>]+>',' ',seg)[:300].split())
EOF
```

description:

```text
Work out which page the table styles belong to
```

Result:

```text
page1: Rw3naG uses: 0, <table>: 2, <dl>: 1
page2: Rw3naG uses: 0, <table>: 4, <dl>: 10
which CSS file holds Rw3naG:
sarvesh
0r79uyf1u2md5.css
is that file linked from page1/page2?
0
0
=== tables on the home page (classes):
<table class="qxToxq_growth">
   th classes: []
   td classes: ['qxToxq_growthN']
   text sample: ['AOC-4', '·', 'standalone', 'Revenue', 'Profit', 'after', 'tax', 'FY2022', '₹4,45,375.00', 'Cr', '+68%', '₹39,084.00', 'Cr', '+22.4%', 'FY2023', '₹5,41,791.00', 'Cr', '+21.6%', '₹44,205.00', 'Cr', '+13.1%', 'FY2024', '₹5,47,942.00', 'Cr', '+1.1%', '₹42,042.00', 'Cr', '−4.9%', 'FY2025', '₹5,32,792.00', 'Cr', '−2.8%', '₹35,262.00', 'Cr', '−']
<table class="eWV66q_table">
   th classes: ['eWV66q_t-date eWV66q_thMenu   ', 'eWV66q_t-entity eWV66q_thMenu   ', 'eWV66q_t-status eWV66q_thMenu   ', 'eWV66q_t-text eWV66q_thMenu   ']
   td classes: []
   text sample: ['Roles', 'Company', 'Role', 'From', 'To', 'Company', 'status', 'Type', '<svg', 'viewBox="0', '0', '24', '24"', 'width="12"', 'height="12"', 'fill="none"', 'stroke="currentColor"', 'stroke-width="1.8"', 'stroke-linecap="round"', 'stroke-linejoin="round"', 'aria-hidden="true"', 'focusable="false"', 'data-icon="chevro']
<table class="eWV66q_table">
   th classes: ['eWV66q_t-date eWV66q_thMenu   ', 'eWV66q_t-entity eWV66q_thMenu   ', 'eWV66q_t-text eWV66q_thMenu   ']
   td classes: ['eWV66q_t-date      ', 'eWV66q_t-entity      ']
   text sample: ['Related', 'directors', 'Person', 'Contact', 'In', 'common', 'Their', 'roles', 'Krishnamurthy', 'Venugopala', 'Tenneti', 'DIN', '01338477', '*******000', '<']
<table class="eWV66q_table">
   th classes: ['eWV66q_t-date eWV66q_thMenu   ', 'eWV66q_t-entity eWV66q_thMenu   ', 'eWV66q_t-text eWV66q_thMenu   ']
   td classes: ['eWV66q_t-date      ', 'eWV66q_t-entity      ', 'eWV66q_t-text eWV66q_wide     ']
   text sample: ['Related', 'companies', 'Company', 'In', 'common', 'Shared', 'people', 'Ola', 'Fleet', 'Technologies', 'Private', 'Limited', 'U63090KA2012PTC157478', '3', 'of', '4', 'people', 'Guggilam', 'Rajagopalan', 'Arun', 'Kumar', 'DIN', '01874769', '·', 'Director/Designated', 'Partner', '*******000', '<svg', 'viewBox="0', '0', '24', '24"', 'w']
```

</details>

**Claude:**

The home page has real data tables, so I'm reading their CSS, plus the tool page's own tables and key/value lists:

<details><summary>Bash: List tables and key/value lists on both pages</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
export PYTHONIOENCODING=utf-8
python - "$W/page1.html" "$W/page2.html" <<'EOF'
import re,sys
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read()
    print('=====',f[-10:])
    for tag in ['table','dl']:
        for m in list(re.finditer(r'<'+tag+r'[^>]*>',s))[:3]:
            seg=s[m.start():m.start()+1500]
            print(tag, m.group(0)[:120], '| child classes:', sorted(set(re.findall(r'class="([^"]*)"',seg)))[:8])
            print('    text:', ' '.join(re.sub(r'<[^>]+>',' ',seg).split())[:200])
EOF
```

description:

```text
List tables and key/value lists on both pages
```

Result:

```text
===== page1.html
table <table class="_28m1aW_feeTable"> | child classes: ['_28m1aW_factLabel', '_28m1aW_feeSmall', '_28m1aW_feeSmallTop', '_28m1aW_feeTable', '_28m1aW_pre2015']
    text: Less than ₹1,00,000, or no share capital ₹200 ₹1,00,000 – ₹4,99,999 ₹300 ₹5,00,000 – ₹24,99,999 ₹400 ₹25,00,000 – ₹99,99,999 ₹500 ₹1,00,00,000 and above ₹600 MULTIPLIER, BY DELAY Delay ADT-1 INC-20A U
table <table class="_28m1aW_feeTable"> | child classes: ['_28m1aW_band', '_28m1aW_bandInner', '_28m1aW_bandText', '_28m1aW_feeSmall', '_28m1aW_feeSmallTop', '_28m1aW_feeTable', '_28m1aW_pre2015']
    text: Delay ADT-1 INC-20A Up to 15 days 1× — 16 – 30 days 2× 2× 31 – 60 days 4× 4× 61 – 90 days 6× 6× 91 – 180 days 10× 10× More than 180 days 12× 12× INC-20A has no 1× band — its additional fee starts at 2
dl <dl class="_28m1aW_faq"> | child classes: ['_28m1aW_faq', '_28m1aW_formCardOn', '_28m1aW_formCodeOn', '_28m1aW_formToggle', '_28m1aW_glossGrid', '_28m1aW_glossIntro', '_28m1aW_glossLede', '_28m1aW_kicker']
    text: Is this free? Yes. Searching is open to everyone, and a free account unlocks the full compliance table for any company. No card required. Where does the data come from? Directly from MCA’s filing reco
===== page2.html
table <table class="qxToxq_growth"> | child classes: ['qxToxq_deltaDown', 'qxToxq_deltaUp', 'qxToxq_growth', 'qxToxq_growthN']
    text: AOC-4 · standalone Revenue Profit after tax FY2022 ₹4,45,375.00 Cr +68% ₹39,084.00 Cr +22.4% FY2023 ₹5,41,791.00 Cr +21.6% ₹44,205.00 Cr +13.1% FY2024 ₹5,47,942.00 Cr +1.1% ₹42,042.00 Cr −4.9% FY2025 
table <table class="eWV66q_table"> | child classes: ['CQkCGG_thBtn ', 'CQkCGG_thIdle', 'eWV66q_srOnly', 'eWV66q_t-date eWV66q_thMenu   ', 'eWV66q_t-entity eWV66q_thMenu   ', 'eWV66q_t-text eWV66q_thMenu   ', 'eWV66q_table']
    text: Roles Company Role From <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable
table <table class="eWV66q_table"> | child classes: ['CQkCGG_thBtn ', 'CQkCGG_thIdle', 'eWV66q_srOnly', 'eWV66q_t-date eWV66q_thMenu   ', 'eWV66q_t-entity eWV66q_thMenu   ', 'eWV66q_table']
    text: Related directors Person Contact In common <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidd
dl <dl class="qxToxq_ovId"> | child classes: ['qxToxq_ovId', 'qxToxq_ovIdSub', 'qxToxq_ovIdValue', 'qxToxq_ovTab', 'qxToxq_ovTabs']
    text: Registered office 3 RD Floormaker Chamber IV 222 Nariman Point, Mumbai, Maharashtra 400021 as filed with MCA Directors Anant Mukesh Ambani (WTD), Hital Rasiklal Meswani (WTD), Madhusudana Sivaprasad P
dl <dl class="qxToxq_rows qxToxq_ovRows"> | child classes: ['qxToxq_row', 'qxToxq_rowNote', 'qxToxq_rowValue', 'qxToxq_rows qxToxq_ovRows']
    text: Business Manufacture of coke and refined petroleum products 92% of turnover · FY2026 Company Public · Listed incorporated 8 May 1973 (53 years) · MUMBAI, Maharashtra Revenue ₹5,24,105.00 Cr FY2026 Net
dl <dl class="qxToxq_rows qxToxq_ovRows"> | child classes: ['qxToxq_row', 'qxToxq_rowNote', 'qxToxq_rowValue', 'qxToxq_rows qxToxq_ovRows']
    text: Annual filings 25 of 25 due filed Latest filing Instrument(s) of creation or modification of charge 18 Dec 2026 Last accounts filed 16 Jul 2026 Last annual return filed 14 Aug 2026 Last AGM 19 Jun 202
```

</details>

**Claude:**

The home page embeds a preview of the same Reliance overview shown in your screenshot 2. That gives me real CSS for the company-page rows, even though the company page itself is blocked.

<details><summary>Bash: Read the table and key/value row CSS</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
export PYTHONIOENCODING=utf-8
python "$W/rules.py" "$W/css" qxToxq_rows qxToxq_row qxToxq_rowValue qxToxq_rowNote qxToxq_ovId qxToxq_ovIdValue qxToxq_ovIdSub qxToxq_growth qxToxq_growthN eWV66q_table _28m1aW_feeTable _28m1aW_factLabel 2>&1 | grep -v -E 'hover:not|::-webkit' | cut -c1-520 | head -90
```

description:

```text
Read the table and key/value row CSS
```

Result:

```text
###### qxToxq_rows
  .qxToxq_rows.qxToxq_ovRows dd { display:block }
  .qxToxq_rows.qxToxq_ovRows { gap:var(--space-3) }
  .qxToxq_rows { flex-direction:column;margin:0;display:flex }
  .qxToxq_regGrid .qxToxq_rows { gap:var(--space-3) }
###### qxToxq_row
  .qxToxq_row { align-items:baseline;gap:var(--space-3);padding:var(--space-1) 0;border-top:1px solid var(--border);font:var(--ts-caption);grid-template-columns:104px minmax(0,1fr);display:grid }
  .qxToxq_row:first-child { border-top:0 }
  .qxToxq_row dt { color:var(--text-muted) }
  .qxToxq_row dd { align-items:baseline;gap:var(--space-2);text-align:left;color:var(--text-primary);font-weight:var(--w-medium);font-variant-numeric:tabular-nums;overflow-wrap:anywhere;flex-wrap:wrap;margin:0;display:flex }
  .qxToxq_regWide .qxToxq_row { grid-template-columns:140px minmax(0,1fr) }
  .qxToxq_regGrid .qxToxq_regLeft .qxToxq_row { grid-template-columns:128px minmax(0,1fr) }
###### qxToxq_rowValue
  .qxToxq_rowValue { font-weight:var(--w-medium) }
  .qxToxq_ovRows dd>a:hover .qxToxq_rowValue,.qxToxq_ovRows dd>a:focus-visible .qxToxq_rowValue { text-decoration:underline }
###### qxToxq_rowNote
  .qxToxq_rowSub,.qxToxq_rowNote { font:var(--ts-caption);font-weight:var(--w-regular);color:var(--text-muted) }
  .qxToxq_ovRows .qxToxq_rowNote:before { content:" · ";white-space:pre }
###### qxToxq_ovId
  .qxToxq_ovId { gap:var(--space-4);padding:var(--space-3) var(--space-4);border:1px solid var(--border);border-radius:var(--radius-card);background:var(--bg);grid-template-columns:repeat(2,minmax(0,1fr));display:grid }
  .qxToxq_ovId>div { min-width:0 }
  .qxToxq_ovId dt { margin:0 0 var(--space-1);font:var(--ts-caption);color:var(--text-muted) }
  .qxToxq_ovId dd { gap:var(--space-1);flex-direction:column;margin:0;display:flex }
  .qxToxq_ovId { gap:var(--space-3);padding:var(--space-3);grid-template-columns:minmax(0,1fr) }
###### qxToxq_ovIdValue
  .qxToxq_ovIdValue { font:var(--ts-body);font-weight:var(--w-medium);color:var(--lavender-600);text-decoration:none }
  .qxToxq_ovIdValue:hover { text-decoration:underline }
###### qxToxq_ovIdSub
  .qxToxq_ovIdSub { font:var(--ts-caption);color:var(--text-muted) }
###### qxToxq_growth
  .qxToxq_growth { border-collapse:collapse;width:100%;font:var(--ts-caption) }
  .qxToxq_growth th,.qxToxq_growth td { padding:var(--space-2) var(--space-3);border-bottom:1px solid var(--border);font-weight:var(--w-regular);text-align:right;font-variant-numeric:tabular-nums;color:var(--text-primary) }
  .qxToxq_growth tbody tr:last-child th,.qxToxq_growth tbody tr:last-child td { border-bottom:0 }
  .qxToxq_growth td.qxToxq_growthN { font-weight:var(--w-medium);padding-right:0 }
  .qxToxq_growth thead th { background:var(--surface-1);font-weight:var(--w-semibold);color:var(--text-primary);vertical-align:bottom }
  .qxToxq_growth thead th:first-child { font-weight:var(--w-regular);color:var(--text-muted) }
  .qxToxq_growth th[aria-label],.qxToxq_growth td:nth-child(3),.qxToxq_growth td:nth-child(5) { min-width:var(--space-12);padding-left:var(--space-2);padding-right:0 }
  .qxToxq_growth thead th:nth-child(2),.qxToxq_growth thead th:nth-child(4) { padding-right:0 }
  .qxToxq_growth th:first-child { text-align:left }
  .qxToxq_growth tbody th { color:var(--text-muted);letter-spacing:var(--tracking-caps-tight) }
  .qxToxq_growth tbody th a { color:var(--lavender-600);font-weight:var(--w-medium);letter-spacing:var(--tracking-caps);text-decoration:none }
  .qxToxq_growth tbody th a:hover,.qxToxq_growth tbody th a:focus-visible { color:var(--brand-hover);text-decoration:underline }
  .qxToxq_growth thead,.qxToxq_growth tbody { display:block }
  .qxToxq_growth tr { border-bottom:1px solid var(--border);grid-template-columns:repeat(3,minmax(0,1fr));display:grid }
  .qxToxq_growth tbody tr:last-child { border-bottom:0 }
  .qxToxq_growth th,.qxToxq_growth td { border-bottom:0;min-width:0 }
  .qxToxq_growth tr>:first-child { grid-area:1/1/span 2 }
  .qxToxq_growth tr>:nth-child(2) { grid-area:1/2;padding-bottom:0 }
  .qxToxq_growth tr>:nth-child(3) { text-align:right;grid-area:2/2;padding-top:0;padding-right:0 }
  .qxToxq_growth tr>:nth-child(4) { grid-area:1/3;padding-bottom:0 }
  .qxToxq_growth tr>:nth-child(5) { text-align:right;grid-area:2/3;padding-top:0;padding-right:0 }
  .qxToxq_growth thead tr>:nth-child(3),.qxToxq_growth thead tr>:nth-child(5) { display:none }
  .qxToxq_growth thead tr>:nth-child(2),.qxToxq_growth thead tr>:nth-child(4) { padding-bottom:var(--space-2);grid-row:1/span 2 }
###### qxToxq_growthN
  .qxToxq_growth td.qxToxq_growthN { font-weight:var(--w-medium);padding-right:0 }
###### eWV66q_table
  .eWV66q_table { border-collapse:collapse;width:100%;font:var(--ts-body);color:var(--text-primary) }
  .eWV66q_table th { padding:var(--space-2) var(--space-3);border-bottom:1px solid var(--border);background:var(--surface-1);font:var(--ts-caption-semibold);color:var(--text-primary);text-align:left }
  .eWV66q_toneInk .eWV66q_table th { color:var(--text-primary) }
  .eWV66q_stackSm.eWV66q_toneMuted .eWV66q_table th { color:var(--text-muted) }
  [data-table-tone=muted] .eWV66q_stackSm:not(.eWV66q_toneInk,.eWV66q_capsMuted,.eWV66q_capsFaint) .eWV66q_table th { color:var(--text-muted) }
  .eWV66q_stackMd.eWV66q_toneMuted .eWV66q_table th { color:var(--text-muted) }
  [data-table-tone=muted] .eWV66q_stackMd:not(.eWV66q_toneInk,.eWV66q_capsMuted,.eWV66q_capsFaint) .eWV66q_table th { color:var(--text-muted) }
  .eWV66q_stackSm.eWV66q_capsMuted .eWV66q_table th,.eWV66q_stackSm.eWV66q_capsFaint .eWV66q_table th { text-transform:uppercase }
  .eWV66q_stackSm.eWV66q_capsMuted .eWV66q_table th { letter-spacing:var(--tracking-caps);color:var(--text-muted) }
  .eWV66q_stackSm.eWV66q_capsFaint .eWV66q_table th { letter-spacing:var(--tracking-pill);color:var(--text-faint) }
  .eWV66q_stackMd.eWV66q_capsMuted .eWV66q_table th,.eWV66q_stackMd.eWV66q_capsFaint .eWV66q_table th { text-transform:uppercase }
  .eWV66q_stackMd.eWV66q_capsMuted .eWV66q_table th { letter-spacing:var(--tracking-caps);color:var(--text-muted) }
  .eWV66q_stackMd.eWV66q_capsFaint .eWV66q_table th { letter-spacing:var(--tracking-pill);color:var(--text-faint) }
  .eWV66q_table th.eWV66q_thMenu { padding:0 }
  .eWV66q_table td { padding:var(--space-2) var(--space-3);border-bottom:1px solid var(--border);vertical-align:top;min-width:0 }
  .eWV66q_table tbody tr:last-child td { border-bottom:0 }
  .eWV66q_table th.eWV66q_t-select,.eWV66q_table td.eWV66q_t-select { width:var(--select-col-width);min-width:var(--select-col-width);padding:0 0 0 var(--space-4);vertical-align:middle }
  .eWV66q_table th.eWV66q_maxw,.eWV66q_table td.eWV66q_maxw { width:1% }
  .eWV66q_table th.eWV66q_maxw { white-space:nowrap }
  .eWV66q_table .eWV66q_t-text,.eWV66q_table .eWV66q_t-entity { min-width:120px }
  .eWV66q_table th.eWV66q_t-date,.eWV66q_table td.eWV66q_t-date { width:var(--col-date);min-width:var(--col-date) }
  .eWV66q_table th.eWV66q_t-status,.eWV66q_table td.eWV66q_t-status { width:var(--col-status);min-width:var(--col-status) }
  .eWV66q_table th.eWV66q_t-money,.eWV66q_table td.eWV66q_t-money { width:var(--col-money);min-width:var(--col-money) }
  .eWV66q_table th.eWV66q_t-price,.eWV66q_table td.eWV66q_t-price { width:var(--col-price);min-width:var(--col-price) }
  .eWV66q_table th.eWV66q_t-id,.eWV66q_table td.eWV66q_t-id { width:var(--col-id);min-width:var(--col-id) }
  .eWV66q_table th.eWV66q_t-count,.eWV66q_table td.eWV66q_t-count { width:var(--col-count);min-width:var(--col-count) }
  .eWV66q_table th.eWV66q_t-fit,.eWV66q_table td.eWV66q_t-fit { width:var(--col-form);min-width:var(--col-form) }
  .eWV66q_table th.eWV66q_hasW,.eWV66q_table td.eWV66q_hasW { width:var(--col-w);min-width:var(--col-w) }
  .eWV66q_table th.eWV66q_hasW { white-space:normal }
  .eWV66q_table:has(th.eWV66q_hasW) th { vertical-align:bottom }
  ide:not([data-stacked]) .eWV66q_table th.eWV66q_hasW,.eWV66q_widthsWide:not([data-stacked]) .eWV66q_table td.eWV66q_hasW { width:var(--col-w);min-width:var(--col-w) }
  .eWV66q_widthsWide:not([data-stacked]) .eWV66q_table th.eWV66q_hasW { white-space:normal }
  .eWV66q_widthsWide:not([data-stacked]) .eWV66q_table:has(th.eWV66q_hasW) th { vertical-align:bottom }
  .eWV66q_table .eWV66q_t-count,.eWV66q_table .eWV66q_t-money,.eWV66q_table .eWV66q_t-price,.eWV66q_table .eWV66q_t-action { text-align:right;font-variant-numeric:tabular-nums }
```

</details>

<details><summary>Bash: Find the CIN display, secondary buttons and fee table</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
export PYTHONIOENCODING=utf-8
python "$W/ctx.py" "$W/page2.html" "Copy CIN" "Update now" 2>&1 | head -24
python "$W/rules.py" "$W/css" _28m1aW_feeTable 2>&1 | cut -c1-400 | head -12
echo "=== stacked tables on phone:"; cat "$W"/css/*.css | grep -o -E '\[data-stacked\][^{]{0,80}\{[^}]{0,200}\}' | head -4
```

description:

```text
Find the CIN display, secondary buttons and fee table
```

Result:

```text
## NOT FOUND: Copy CIN
## NOT FOUND: Update now
###### _28m1aW_feeTable
  ._28m1aW_feeTable { width:100%;margin-top:var(--space-2);border-collapse:collapse;font:var(--ts-caption) }
  ._28m1aW_feeTable th { padding:var(--space-1) 0;text-align:right;font:var(--ts-caption-semibold);color:var(--text-faint) }
  ._28m1aW_feeTable th:first-child { text-align:left }
  ._28m1aW_feeTable td { padding:var(--space-2) 0;border-bottom:1px solid var(--surface-3);text-align:right;font-weight:var(--w-medium);color:var(--text-primary);font-variant-numeric:tabular-nums }
  ._28m1aW_feeTable td:first-child { padding-right:var(--space-3);text-align:left;font-weight:var(--w-regular);color:var(--text-secondary) }
=== stacked tables on phone:
[data-stacked]) .Rw3naG_otWrap.Rw3naG_otTight{width:auto;min-width:0;max-width:none}
[data-stacked]) td .Rw3naG_afFit{white-space:normal}
[data-stacked]) td:has(>.Rw3naG_afFit){white-space:normal}
[data-stacked]) td:has(._2VAOoq_nameCut){width:100%;min-width:160px;max-width:0}
```

</details>

<details><summary>Bash: Find secondary button styles used on the pages</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
export PYTHONIOENCODING=utf-8
python - "$W/css" "$W/page1.html" "$W/page2.html" <<'EOF'
import re,glob,os,sys
css=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(sys.argv[1],'*.css'))))
used=set()
for f in sys.argv[2:]:
    for c in re.findall(r'class="([^"]*)"',open(f,encoding='utf-8').read()): used.update(c.split())
print('=== button-like rules (white bg + border) on classes used in page1/page2:')
n=0
for m in re.finditer(r'([^{}@]+)\{([^{}]*)\}',css):
    sel,body=m.group(1).strip(),m.group(2)
    cls=re.findall(r'\.([\w-]+)',sel)
    if not cls or not any(c in used for c in cls): continue
    if re.search(r'(btn|button|Btn|Button|ghost|secondary|Secondary|outline|Outline)',sel) and 'border' in body and 'height' in body:
        print(' ',sel[-90:],'{',body[:330],'}'); n+=1
        if n>12: break
EOF
```

description:

```text
Find secondary button styles used on the pages
```

Result:

```text
=== button-like rules (white bg + border) on classes used in page1/page2:
  .r2EHSa_hd a.r2EHSa_btn { justify-content:center;align-items:center;gap:var(--space-2);max-width:100%;min-height:40px;padding:var(--space-2) var(--space-4);text-align:center;border-radius:var(--radius-control);background:var(--brand);color:var(--neutral-0);font:var(--ts-body-medium);display:inline-flex }
  .r2EHSa_chipBtn { align-items:center;gap:var(--space-1);height:100%;padding:0 var(--space-2) 0 var(--space-3);font:inherit;color:inherit;cursor:pointer;white-space:nowrap;background:0 0;border:0;display:inline-flex }
  .r2EHSa_btnSm { align-items:center;gap:var(--space-1);height:32px;padding:0 var(--space-3);border:1px solid var(--border-input);border-radius:var(--radius-control);background:var(--neutral-0);font:var(--ts-body-medium);color:var(--text-primary);white-space:nowrap;display:inline-flex }
  .r2EHSa_dirsBtn { align-items:center;gap:var(--space-1);height:32px;padding:0 var(--space-1) 0 var(--space-2);border-radius:var(--radius-control);font:var(--ts-body-medium);color:var(--text-secondary);cursor:pointer;white-space:nowrap;background:0 0;border:0;display:inline-flex }
  .Is9qKG_seg button { align-items:center;gap:var(--space-2);min-height:32px;padding:0 var(--space-3);border-radius:var(--radius-control);font:var(--ts-body-medium);color:var(--text-secondary);white-space:nowrap;cursor:pointer;background:0 0;border:0;display:inline-flex }
  .Is9qKG_tabs button { min-height:32px;padding:0 var(--space-3);border:1px solid var(--border-input);border-radius:var(--radius-control);background:var(--neutral-0);font:var(--ts-body-medium);color:var(--text-primary);white-space:nowrap;cursor:pointer;flex-shrink:0;align-items:center;display:inline-flex }
  .Is9qKG_nav button { border:1px solid var(--border);border-radius:var(--radius-pill);background:var(--neutral-0);width:40px;height:40px;color:var(--text-primary);cursor:pointer;justify-content:center;align-items:center;padding:0;display:flex }
  .CQkCGG_ghost,.CQkCGG_primary,.CQkCGG_download,.CQkCGG_sfBtn { align-self:flex-start;align-items:center;gap:var(--space-1);height:32px;padding:0 var(--space-3);border:1px solid var(--border);border-radius:var(--radius-control);background:var(--bg);font:var(--ts-caption);color:var(--text-primary);cursor:pointer;display:inline-flex }
  .cDDyya_nav button { width:var(--space-10);height:var(--space-10);border:1px solid var(--border);border-radius:var(--radius-pill);background:var(--neutral-0);color:var(--text-primary);cursor:pointer;justify-content:center;align-items:center;padding:0;display:flex }
  .t92Bea_btn { justify-content:center;align-items:center;gap:var(--space-2);min-height:40px;padding:0 var(--space-4);border-radius:var(--radius-control);background:var(--brand);color:var(--neutral-0);font:var(--ts-body-medium);text-align:center;overflow-wrap:anywhere;text-decoration:none;display:inline-flex }
  ._28m1aW_btnPrimary,._28m1aW_btnGhost { height:44px;padding:0 var(--space-6);border-radius:var(--radius-control);font:var(--ts-body-medium);color:var(--neutral-0);align-items:center;display:inline-flex }
```

</details>

<details><summary>Bash: Check base body styles, focus ring and the CIN display</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
cat "$W"/css/*.css | grep -o -E '(^|\})(html|body|html,body|body,html)\{[^}]*\}' | sort -u | cut -c1-300
echo "=== focus-ring usage:"; cat "$W"/css/*.css | grep -o -E '[^{}]{0,80}\{[^}]*var\(--focus-ring\)[^}]*\}' | head -4 | cut -c1-250
echo "=== h1 accent comma check on tool page title:"; grep -o -E '_28m1aW_h1">[^<]*<span class="_28m1aW_h1Accent">[^<]*' "$W/page1.html"
echo "=== mono CIN on home preview:"; grep -o -E 'class="[^"]*"[^>]*>L17110MH1973PLC019786' "$W/page2.html" | head -3
```

description:

```text
Check base body styles, focus ring and the CIN display
```

Result:

```text
}body{background:var(--bg);color:var(--text-secondary);font-family:var(--font-sans);font-size:var(--type-body);line-height:var(--type-body-lh);-webkit-font-smoothing:antialiased;margin:0}
=== focus-ring usage:
.r2EHSa_pin:focus-visible .r2EHSa_pn{outline:var(--focus-ring);outline-offset:var(--space-1)}
.KoJXza_cs .KoJXza_rt-edge:focus-visible{outline:var(--focus-ring);outline-offset:2px}
.KoJXza_as button:focus-visible{outline:var(--focus-ring);outline-offset:2px}
.fn8nSa_found{outline:var(--focus-ring);outline-offset:var(--space-1);border-radius:var(--radius-control);animation:fn8nSa_ringIn calc(var(--motion-reveal) * 2) var(--ease-out) both, fn8nSa_ringOut calc(var(--motion-reveal) * 3) var(--ease-move) calc
=== h1 accent comma check on tool page title:
_28m1aW_h1">Check any company’s MCA compliance status<span class="_28m1aW_h1Accent">, free.
=== mono CIN on home preview:
```

</details>

**Claude:**

I have everything I need from the CSS. One last check: text contrast for the colours I'd use, and the phone breakpoint.

<details><summary>Bash: Find the phone breakpoint and check colour contrast</summary>

command:

```text
W="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/filesure"
cat "$W"/css/*.css | grep -o -E '@media[^{]*\{[^@]*_28m1aW_heroPad\{padding:var\(--space-6\)' | grep -o -E '^@media[^{]*'
cat "$W"/css/*.css | grep -o -E '@media[^{]*\{[^@]*_28m1aW_heroGrid\{display:block' | grep -o -E '^@media[^{]*'
python - <<'EOF'
def L(h):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]
    return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
def cr(a,b):
    x,y=sorted([L(a),L(b)],reverse=True); return (x+0.05)/(y+0.05)
for name,fg,bg in [('text-primary on white','#192839','#ffffff'),('text-secondary (body) on white','#545454','#ffffff'),
  ('text-muted on white','#6b6e78','#ffffff'),('text-hint on white','#a4a4a4','#ffffff'),('text-faint on white','#777777','#ffffff'),
  ('white on brand (buttons)','#ffffff','#a860b9'),('white on brand-hover','#ffffff','#864d94'),('brand on white (links/outline btn)','#a860b9','#ffffff'),
  ('lavender-600 on white (link values)','#864d94','#ffffff'),('success-ink on success-tint','#15803d','#ecfdf3'),
  ('rust-500 on rust-tint','#a75707','#fff6ed'),('error-500 on error-tint','#de1818','#fef2f2'),('text-muted on surface-1','#6b6e78','#fafafa')]:
    r=cr(fg,bg); print(f'{name:40s} {r:4.1f}:1  {"ok" if r>=4.5 else ("large text only" if r>=3 else "FAIL")}')
EOF
```

description:

```text
Find the phone breakpoint and check colour contrast
```

Result:

```text
@media (max-width:640px)
@media (max-width:640px)
text-primary on white                    15.0:1  ok
text-secondary (body) on white            7.6:1  ok
text-muted on white                       5.1:1  ok
text-hint on white                        2.5:1  FAIL
text-faint on white                       4.5:1  large text only
white on brand (buttons)                  4.2:1  large text only
white on brand-hover                      6.0:1  ok
brand on white (links/outline btn)        4.2:1  large text only
lavender-600 on white (link values)       6.0:1  ok
success-ink on success-tint               4.8:1  ok
rust-500 on rust-tint                     4.9:1  ok
error-500 on error-tint                   4.5:1  ok
text-muted on surface-1                   4.9:1  ok
```

</details>

**Claude:**

I have enough for the note. Writing it now.

<details><summary>Write: d:\cin-checker\docs\style.md</summary>

file_path:

```text
d:\cin-checker\docs\style.md
```

content:

```text
# Style note

How the CIN / LLPIN checker should look so it can sit next to FileSure's [compliance check](https://www.filesure.in/tools/compliance-check). Values are copied from FileSure's own CSS (their design tokens), read on 24 December 2026 from the compliance-check page and the home page. **[screenshot]** means it was seen only in screenshots. **[unsure]** means I couldn't confirm it. **[ours]** means it's our choice, not FileSure's. The Reliance company page returned 403 (a Cloudflare bot check), so its look comes from the screenshot plus the same overview that the home page embeds.

## The page

- **Simple tool page, results first.** The order is: a short title and one line, then the paste box, then the results. Nothing (stats, feature cards, FAQ) goes between the box and the results. The "valid format means…" line appears once, under the results.
- **Each result:** the result pill first, then the number, then its parts.
- **Each part of the CIN gets its own label:** Listing, Industry, State, Year, Type, Reg. no. The characters are in Geist Mono, with the meaning under them (L → Listed). A part with a problem gets the Invalid colours and its own "found / expected" line. **[ours]**
- **No fancy animations.** No entrance or scroll effects; only colour changes on hover and focus. FileSure cuts all motion to 1 ms under `prefers-reduced-motion`; we do the same.
- **Match the look, not the brand.** No FileSure logo, menu or footer, because it isn't their page. **[ours]**

## Colours

| Use | Hex | Use | Hex |
|---|---|---|---|
| Brand: buttons, accents | `#a860b9` | Headings, values | `#192839` |
| Brand hover; values that are links | `#864d94` | Body text | `#545454` |
| Brand tints: hover background / focus ring | `#fcefff` / `#fbebff` | Labels, notes | `#6b6e78` |
| Page, cards | `#ffffff` | Borders | `#e5e7eb` |
| Grey band, table header row | `#fafafa` | Input border | `#d1d5db` |

**Result pills:** each has a background, a 1px border, coloured text and a 6px dot. The colours are FileSure's ("filed on time / late / overdue"); which result gets which colour is **[ours]**.

| Result | Background | Border | Text |
|---|---|---|---|
| Valid format | `#ecfdf3` | `#bbf7d0` | `#15803d` |
| Warning | `#fff6ed` | `#f2e6da` | `#a75707` |
| Invalid | `#fef2f2` | `#fecaca` | `#de1818` |

**Contrast:** everything above passes 4.5:1, with two exceptions:
- **Light grey `#a4a4a4` (2.5:1):** FileSure uses it for small all-caps labels. We use `#6b6e78` instead.
- **White on `#a860b9` (4.2:1):** that's FileSure's own button, just under 4.5:1 at 14px. **To decide:** match it exactly, or use `#864d94` for the button background.

## Fonts

- **Geist** for everything and **Geist Mono** for codes. The company page shows the CIN in mono. **[screenshot]** Fallback: `system-ui, -apple-system, sans-serif`.
- **Sizes (size / line height):** 12/18 small, 14/20 body, 16/24 emphasis, 20/26 title, 24/32 page, 32 display. Weights 400, 500, 600, 700.
- **Title:** 32px, weight 600, line height 1.1, letter spacing −1.2px (−0.8px on phones), `#192839`, with the last words in brand colour ("…status, free.").
- **Intro:** 16px, line height 1.55, `#545454`, max 640px wide.
- **Small labels:** 12px, weight 600, all caps, letter spacing 0.08em.
- **Numbers:** `tabular-nums`.
- **Case:** headings are in sentence case. FileSure's buttons are mixed ("Book a demo", "Get Started"); we use sentence case. **[ours]**

## Spacing and shape

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 40, 48px.
- **Content:** max 1200px wide. Padding is 48px top and 32px sides; on phones (≤ 640px), 24px and 16px.
- **Corners:** buttons 6px, fields 10px, cards 14px, pills fully round.
- **Cards:** white, 1px `#e5e7eb` border, 14px corners, 16px padding, shadow `0 2px 20px rgba(0,0,0,.04)`.

## Buttons

- **Primary:** brand background, white text, 14px weight 600, 40px tall, 24px side padding (16px on phones), 6px corners. Hover `#864d94`; disabled at 70% opacity.
- **Secondary:** white background, 1px `#d1d5db` border, `#192839` text, 14px weight 500, 32px tall, 12px side padding, 6px corners.
- **Outline:** 1px brand border and brand text, hover background `#fcefff`. This is the header's "Book a demo".
- **Focus:** 2px solid brand outline, 2px offset.

## Inputs

- **Search box:** a white card with a 1px `#d1d5db` border, 14px corners and the card shadow. On focus, the border turns brand colour with a 3px `#fbebff` ring. The field is 56px tall (48px on phones), with 16px text and a `#6b6e78` placeholder. The Search button sits inside it on the right.
- **Label above:** small caps label. **Hint below:** 12px, `#6b6e78`.
- **Ours is a multi-line paste box,** so the fixed height doesn't apply. Keep the border, corners, focus ring and button. **[ours]**

## Tables and rows

- **Data tables:** full width. The header row is `#fafafa`, 12px weight 600. Cells have 8px × 12px padding and 14px text (12px in compact tables), with a 1px `#e5e7eb` line under each row and none under the last. Numbers are right-aligned.
- **Label / value rows (company overview):** a label column 104–140px wide in `#6b6e78`, values in `#192839` weight 500, 12px text, a 1px line between rows. Values that are links are purple. **[screenshot]**
- **List rows ("What you'll see" card):** 12px padding top and bottom, a 1px `#f2f2f2` line, a 14px bold name with a 12px line under it, then a pill, then the fee right-aligned. **This is the closest FileSure pattern to our results list.**
- **Phones:** their tables rearrange into stacked rows instead of scrolling sideways. **[unsure]** of the exact width for each table.

```

Result:

```text
File created successfully at: d:\cin-checker\docs\style.md (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Bash: Check note length and working tree status</summary>

command:

```text
wc -l -w docs/style.md && git status --short
```

description:

```text
Check note length and working tree status
```

Result:

```text
  70  925 docs/style.md
?? .claude/
?? docs/style.md
```

</details>

<details><summary>Edit: C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md</summary>

replace_all:

```text
false
```

file_path:

```text
C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md
```

old_string:

```text
First recommended Anthropic's frontend-design; after the user questioned it, revised to no designer skill: a written filesure.in style note, then Vercel's web-design-guidelines checklist (vercel-labs/agent-skills) to review the built page. User hasn't decided yet.
```

new_string:

```text
Decided 2026-12-24: no design skill. Vercel's web-design-guidelines checklist was copied by hand (no installer) into .claude/skills/web-design-guidelines (MIT LICENSE included), to run after the page is built. docs/style.md holds the style note with FileSure's real CSS tokens (Geist font, brand #a860b9). It's waiting for the user's review before any page is built. The filesure.in company pages sit behind a Cloudflare bot check (403), so screenshots are the source there.
```

Result:

```text
The file C:\Users\sarvesh raam\.claude\projects\d--cin-checker\memory\cin-checker-project.md has been updated successfully.
```

</details>

**Claude:**

Written for: you, and for me as the reference when I build the page.

The style note is ready in [docs/style.md](docs/style.md) for you to read. It's 70 lines, about one page, with colours, fonts, spacing, buttons, inputs and tables, plus your four requirements at the top. Nothing is committed yet.

**What I could open:**
- **Compliance check and the home page:** both opened, and I read their real CSS. FileSure keeps a proper set of named style values (colours, sizes, spacing), so the numbers in the note are exact, not guessed from screenshots. The main ones: brand purple `#a860b9`, the **Geist** font (Geist Mono for codes), a 4px spacing scale, and 6/10/14px corners.
- **The Reliance company page didn't open:** it returned 403 behind Cloudflare's "Just a moment…" bot check, and I didn't try to get around it. Two things fill the gap. Your screenshot shows how it looks. The home page also embeds the same Reliance overview, so its row and table CSS was readable there. Anything seen only in a screenshot is marked **[screenshot]**.

**Places where the note doesn't copy FileSure, all marked in the note:**
- **Light grey labels:** FileSure's `#a4a4a4` labels are hard to read (2.5:1 contrast), so the note uses their darker grey `#6b6e78` instead.
- **Brand, not just look:** the page copies FileSure's look but not their logo, menu or footer. It would be on a free host, and it isn't their page. You may want to change this.
- **Your requirements:** the order is paste box, then results; there's no animation beyond hover colours; and each CIN part gets its own labelled box in mono, with problem parts in the Invalid colours.
- **Result colours:** Valid, Warning and Invalid reuse FileSure's green, orange and red "filed on time / late / overdue" pills.
- **Sentence case:** FileSure's buttons mix "Book a demo" and "Get Started", so the note picks sentence case. That also overrides the Vercel checklist's Title Case rule.

**The checklist:** it's copied into [.claude/skills/web-design-guidelines/](.claude/skills/web-design-guidelines/) by hand, with no installer. The rules file matches the checksum Vercel publishes, and I read all 191 lines: plain rules, no scripts, no links it fetches. I added the MIT licence from Vercel's original rules repo, because their skills repo has none.

**One thing for you to decide:** FileSure's white-on-purple button text is 4.2:1 contrast, just under the usual 4.5:1 minimum for 14px text. Should our buttons use FileSure's exact purple to match the page next door, or the darker `#864d94`, which passes but looks slightly different?


---

## My prompt 10  (24 Dec 2026, 01:52 AM IST)

```text


style note is good. use the darker #864d94 for buttons so the text is easy to
read, and their exact purple for small accents. no logo is right, just add a
small line at the bottom saying it's a take-home project, not an official
filesure page. commit this.

now the page. follow docs/style.md. first time visitors should get it without
instructions: paste the list, see how many are ok and how many need fixing, then
each result.

the main thing is the split CIN: each part in its own box with a label under it,
like "MH = Maharashtra", and if something is wrong highlight exactly that part.
everything else stays plain.

think about 1 number, 20 numbers and 1000 numbers, on laptop and phone.

don't build yet. give me 2 layouts as simple text sketches, laptop and phone for
each, and tell me which one you'd pick and why.

```

---

**Claude:**

First the style note changes and the commit, then the two layouts.

<details><summary>Edit: d:\cin-checker\docs\style.md</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\docs\style.md
```

old_string:

```text
- **Match the look, not the brand.** No FileSure logo, menu or footer, because it isn't their page. **[ours]**
```

new_string:

```text
- **Match the look, not the brand.** No FileSure logo, menu or footer, because it isn't their page. At the bottom, one small line (12px, `#6b6e78`): "This is a take-home project, not an official FileSure page." **[ours]**
```

Result:

```text
The file d:\cin-checker\docs\style.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\docs\style.md</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\docs\style.md
```

old_string:

```text
| Brand: buttons, accents | `#a860b9` | Headings, values | `#192839` |
| Brand hover; values that are links | `#864d94` | Body text | `#545454` |
| Brand tints: hover background / focus ring | `#fcefff` / `#fbebff` | Labels, notes | `#6b6e78` |
| Page, cards | `#ffffff` | Borders | `#e5e7eb` |
| Grey band, table header row | `#fafafa` | Input border | `#d1d5db` |
```

new_string:

```text
| Buttons; values that are links | `#864d94` | Headings, values | `#192839` |
| Button hover **[ours]** | `#72417e` | Body text | `#545454` |
| Brand purple, only for small accents: title words, focus ring, input focus border, dots | `#a860b9` | Labels, notes | `#6b6e78` |
| Brand tints: hover background / focus ring | `#fcefff` / `#fbebff` | Borders | `#e5e7eb` |
| Page, cards | `#ffffff` | Input border | `#d1d5db` |
| Grey band, table header row | `#fafafa` | | |
```

Result:

```text
The file d:\cin-checker\docs\style.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\docs\style.md</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\docs\style.md
```

old_string:

```text
- **White on `#a860b9` (4.2:1):** that's FileSure's own button, just under 4.5:1 at 14px. **To decide:** match it exactly, or use `#864d94` for the button background.
```

new_string:

```text
- **White on `#a860b9` (4.2:1):** that's FileSure's own button, just under 4.5:1 at 14px. **Decided:** our buttons use `#864d94` (6.0:1), and `#a860b9` is kept for small accents that aren't body text.
```

Result:

```text
The file d:\cin-checker\docs\style.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\docs\style.md</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\docs\style.md
```

old_string:

```text
- **Primary:** brand background, white text, 14px weight 600, 40px tall, 24px side padding (16px on phones), 6px corners. Hover `#864d94`; disabled at 70% opacity.
```

new_string:

```text
- **Primary:** `#864d94` background, white text, 14px weight 600, 40px tall, 24px side padding (16px on phones), 6px corners. Hover `#72417e` **[ours]**; disabled at 70% opacity.
```

Result:

```text
The file d:\cin-checker\docs\style.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\docs\style.md</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\docs\style.md
```

old_string:

```text
- **Outline:** 1px brand border and brand text, hover background `#fcefff`. This is the header's "Book a demo".
- **Focus:** 2px solid brand outline, 2px offset.
```

new_string:

```text
- **Outline:** 1px `#864d94` border and text, hover background `#fcefff`. FileSure's header "Book a demo" uses `#a860b9`; ours is darker so the text is easy to read.
- **Focus:** 2px solid `#a860b9` outline, 2px offset.
```

Result:

```text
The file d:\cin-checker\docs\style.md has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Bash: Check hover contrast and remaining brand references</summary>

command:

```text
python -c "
def L(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; c=[x/12.92 if x<=0.03928 else ((x+0.055)/1.055)**2.4 for x in c]; return 0.2126*c[0]+0.7152*c[1]+0.0722*c[2]
print('white on #72417e: %.1f:1' % (1.05/(L('#72417e')+0.05)))" && grep -n "brand" docs/style.md | cut -c1-150 && wc -l docs/style.md
```

description:

```text
Check hover contrast and remaining brand references
```

Result:

```text
white on #72417e: 7.6:1
11:- **Match the look, not the brand.** No FileSure logo, menu or footer, because it isn't their page. At the bottom, one small line (12px, `#6b6e78`)
40:- **Title:** 32px, weight 600, line height 1.1, letter spacing −1.2px (−0.8px on phones), `#192839`, with the last words in brand colour ("…s
62:- **Search box:** a white card with a 1px `#d1d5db` border, 14px corners and the card shadow. On focus, the border turns brand colour with a 3px `#
71 docs/style.md
```

</details>

<details><summary>Bash: Name the accent colour explicitly and commit the style note</summary>

command:

```text
sed -i 's/with the last words in brand colour (/with the last words in `#a860b9` (/; s/On focus, the border turns brand colour with/On focus, the border turns `#a860b9` with/' docs/style.md && grep -n -c '#a860b9' docs/style.md && git add docs/style.md && git commit -q -F - <<'EOF'
Add style note for the checker page

docs/style.md records FileSure's colours, fonts, spacing, buttons,
inputs and tables, read from their CSS on 24 Dec 2026. Buttons use the
darker #864d94 so white text passes 4.5:1; FileSure's #a860b9 is kept
for small accents. No FileSure logo; a footer line says it's a
take-home project, not an official FileSure page.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
EOF
git log --oneline -3 && git status --short
```

description:

```text
Name the accent colour explicitly and commit the style note
```

Result:

```text
6
warning: in the working copy of 'docs/style.md', LF will be replaced by CRLF the next time Git touches it
83d5779 Add style note for the checker page
435d796 Only clean dashes that are part of the number
bb00e1f Add CIN/LLPIN checker logic with tests
?? .claude/
[This command modified 1 file you've previously read: docs\style.md. Call Read before editing.]
```

</details>

**Claude:**

Committed as `83d5779`. Before sketching, I'll run a few real inputs through the checker so the sketches show what it actually returns:

<details><summary>Bash: Run sample inputs through the checker</summary>

command:

```text
PYTHONIOENCODING=utf-8 node --input-type=module -e "
import { checkLine } from './src/checker.js';
for (const s of ['U72900CG2015PTC123456','L72900KA2015PTC123456','AAA-12O4','27AAACR5055K1Z7','L17110MH1973PLC01978','U72900KA2O15PTC123456']) {
  const r = checkLine(s);
  console.log(s, '->', r.result, r.kind, JSON.stringify({problems:r.problems, suggestions:r.suggestions, warnings:r.warnings, message:r.message}));
}"
```

description:

```text
Run sample inputs through the checker
```

Result:

```text
U72900CG2015PTC123456 -> invalid CIN {"problems":[{"position":"7–8","start":6,"end":8,"found":"CG","expected":"an MCA state or ROC code, such as MH or DL","hints":["CT"],"note":"CG is the ISO code for Chhattisgarh; MCA uses CT."}],"suggestions":["U72900CT2015PTC123456"],"warnings":[],"message":null}
L72900KA2015PTC123456 -> warning CIN {"problems":[],"suggestions":[],"warnings":["Listed (L) but a private company (PTC). Private companies can't list their shares, so check this number for a typo, or whether it's out of date."],"message":null}
AAA-12O4 -> invalid LLPIN {"problems":[{"position":"7","start":6,"end":7,"found":"O","expected":"a digit","hints":["0"]}],"suggestions":["AAA-1204"],"warnings":[],"message":null}
27AAACR5055K1Z7 -> invalid GSTIN {"problems":[],"suggestions":[],"warnings":[],"message":"This looks like a GSTIN (GST registration number), not a CIN or LLPIN."}
L17110MH1973PLC01978 -> invalid CIN {"problems":[{"position":null,"start":null,"end":null,"found":"20 characters","expected":"21 characters","hints":[],"note":"This looks like a CIN with a character missing."}],"suggestions":[],"warnings":[],"message":null}
U72900KA2O15PTC123456 -> invalid CIN {"problems":[{"position":"10","start":9,"end":10,"found":"O","expected":"a digit","hints":["0"]}],"suggestions":["U72900KA2015PTC123456"],"warnings":[],"message":null}
```

</details>

**Claude:**

Now drafting the sketches. A small script pads the lines so the boxes line up.

<details><summary>Bash: Generate aligned phone sketches</summary>

command:

```text
mkdir -p "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/sketch" && cat > "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/sketch/frame.py" <<'EOF'
import sys
def frame(lines, w):
    out = ['┌' + '─'*w + '┐']
    for l in lines:
        if len(l) > w: raise SystemExit(f'too wide ({len(l)}>{w}): {l!r}')
        out.append('│' + l.ljust(w) + '│')
    out.append('└' + '─'*w + '┘')
    return out
def side(a, b, gap=2):
    n = max(len(a), len(b)); wa = len(a[0]); wb = len(b[0])
    a = a + [' '*wa]*(n-len(a)); b = b + [' '*wb]*(n-len(b))
    return [x + ' '*gap + y for x, y in zip(a, b)]

split_phone = [
 '  ┌───┐    ┌───────┐ ╔════╗',
 '  │ U │    │ 72900 │ ║ CG ║',
 '  └───┘    └───────┘ ╚════╝',
 '  Unlisted Industry  Not a',
 '                     state',
 '  ┌──────┐ ┌─────┐ ┌────────┐',
 '  │ 2015 │ │ PTC │ │ 123456 │',
 '  └──────┘ └─────┘ └────────┘',
 '  Year     Private Reg. no.',
 '           ltd',
]
phoneA = [
 ' CIN and LLPIN checker',
 ' Paste CINs or LLPINs,',
 ' one per line.',
 ' ┌──────────────────────────┐',
 ' │ L17110MH1973PLC019786    │',
 ' │ U72900CG2015PTC123456    │',
 ' │ …                        │',
 ' └──────────────────────────┘',
 ' [          Check           ]',
 ' Try an example',
 '',
 ' 20 checked',
 ' (All 20) (Need fixing 3)',
 ' (Warning 1) (Valid 16)',
 ' ────────────────────────────',
 ' 1 L17110MH1973PLC019786   ▸',
 '   ● Valid format',
 ' ────────────────────────────',
 ' 2 U72900CG2015PTC123456   ▾',
 '   ● Needs fixing',
] + split_phone + [
 '  × Positions 7–8: found CG.',
 '    MCA uses CT for',
 '    Chhattisgarh. Did you',
 '    mean U72900CT2015PTC…?',
 '    [Copy]',
 ' ────────────────────────────',
 ' 3 AAA-1234                ▸',
 '   ● Valid format',
 ' ────────────────────────────',
 ' …',
]
print('\n'.join(frame(phoneA, 30)))
print()
listB = [
 ' 20 checked',
 ' (All) (Need fixing 3)',
 ' (Warning 1) (Valid 16)',
 ' ──────────────────────',
 ' 1 L17110MH1973PLC0…  ›',
 '   ● Valid format',
 ' 2 U72900CG2015PTC1…  ›',
 '   ● Needs fixing',
 ' 3 AAA-1234           ›',
 '   ● Valid format',
 ' 4 27AAACR5055K1Z7    ›',
 '   ● Needs fixing',
 ' …',
]
detailB = [
 ' ← All results',
 ' Line 2 of 20',
 ' U72900CG2015PTC123456',
 ' ● Needs fixing',
 '',
 ' [split CIN, 3 boxes',
 '  × 2 rows, as in',
 '  Layout 1]',
 '',
 ' × Positions 7–8: found',
 '   CG. Did you mean …?',
 '   [Copy]',
 '',
 ' [‹ Previous] [Next ›]',
]
print('\n'.join(side(frame(listB, 24), frame(detailB, 24), 3)))
EOF
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/sketch" && PYTHONIOENCODING=utf-8 python frame.py
```

description:

```text
Generate aligned phone sketches
```

Result:

```text
┌──────────────────────────────┐
│ CIN and LLPIN checker        │
│ Paste CINs or LLPINs,        │
│ one per line.                │
│ ┌──────────────────────────┐ │
│ │ L17110MH1973PLC019786    │ │
│ │ U72900CG2015PTC123456    │ │
│ │ …                        │ │
│ └──────────────────────────┘ │
│ [          Check           ] │
│ Try an example               │
│                              │
│ 20 checked                   │
│ (All 20) (Need fixing 3)     │
│ (Warning 1) (Valid 16)       │
│ ──────────────────────────── │
│ 1 L17110MH1973PLC019786   ▸  │
│   ● Valid format             │
│ ──────────────────────────── │
│ 2 U72900CG2015PTC123456   ▾  │
│   ● Needs fixing             │
│  ┌───┐    ┌───────┐ ╔════╗   │
│  │ U │    │ 72900 │ ║ CG ║   │
│  └───┘    └───────┘ ╚════╝   │
│  Unlisted Industry  Not a    │
│                     state    │
│  ┌──────┐ ┌─────┐ ┌────────┐ │
│  │ 2015 │ │ PTC │ │ 123456 │ │
│  └──────┘ └─────┘ └────────┘ │
│  Year     Private Reg. no.   │
│           ltd                │
│  × Positions 7–8: found CG.  │
│    MCA uses CT for           │
│    Chhattisgarh. Did you     │
│    mean U72900CT2015PTC…?    │
│    [Copy]                    │
│ ──────────────────────────── │
│ 3 AAA-1234                ▸  │
│   ● Valid format             │
│ ──────────────────────────── │
│ …                            │
└──────────────────────────────┘

┌────────────────────────┐   ┌────────────────────────┐
│ 20 checked             │   │ ← All results          │
│ (All) (Need fixing 3)  │   │ Line 2 of 20           │
│ (Warning 1) (Valid 16) │   │ U72900CG2015PTC123456  │
│ ────────────────────── │   │ ● Needs fixing         │
│ 1 L17110MH1973PLC0…  › │   │                        │
│   ● Valid format       │   │ [split CIN, 3 boxes    │
│ 2 U72900CG2015PTC1…  › │   │  × 2 rows, as in       │
│   ● Needs fixing       │   │  Layout 1]             │
│ 3 AAA-1234           › │   │                        │
│   ● Valid format       │   │ × Positions 7–8: found │
│ 4 27AAACR5055K1Z7    › │   │   CG. Did you mean …?  │
│   ● Needs fixing       │   │   [Copy]               │
│ …                      │   │                        │
└────────────────────────┘   │ [‹ Previous] [Next ›]  │
                             └────────────────────────┘
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Bash: Check laptop sketch widths</summary>

command:

```text
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/sketch" && cat > laptop.py <<'EOF'
A = r'''
 CIN and LLPIN checker
 Paste CINs or LLPINs, one per line. See which are valid and exactly
 which part is wrong.

 ┌──────────────────────────────────────────┐   ┌─────────────────────────┐
 │ L17110MH1973PLC019786                    │   │ 20 CHECKED              │
 │ U72900CG2015PTC123456                    │   │                         │
 │ AAA-1234                                 │   │ ● 16  Valid format      │
 │ …                                        │   │ ● 1   Warning           │
 │                 [Try an example] [Check] │   │ ● 3   Need fixing       │
 └──────────────────────────────────────────┘   └─────────────────────────┘

 Show: (All 20) (Need fixing 3) (Warning 1) (Valid 16)
 ───────────────────────────────────────────────────────────────────────────
  1  L17110MH1973PLC019786   Listed · Maharashtra · 1973 · Public ltd    ▸
                                                        ● Valid format
 ───────────────────────────────────────────────────────────────────────────
  2  U72900CG2015PTC123456                               ● Needs fixing  ▾

     ┌───┐       ┌───────┐   ╔════╗      ┌──────┐    ┌─────┐     ┌────────┐
     │ U │       │ 72900 │   ║ CG ║      │ 2015 │    │ PTC │     │ 123456 │
     └───┘       └───────┘   ╚════╝      └──────┘    └─────┘     └────────┘
     Unlisted    Industry    Not a state Year        Private ltd Reg. no.

     × Positions 7–8: found CG, expected a state code such as MH or DL.
       CG is the ISO code for Chhattisgarh; MCA uses CT.
       Did you mean U72900CT2015PTC123456?  [Copy]
 ───────────────────────────────────────────────────────────────────────────
  3  AAA-1234                LLP                                         ▸
                                                        ● Valid format
 ───────────────────────────────────────────────────────────────────────────
  …
 Valid format means the number is built correctly. It doesn't confirm …

 This is a take-home project, not an official FileSure page.
'''
B = r'''
 CIN and LLPIN checker
 Paste CINs or LLPINs, one per line.
 ┌─────────────────────────────────────────────────────────────────────────┐
 │ L17110MH1973PLC019786                                                   │
 │ U72900CG2015PTC123456                                                   │
 │                                                [Try an example] [Check] │
 └─────────────────────────────────────────────────────────────────────────┘
 20 checked   Show: (All 20) (Need fixing 3) (Warning 1) (Valid 16)

 ┌───────────────────────────────┐ ┌───────────────────────────────────────┐
 │ 1  L17110MH1973PLC019786   ●  │ │ LINE 2                                │
 │▌2  U72900CG2015PTC123456   ●  │ │ U72900CG2015PTC123456  ● Needs fixing │
 │ 3  AAA-1234                ●  │ │                                       │
 │ 4  27AAACR5055K1Z7         ●  │ │ [split CIN, 6 boxes across, labels    │
 │ 5  L72900KA2015PTC123456   ●  │ │  under each, wrong part in red]       │
 │ …                             │ │                                       │
 │ 20 U62099KA2026PTC123456   ●  │ │ × Positions 7–8: found CG …           │
 │                               │ │   Did you mean …?  [Copy]             │
 │                               │ │                                       │
 │                               │ │ [‹ Previous]          [Next problem ›]│
 └───────────────────────────────┘ └───────────────────────────────────────┘
   list scrolls                      stays in view; ↑ ↓ keys move
'''
for name, s in (('A', A), ('B', B)):
    w = max(len(l) for l in s.splitlines())
    print(name, 'max width', w)
EOF
PYTHONIOENCODING=utf-8 python laptop.py
```

description:

```text
Check laptop sketch widths
```

Result:

```text
A max width 76
B max width 76
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Bash: Verify the sketch boxes line up</summary>

command:

```text
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/sketch" && cat >> laptop.py <<'EOF'
import re
for name, s in (('A', A), ('B', B)):
    cols = {}
    for l in s.splitlines():
        idx = tuple(i for i,ch in enumerate(l) if ch in '│║┌┐└┘╔╗╚╝')
        if idx: cols.setdefault(idx, 0); cols[idx] += 1
    print(name, sorted(cols.items()))
lab = [l for l in A.splitlines() if l.strip().startswith('Unlisted')][0]
box = [l for l in A.splitlines() if l.strip().startswith('┌───┐')][0]
print('label starts', [m.start() for m in re.finditer(r'(?<=  )\S|^\s+\S', lab)][:8], '| box starts', [m.start() for m in re.finditer(r'[┌╔]', box)])
EOF
PYTHONIOENCODING=utf-8 python laptop.py 2>&1 | tail -4
```

description:

```text
Verify the sketch boxes line up
```

Result:

```text
B max width 76
A [((1, 44, 48, 74), 7), ((5, 9, 17, 25, 29, 34, 41, 48, 53, 59, 65, 74), 3)]
B [((1, 33, 35, 75), 12), ((1, 75), 5)]
label starts [0, 17, 29, 53] | box starts [5, 17, 29, 41, 53, 65]
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Bash: Regenerate phone sketches without cut-off numbers</summary>

command:

```text
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/sketch" && PYTHONIOENCODING=utf-8 python - <<'EOF'
src = open('frame.py', encoding='utf-8').read()
src = src.replace("""    '    Chhattisgarh. Did you',
 '    mean U72900CT2015PTC…?',""", """    '    Chhattisgarh. Did you mean',
 '    U72900CT2015PTC123456?',""")
src = src.replace("""' 1 L17110MH1973PLC0…  ›',
 '   ● Valid format',
 ' 2 U72900CG2015PTC1…  ›',
 '   ● Needs fixing',
 ' 3 AAA-1234           ›',
 '   ● Valid format',
 ' 4 27AAACR5055K1Z7    ›',
 '   ● Needs fixing',""", """' 1 L17110MH1973PLC019786',
 '   ● Valid format      ›',
 ' 2 U72900CG2015PTC123456',
 '   ● Needs fixing      ›',
 ' 3 AAA-1234',
 '   ● Valid format      ›',
 ' 4 27AAACR5055K1Z7',
 '   ● Needs fixing      ›',""")
exec(src)
EOF
```

description:

```text
Regenerate phone sketches without cut-off numbers
```

Result:

```text
┌──────────────────────────────┐
│ CIN and LLPIN checker        │
│ Paste CINs or LLPINs,        │
│ one per line.                │
│ ┌──────────────────────────┐ │
│ │ L17110MH1973PLC019786    │ │
│ │ U72900CG2015PTC123456    │ │
│ │ …                        │ │
│ └──────────────────────────┘ │
│ [          Check           ] │
│ Try an example               │
│                              │
│ 20 checked                   │
│ (All 20) (Need fixing 3)     │
│ (Warning 1) (Valid 16)       │
│ ──────────────────────────── │
│ 1 L17110MH1973PLC019786   ▸  │
│   ● Valid format             │
│ ──────────────────────────── │
│ 2 U72900CG2015PTC123456   ▾  │
│   ● Needs fixing             │
│  ┌───┐    ┌───────┐ ╔════╗   │
│  │ U │    │ 72900 │ ║ CG ║   │
│  └───┘    └───────┘ ╚════╝   │
│  Unlisted Industry  Not a    │
│                     state    │
│  ┌──────┐ ┌─────┐ ┌────────┐ │
│  │ 2015 │ │ PTC │ │ 123456 │ │
│  └──────┘ └─────┘ └────────┘ │
│  Year     Private Reg. no.   │
│           ltd                │
│  × Positions 7–8: found CG.  │
│    MCA uses CT for           │
│    Chhattisgarh. Did you     │
│    mean U72900CT2015PTC…?    │
│    [Copy]                    │
│ ──────────────────────────── │
│ 3 AAA-1234                ▸  │
│   ● Valid format             │
│ ──────────────────────────── │
│ …                            │
└──────────────────────────────┘

┌────────────────────────┐   ┌────────────────────────┐
│ 20 checked             │   │ ← All results          │
│ (All) (Need fixing 3)  │   │ Line 2 of 20           │
│ (Warning 1) (Valid 16) │   │ U72900CG2015PTC123456  │
│ ────────────────────── │   │ ● Needs fixing         │
│ 1 L17110MH1973PLC019786│   │                        │
│   ● Valid format      ›│   │ [split CIN, 3 boxes    │
│ 2 U72900CG2015PTC123456│   │  × 2 rows, as in       │
│   ● Needs fixing      ›│   │  Layout 1]             │
│ 3 AAA-1234             │   │                        │
│   ● Valid format      ›│   │ × Positions 7–8: found │
│ 4 27AAACR5055K1Z7      │   │   CG. Did you mean …?  │
│   ● Needs fixing      ›│   │   [Copy]               │
│ …                      │   │                        │
└────────────────────────┘   │ [‹ Previous] [Next ›]  │
                             └────────────────────────┘
Shell cwd was reset to d:\cin-checker
```

</details>

**Claude:**



**Style note:** updated and committed (`83d5779`).
- Buttons use `#864d94`.
- On hover they go darker, to `#72417e`. That's my pick; white text on it is 7.6:1.
- FileSure's exact purple `#a860b9` is used only for small accents: the title words, focus rings and dots.
- The bottom line reads "This is a take-home project, not an official FileSure page."
- The Vercel checklist in `.claude/` isn't committed yet. I'll include it in the page commit unless you'd rather leave it out.

Below are the two layouts. In the sketches, `╔═╗` means a red box.

## What's the same in both

- **Order:** title, paste box, the counts, then the results. **Try an example** fills in a sample list with one of each kind, so a first-time visitor sees every case without reading instructions.
- **The counts are also filters:** click "Need fixing 3" to see only those.
- **Pasted order, with line numbers,** so people can find each number in their spreadsheet.
- **The split CIN:**
  - A CIN gets 6 boxes. An LLPIN gets 2 (letters, then digits).
  - The label under each box gives the meaning for codes (MH → Maharashtra) and the part name for numbers (Year).
  - If only one character is wrong, just that character is marked inside its box:
    ```
    ╔══════╗
    ║ 2O15 ║  × Position 10: found the letter O, expected a digit.
    ╚══^═══╝    Did you mean U72900KA2015PTC123456?  [Copy]
    ```
- **No boxes when the parts can't be placed:** a wrong length (20 characters), a GSTIN or PAN, or two numbers on one line get one plain sentence instead.
- **The paste box stops growing at about 10 lines and scrolls,** so 1000 lines don't push the results off screen.

## Layout 1: one list, problems already open

**Laptop:**
```
 CIN and LLPIN checker
 Paste CINs or LLPINs, one per line. See which are valid and exactly
 which part is wrong.

 ┌──────────────────────────────────────────┐   ┌─────────────────────────┐
 │ L17110MH1973PLC019786                    │   │ 20 CHECKED              │
 │ U72900CG2015PTC123456                    │   │                         │
 │ AAA-1234                                 │   │ ● 16  Valid format      │
 │ …                                        │   │ ● 1   Warning           │
 │                 [Try an example] [Check] │   │ ● 3   Need fixing       │
 └──────────────────────────────────────────┘   └─────────────────────────┘

 Show: (All 20) (Need fixing 3) (Warning 1) (Valid 16)
 ───────────────────────────────────────────────────────────────────────────
  1  L17110MH1973PLC019786   Listed · Maharashtra · 1973 · Public ltd    ▸
                                                        ● Valid format
 ───────────────────────────────────────────────────────────────────────────
  2  U72900CG2015PTC123456                               ● Needs fixing  ▾

     ┌───┐       ┌───────┐   ╔════╗      ┌──────┐    ┌─────┐     ┌────────┐
     │ U │       │ 72900 │   ║ CG ║      │ 2015 │    │ PTC │     │ 123456 │
     └───┘       └───────┘   ╚════╝      └──────┘    └─────┘     └────────┘
     Unlisted    Industry    Not a state Year        Private ltd Reg. no.

     × Positions 7–8: found CG, expected a state code such as MH or DL.
       CG is the ISO code for Chhattisgarh; MCA uses CT.
       Did you mean U72900CT2015PTC123456?  [Copy]
 ───────────────────────────────────────────────────────────────────────────
  3  AAA-1234                LLP                                         ▸
                                                        ● Valid format
 ───────────────────────────────────────────────────────────────────────────
  …
 Valid format means the number is built correctly. It doesn't confirm …

 This is a take-home project, not an official FileSure page.
```

**Phone:**
```
┌──────────────────────────────┐
│ CIN and LLPIN checker        │
│ Paste CINs or LLPINs,        │
│ one per line.                │
│ ┌──────────────────────────┐ │
│ │ L17110MH1973PLC019786    │ │
│ │ U72900CG2015PTC123456    │ │
│ │ …                        │ │
│ └──────────────────────────┘ │
│ [          Check           ] │
│ Try an example               │
│                              │
│ 20 checked                   │
│ (All 20) (Need fixing 3)     │
│ (Warning 1) (Valid 16)       │
│ ──────────────────────────── │
│ 1 L17110MH1973PLC019786   ▸  │
│   ● Valid format             │
│ ──────────────────────────── │
│ 2 U72900CG2015PTC123456   ▾  │
│   ● Needs fixing             │
│  ┌───┐    ┌───────┐ ╔════╗   │
│  │ U │    │ 72900 │ ║ CG ║   │
│  └───┘    └───────┘ ╚════╝   │
│  Unlisted Industry  Not a    │
│                     state    │
│  ┌──────┐ ┌─────┐ ┌────────┐ │
│  │ 2015 │ │ PTC │ │ 123456 │ │
│  └──────┘ └─────┘ └────────┘ │
│  Year     Private Reg. no.   │
│           ltd                │
│  × Positions 7–8: found CG.  │
│    MCA uses CT for           │
│    Chhattisgarh.             │
│    Did you mean              │
│    U72900CT2015PTC123456?    │
│    [Copy]                    │
│ ──────────────────────────── │
│ 3 AAA-1234                ▸  │
│   ● Valid format             │
└──────────────────────────────┘
```

**How rows open:**
- **Need fixing and warning rows:** open from the start.
- **Valid rows:** one line; tap to see the boxes.
- **A single number:** always open.

Before anything is pasted, the card on the right of the laptop layout shows a sample split CIN, the way FileSure's compliance page shows "What you'll see". After **Check**, it becomes the counts.

## Layout 2: list on one side, detail on the other

**Laptop:**
```
 CIN and LLPIN checker
 Paste CINs or LLPINs, one per line.
 ┌─────────────────────────────────────────────────────────────────────────┐
 │ L17110MH1973PLC019786                                                   │
 │ U72900CG2015PTC123456                                                   │
 │                                                [Try an example] [Check] │
 └─────────────────────────────────────────────────────────────────────────┘
 20 checked   Show: (All 20) (Need fixing 3) (Warning 1) (Valid 16)

 ┌───────────────────────────────┐ ┌───────────────────────────────────────┐
 │ 1  L17110MH1973PLC019786   ●  │ │ LINE 2                                │
 │▌2  U72900CG2015PTC123456   ●  │ │ U72900CG2015PTC123456  ● Needs fixing │
 │ 3  AAA-1234                ●  │ │                                       │
 │ 4  27AAACR5055K1Z7         ●  │ │ [split CIN, 6 boxes across, labels    │
 │ 5  L72900KA2015PTC123456   ●  │ │  under each, wrong part in red]       │
 │ …                             │ │                                       │
 │ 20 U62099KA2026PTC123456   ●  │ │ × Positions 7–8: found CG …           │
 │                               │ │   Did you mean …?  [Copy]             │
 │                               │ │                                       │
 │                               │ │ [‹ Previous]          [Next problem ›]│
 └───────────────────────────────┘ └───────────────────────────────────────┘
   list scrolls                      stays in view; ↑ ↓ keys move
```

**Phone:** two screens. Tapping a row opens its detail.
```
┌────────────────────────┐   ┌────────────────────────┐
│ 20 checked             │   │ ← All results          │
│ (All) (Need fixing 3)  │   │ Line 2 of 20           │
│ (Warning 1) (Valid 16) │   │ U72900CG2015PTC123456  │
│ ────────────────────── │   │ ● Needs fixing         │
│ 1 L17110MH1973PLC019786│   │                        │
│   ● Valid format      ›│   │ [split CIN, 3 boxes    │
│ 2 U72900CG2015PTC123456│   │  × 2 rows, as in       │
│   ● Needs fixing      ›│   │  Layout 1]             │
│ 3 AAA-1234             │   │                        │
│   ● Valid format      ›│   │ × Positions 7–8: found │
│ 4 27AAACR5055K1Z7      │   │   CG. Did you mean …?  │
│   ● Needs fixing      ›│   │   [Copy]               │
│ …                      │   │                        │
└────────────────────────┘   │ [‹ Previous] [Next ›]  │
                             └────────────────────────┘
```

## 1, 20 and 1000 numbers

| | Layout 1: one list | Layout 2: list and detail |
|---|---|---|
| **1 number** | No counts or filters. The result opens straight away with large boxes. | The same: the list is hidden and only the detail shows. |
| **20** | Counts and filters. Problems open, valid rows one line each. | A list of 20, with the first problem selected. |
| **1000, laptop** | The "Need fixing" filter shows only problems. Boxes are drawn only for open rows, so it stays fast. | The list scrolls, the detail stays in view, and Next jumps to the next problem. |
| **1000, phone** | A long scroll; the filter is the way through. | Tap, back, tap, or use Next on the detail screen. |

## My pick: Layout 1

- **First-time visitors don't have to find anything.** Every problem is already open with the wrong box in red. In Layout 2, the split CIN is behind a click, or on a second screen on the phone, and the visitor first has to realise the rows can be clicked.
- **You see all the problems at once.** Someone with 3 mistakes can fix and copy all 3 in one scroll.
- **It stays plain.** It's one column on laptop and phone. There's no selected row, no second phone screen and no back-button handling, so there's less JavaScript for you to explain or change live.
- **It already looks like FileSure.** The paste box with the card beside it is their compliance-check layout, and the rows are their "What you'll see" rows.

**The downside:** with many errors, say 300 out of 1000, the page gets very long. Each open problem is about 8 lines tall, and you can't step through them one at a time the way Layout 2's Next button lets you. The filter helps but doesn't fix that. If FileSure tests with big, messy lists, I'd add a "Close all" link: a small addition, not a reason to switch layouts.

**Two smaller points:**
- **Wording:** the sketches say "Needs fixing" because that's your phrase, but the rules in [docs/test-cases.md](docs/test-cases.md) call it "Invalid". We should use one; if you like "Needs fixing", I'll update the docs.
- **No download button:** neither layout has one, to keep it plain. For 1000 numbers, a CA might want a "Download results (CSV)" button. Tell me if you want it.


---

## My prompt 11  (24 Dec 2026, 01:59 AM IST)

```text
go with layout 1
```

---

**Claude:**

Going with Layout 1. One open question from my last message: **Invalid** vs **Needs fixing**. Your rules in [docs/test-cases.md](docs/test-cases.md) say "Invalid", so I'll keep that unless you say otherwise; changing it later is one word. First I'll re-read the rules, since the page has to show exactly what they promise.

<details><summary>Read: d:\cin-checker\docs\test-cases.md</summary>

file_path:

```text
d:\cin-checker\docs\test-cases.md
```

limit:

```text
96
```

Result:

```text
1	# Test cases for the CIN / LLPIN checker
2	
3	This file has two parts: the agreed rules for the checker, and 55 test inputs with expected results worked out from those rules. All open questions were decided on 24 December 2026. Cases 54–55 were added after the first build. The research behind the rules is in [cin-format.md](cin-format.md).
4	
5	## How to read the tables
6	
7	- **Result** is one of three values: **Valid format**, **Valid format + warning**, **Invalid**. Blank lines are skipped and get no result.
8	- **Positions** are counted from 1 in the cleaned number. In an LLPIN, positions 1–3 are letters, position 4 is the hyphen, and positions 5–8 are digits.
9	- **Real** means a CIN or LLPIN found during research (sources in [cin-format.md](cin-format.md)). **Made up** means invented for the test. A made-up number may or may not belong to a real company. That doesn't matter, because the checker only checks format.
10	- **`{Y}` means the current year** in India time when the test runs. `{Y+1}` is the year after. The example values in brackets assume today, 24 December 2026, so `{Y}` = 2026. **No test hard-codes a year as "the future".**
11	- For a valid CIN, "what the user sees" lists: listing · state · year · company type · industry code · registration number.
12	
13	---
14	
15	## Rules
16	
17	### Results and wording
18	
19	1. **Three results:** Valid format, Valid format + warning, Invalid.
20	2. **"Valid" means the format is right, nothing more.** Each result shows details plainly ("Listed", "Maharashtra", …). This line appears once, under the results:
21	   > Valid format means the number is built correctly. It doesn't confirm that the company exists or that this is still its CIN. Details such as listed/unlisted, state and company type are read from the number itself and may be out of date, because a CIN changes when a company lists, converts or moves state. Check MCA's master data to be sure.
22	3. **Warnings, and only these:**
23	   - Listed (`L`) with a private company type: `PTC`, `OPC`, `FTC` or `ULT`.
24	   - Registration number `000000`.
25	
26	   These are **not** warnings: state code and year that don't seem to match; an OPC with an old year; a 2026 ROC code with an old year; the disputed codes `FLC`, `GAP` and `GAT`, even when listed (they get a note instead, see rule 12).
27	
28	### Reading a line
29	
30	4. **How a line is read:**
31	   1. Normalise it: convert full-width characters to normal ones, remove invisible characters, change to capitals, trim the ends.
32	   2. If the whole line, ignoring spaces, hyphens and dots, is one CIN (21 letters/digits) or one LLPIN (3 letters + 4 digits), check that.
33	   3. Otherwise, look for a CIN or LLPIN that stands on its own in the line, not touching other letters or digits. If there is exactly one, check it and tell the user which text was ignored. **A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.**
34	   4. If there are two or more CINs/LLPINs on the line, it's invalid ("two numbers on one line"). Other numbers on the line, such as a GSTIN on a letterhead, are just ignored text.
35	   5. If there are none, check whether the line is a GSTIN, PAN or FCRN (rule 17). Otherwise, report on the part that looks closest to a CIN or LLPIN (rule 7).
36	
37	   Letters from other alphabets count as letters in steps 2–3. That way a Cyrillic "М" gets reported (rule 16) instead of splitting the number in two.
38	5. **Every cleaning step is reported:** capitals, spaces, hyphens/dots/dashes inside a CIN, invisible characters, full-width characters, dashes (– —) in place of the LLPIN hyphen, a missing LLPIN hyphen, and ignored text. Only the number itself is cleaned: ignored text is shown exactly as pasted, dashes included.
39	6. **Blank lines are skipped.** A line that repeats an earlier one is checked normally and gets the note "Same as line N".
40	
41	### CIN checks
42	
43	7. **Length:** 21 characters. If the length is wrong, report one problem ("found 20 characters; a CIN has 21") plus a guess at what it is. Don't run the position checks, because a missing character shifts everything after it.
44	8. **Position 1:** `L` (shown as "Listed") or `U` (shown as "Unlisted").
45	9. **Positions 2–6:** 5 digits, shown as digits with no industry name. `99999` is fine.
46	10. **Positions 7–8:** any of the 47 codes in [cin-format.md section 2](cin-format.md#2-state-and-roc-codes), including old and alternate ones. Shown as the state name, with no "older code" label. `TG` and `TS` both show "Telangana". ROC codes show the state first:
47	
48	    | Code | Shown as |
49	    |---|---|
50	    | PN | Maharashtra (ROC Pune) |
51	    | MR | Maharashtra (ROC Mumbai-II) |
52	    | ME | Maharashtra (ROC Nagpur) |
53	    | TZ | Tamil Nadu (ROC Coimbatore) |
54	    | DC | Delhi (ROC Delhi-II) |
55	    | UW | Uttar Pradesh (ROC Uttar Pradesh-II) |
56	    | WR | West Bengal (ROC Kolkata-II) |
57	
58	11. **Positions 9–12:** 4 digits, from **1850** (the Joint Stock Companies Act) up to **the current year**. The current year comes from today's date **in India time (IST)**, read when the check runs. It is never a fixed number. `9999` is invalid, with the message "looks like a placeholder year that appears in some old records". No warning when the year and state code don't seem to match.
59	12. **Positions 13–15:** one of the 12 codes, shown as:
60	
61	    | Code | Shown as |
62	    |---|---|
63	    | PLC | Public limited company |
64	    | PTC | Private limited company |
65	    | OPC | One Person Company |
66	    | NPL | Section 8 not-for-profit company |
67	    | GOI | Central Government company |
68	    | SGC | State Government company |
69	    | FTC | Private company, subsidiary of a foreign company |
70	    | FLC | Sources differ: public company that is a subsidiary of a foreign company, or public financial lease company |
71	    | GAP | Sources differ: public company limited by guarantee, or public "general association" |
72	    | GAT | Sources differ: private company limited by guarantee, or private "general association" |
73	    | ULL | Public company with unlimited liability |
74	    | ULT | Private company with unlimited liability |
75	
76	13. **Positions 16–21:** 6 digits. `000000` gets a warning.
77	14. **Every problem is listed**, each with its position, what was found and what was expected. Each part gets at most one problem: if position 15 isn't a letter, we don't also say "unknown type code". If the year isn't a number, its range isn't checked.
78	
79	### LLPIN
80	
81	15. **Format:** 3 letters, a hyphen, 4 digits. Shown as "LLP", with the line "An LLPIN doesn't show the state, year, industry or type." Foreign LLPINs (FLLPINs) aren't told apart from LLPINs.
82	
83	### Typos
84	
85	16. **Hints are given for:** O instead of 0, I instead of 1 (and the reverse, by position); lookalike letters from other alphabets; and these known wrong codes: `CG` → `CT`, `UK` → `UT` or `UR`, `PVT` → `PTC`, and `LLP` in the type position ("LLPs have an LLPIN, not a CIN"). A complete corrected number is offered only if it passes every check; otherwise only per-problem hints are shown. **Nothing is ever changed silently.**
86	
87	### Other identifiers
88	
89	17. **GSTIN, PAN or FCRN** → Invalid, and say what it is. For a PAN, also say who it belongs to, based on its 4th letter (`C` company, `F` firm, `P` individual, …). The GSTIN check character isn't verified.
90	
91	---
92	
93	## 1. Valid CINs and LLPINs
94	
95	| # | Input | Result | What the user sees | Notes |
96	|---|---|---|---|---|
```

</details>

<details><summary>Claude's thinking</summary>

```text
The three labels match the rules: Valid format, Valid format + warning, and Invalid. I'm hosting the Geist font locally from Vercel's official package rather than loading it from Google.


```

</details>

<details><summary>Bash: Check the Geist font package and its licence</summary>

command:

```text
curl -s https://registry.npmjs.org/geist/latest | python -c "import sys,json; d=json.load(sys.stdin); print('version', d['version'], '| license', d.get('license'), '| repo', (d.get('repository') or {}).get('url'), '| tarball', d['dist']['tarball'])"
curl -s https://api.github.com/repos/vercel/geist-font | python -c "import sys,json; d=json.load(sys.stdin); print(d.get('full_name'), '| owner', d['owner']['login'], '| license', (d.get('license') or {}).get('spdx_id'), '| stars', d.get('stargazers_count'))"
```

description:

```text
Check the Geist font package and its licence
```

Result:

```text
version 1.10.0 | license OFL-1.1 | repo git+https://github.com/vercel/geist-font.git | tarball https://registry.npmjs.org/geist/-/geist-1.10.0.tgz
vercel/geist-font | owner vercel | license OFL-1.1 | stars 3859
```

</details>

<details><summary>Bash: Download Geist and list its font files</summary>

command:

```text
D="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/geist"; rm -rf "$D"; mkdir -p "$D"
curl -sL https://registry.npmjs.org/geist/-/geist-1.10.0.tgz -o "$D/geist.tgz" && tar -xzf "$D/geist.tgz" -C "$D"
find "$D/package" -iname "*.woff2" | sed "s#$D/package/##" | head -20; ls "$D/package" | head; find "$D/package" -iname "*LICENSE*" -o -iname "OFL*" | sed "s#$D/package/##"
```

description:

```text
Download Geist and list its font files
```

Result:

```text
dist/fonts/geist-mono/GeistMono-Black.woff2
dist/fonts/geist-mono/GeistMono-BlackItalic.woff2
dist/fonts/geist-mono/GeistMono-Bold.woff2
dist/fonts/geist-mono/GeistMono-BoldItalic.woff2
dist/fonts/geist-mono/GeistMono-ExtraBoldItalic.woff2
dist/fonts/geist-mono/GeistMono-ExtraLightItalic.woff2
dist/fonts/geist-mono/GeistMono-Italic.woff2
dist/fonts/geist-mono/GeistMono-Italic[wght].woff2
dist/fonts/geist-mono/GeistMono-Light.woff2
dist/fonts/geist-mono/GeistMono-LightItalic.woff2
dist/fonts/geist-mono/GeistMono-Medium.woff2
dist/fonts/geist-mono/GeistMono-MediumItalic.woff2
dist/fonts/geist-mono/GeistMono-Regular.woff2
dist/fonts/geist-mono/GeistMono-SemiBold.woff2
dist/fonts/geist-mono/GeistMono-SemiBoldItalic.woff2
dist/fonts/geist-mono/GeistMono-Thin.woff2
dist/fonts/geist-mono/GeistMono-ThinItalic.woff2
dist/fonts/geist-mono/GeistMono-UltraBlack.woff2
dist/fonts/geist-mono/GeistMono-UltraLight.woff2
dist/fonts/geist-mono/GeistMono-Variable.woff2
LICENSE.txt
README.md
dist
font
font.d.ts
package.json
LICENSE.txt
```

</details>

<details><summary>Bash: Check the variable font files and licence</summary>

command:

```text
D="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/geist/package"
ls -la "$D/dist/fonts/geist-sans/" | grep -i variable; ls -la "$D/dist/fonts/geist-mono/GeistMono-Variable.woff2"
head -12 "$D/LICENSE.txt"
python -c "
import sys
for f in sys.argv[1:]:
    b=open(f,'rb').read(4); print(f.split('/')[-1], b)" "$D/dist/fonts/geist-sans/Geist-Variable.woff2" "$D/dist/fonts/geist-mono/GeistMono-Variable.woff2"
```

description:

```text
Check the variable font files and licence
```

Result:

```text
-rw-r--r-- 1 sarvesh raam 197609 169056 Oct 26  1985 Geist-Variable.ttf
-rw-r--r-- 1 sarvesh raam 197609  69764 Oct 26  1985 Geist-Variable.woff2
-rw-r--r-- 1 sarvesh raam 197609 71196 Oct 26  1985 /c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/geist/package/dist/fonts/geist-mono/GeistMono-Variable.woff2
Copyright (c) 2023 Vercel, in collaboration with basement.studio

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL

-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
Geist-Variable.woff2 b'wOF2'
GeistMono-Variable.woff2 b'wOF2'
```

</details>

<details><summary>Claude's thinking</summary>

```text
Geist is from Vercel's repo under the OFL, so I can ship its font files with the page as long as the licence goes along; I'm copying them in and writing the page now.


```

</details>

<details><summary>Bash: Copy the Geist fonts and licence into the project</summary>

command:

```text
G="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/geist/package"
mkdir -p /d/cin-checker/fonts /d/cin-checker/scripts
cp "$G/dist/fonts/geist-sans/Geist-Variable.woff2" "$G/dist/fonts/geist-mono/GeistMono-Variable.woff2" /d/cin-checker/fonts/
cp "$G/LICENSE.txt" /d/cin-checker/fonts/OFL.txt
ls -la /d/cin-checker/fonts
```

description:

```text
Copy the Geist fonts and licence into the project
```

Result:

```text
total 156
drwxr-xr-x 1 sarvesh raam 197609     0 Dec 24 02:04 .
drwxr-xr-x 1 sarvesh raam 197609     0 Dec 24 02:04 ..
-rw-r--r-- 1 sarvesh raam 197609 69764 Dec 24 02:04 Geist-Variable.woff2
-rw-r--r-- 1 sarvesh raam 197609 71196 Dec 24 02:04 GeistMono-Variable.woff2
-rw-r--r-- 1 sarvesh raam 197609  4368 Dec 24 02:04 OFL.txt
```

</details>

<details><summary>Write: d:\cin-checker\index.html</summary>

file_path:

```text
d:\cin-checker\index.html
```

content:

```text
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>CIN and LLPIN checker</title>
  <meta name="description" content="Paste CINs or LLPINs, one per line. See which are valid and exactly which part is wrong.">
  <meta name="theme-color" content="#ffffff">
  <link rel="preload" href="fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="src/style.css">
  <script type="module" src="src/app.js"></script>
</head>
<body>
  <main class="page">
    <h1 class="title">CIN and LLPIN <span class="accent">checker</span></h1>
    <p class="lede">Paste CINs or LLPINs, one per line. See which are valid and exactly which part is wrong.</p>

    <div class="top">
      <form id="form" class="paste">
        <label for="numbers" class="label">Paste numbers</label>
        <div class="paste-box">
          <textarea id="numbers" name="numbers" rows="8" spellcheck="false" autocomplete="off"
            autocapitalize="off" translate="no" aria-describedby="hint"
            placeholder="L17110MH1973PLC019786&#10;AAA-1234&#10;…"></textarea>
          <div class="paste-actions">
            <button type="button" id="example" class="button secondary">Try an example</button>
            <button type="submit" class="button primary">Check</button>
          </div>
        </div>
        <p id="hint" class="hint">One per line. Spaces, dashes and lowercase are fine.</p>
      </form>

      <!-- Before a check: a sample of what you'll see. After: the counts. Filled in by app.js. -->
      <aside id="side" class="card side"></aside>
    </div>

    <section id="results" class="results" aria-label="Results" hidden>
      <div id="filters" class="filters"></div>
      <ol id="list" class="list"></ol>
      <p class="valid-note">Valid format means the number is built correctly. It doesn't confirm that the company exists or that this is still its CIN. Details such as listed/unlisted, state and company type are read from the number itself and may be out of date, because a CIN changes when a company lists, converts or moves state. Check MCA's master data to be sure.</p>
    </section>

    <p id="status" class="visually-hidden" aria-live="polite"></p>
  </main>

  <footer class="footer">This is a take-home project, not an official FileSure page.</footer>
</body>
</html>

```

Result:

```text
File created successfully at: d:\cin-checker\index.html (file state is current in your context — no need to Read it back)
```

</details>

**Claude:**

Now the page's JavaScript. It only displays results; all the checking stays in `checker.js`.

<details><summary>Write: d:\cin-checker\src\app.js</summary>

file_path:

```text
d:\cin-checker\src\app.js
```

content:

```text
// The page: reads the pasted list, runs the checker, shows the results.
// All the checking happens in checker.js. This file only displays.

import { checkList, STATE_CODES, COMPANY_TYPES } from './checker.js';

// ---------------------------------------------------------------------------
// Words and parts
// ---------------------------------------------------------------------------

// The three results (docs/test-cases.md, rule 1), as shown on the page.
const RESULT_NAMES = {
  valid: 'Valid format',
  warning: 'Valid format + warning',
  invalid: 'Invalid',
};

// The boxes a number is split into. start/end are positions in the cleaned
// number (0-based, end not included). meaning() gives the label under the box.
const CIN_PARTS = [
  { name: 'Listing', start: 0, end: 1, meaning: (code) => (code === 'L' ? 'Listed' : 'Unlisted') },
  { name: 'Industry code', start: 1, end: 6 },
  { name: 'State', start: 6, end: 8, meaning: (code) => STATE_CODES[code] },
  { name: 'Year', start: 8, end: 12 },
  { name: 'Type', start: 12, end: 15, meaning: (code) => typeName(code, 'Sources differ, see below') },
  { name: 'Reg. no.', start: 15, end: 21 },
];
const LLPIN_PARTS = [ // position 4 is the hyphen
  { name: 'Letters', start: 0, end: 3 },
  { name: 'Digits', start: 4, end: 8 },
];

// "Try an example": one of each kind of result.
const EXAMPLE = [
  'L17110MH1973PLC019786',
  'U72900CG2015PTC123456',
  'AAA-1234',
  'CIN \u2013 U62099ME2026PTC474086',
  'L72900KA2015PTC123456',
  'u72900ka2o15ptc123456',
  '27ABCDE1234F1Z5',
  'L17110MH1973PLC01978',
].join('\n');

// ---------------------------------------------------------------------------
// The page
// ---------------------------------------------------------------------------

const form = document.querySelector('#form');
const textarea = document.querySelector('#numbers');
const hint = document.querySelector('#hint');
const side = document.querySelector('#side');
const resultsSection = document.querySelector('#results');
const filters = document.querySelector('#filters');
const list = document.querySelector('#list');
const status = document.querySelector('#status');

const HINT_TEXT = hint.textContent;
let results = []; // the latest results, so a row's details can be drawn when it's opened

side.innerHTML = renderSample();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  check();
});

document.querySelector('#example').addEventListener('click', () => {
  textarea.value = EXAMPLE;
  check();
});

list.addEventListener('click', (event) => {
  const copyButton = event.target.closest('[data-copy]');
  if (copyButton) copy(copyButton);
  const head = event.target.closest('button.row-head');
  if (head) toggle(head.closest('.row'));
});

filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) showOnly(button.dataset.filter);
});

// Checks the pasted list and shows the results.
function check() {
  results = checkList(textarea.value);

  if (results.length === 0) {
    hint.textContent = 'Paste at least one CIN or LLPIN first.';
    hint.classList.add('error');
    resultsSection.hidden = true;
    side.innerHTML = renderSample();
    textarea.focus();
    return;
  }
  hint.textContent = HINT_TEXT;
  hint.classList.remove('error');

  const counts = { valid: 0, warning: 0, invalid: 0 };
  for (const r of results) counts[r.result]++;

  side.innerHTML = renderCounts(counts);
  filters.innerHTML = results.length > 1 ? renderFilters(counts) : '';
  list.innerHTML = results.map((r, index) => renderRow(r, index)).join('');
  resultsSection.hidden = false;
  status.textContent = `${plural(results.length, 'number')} checked: ${counts.valid} valid format, ` +
    `${counts.warning} with a warning, ${counts.invalid} invalid.`;

  // On a phone the results start below the paste box, out of sight.
  if (resultsSection.getBoundingClientRect().top > window.innerHeight) resultsSection.scrollIntoView();
}

// Opens or closes one row. A row's details are only drawn the first time it opens,
// so a list of 1000 stays fast.
function toggle(row) {
  const head = row.querySelector('.row-head');
  const body = row.querySelector('.row-body');
  const open = head.getAttribute('aria-expanded') !== 'true';
  if (open && body.innerHTML === '') body.innerHTML = renderBody(results[row.dataset.index]);
  head.setAttribute('aria-expanded', String(open));
  body.hidden = !open;
}

// Shows only the rows with one result ('valid', 'warning', 'invalid'), or 'all'.
function showOnly(filter) {
  for (const button of filters.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  for (const row of list.children) {
    row.hidden = filter !== 'all' && row.dataset.result !== filter;
  }
}

async function copy(button) {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Couldn\u2019t copy';
  }
  setTimeout(() => { button.textContent = 'Copy'; }, 2000);
}

// ---------------------------------------------------------------------------
// Drawing (each function returns HTML; anything from the user goes through esc)
// ---------------------------------------------------------------------------

// Before any check: what a result looks like.
function renderSample() {
  const sample = checkList('L17110MH1973PLC019786')[0];
  return `
    <p class="eyebrow">What you'll see</p>
    ${renderSplit(sample)}
    <p class="note">Each part of the number gets its own box. If a part is wrong, its box turns red.</p>`;
}

function renderCounts(counts) {
  const total = counts.valid + counts.warning + counts.invalid;
  const line = (result) => `
    <li class="count"><span class="dot dot-${result}"></span>
      <span class="count-number">${counts[result]}</span>${RESULT_NAMES[result]}</li>`;
  return `
    <p class="eyebrow">${total} checked</p>
    <ul class="counts">${line('valid')}${line('warning')}${line('invalid')}</ul>`;
}

// Filter buttons, problems first. A result nobody has gets no button.
function renderFilters(counts) {
  const total = counts.valid + counts.warning + counts.invalid;
  const button = (filter, label, count) => `
    <button type="button" class="button small secondary" data-filter="${filter}"
      aria-pressed="${filter === 'all'}">${label} ${count}</button>`;
  return `
    <span class="filters-total">${total} checked</span>
    <span class="filters-label">Show:</span>
    ${button('all', 'All', total)}
    ${counts.invalid ? button('invalid', 'Invalid', counts.invalid) : ''}
    ${counts.warning ? button('warning', 'Warning', counts.warning) : ''}
    ${counts.valid ? button('valid', 'Valid', counts.valid) : ''}`;
}

// One row of the list. Rows that need attention start open; valid ones start closed.
// A single result is always open and has nothing to click.
function renderRow(r, index) {
  const single = results.length === 1;
  const open = single || r.result !== 'valid';
  const headInside = `
    <span class="row-line">${r.line}</span>
    <span class="row-main">
      <span class="row-number" translate="no">${esc(r.value || r.input.trim())}</span>
      ${summaryOf(r) ? `<span class="row-summary">${esc(summaryOf(r))}</span>` : ''}
      ${notesOf(r) ? `<span class="row-notes">${esc(notesOf(r))}</span>` : ''}
    </span>
    <span class="pill pill-${r.result}"><span class="dot"></span>${RESULT_NAMES[r.result]}</span>`;

  const head = single
    ? `<div class="row-head">${headInside}</div>`
    : `<button type="button" class="row-head" aria-expanded="${open}" aria-controls="body-${index}">
         ${headInside}<span class="chevron" aria-hidden="true"></span></button>`;

  return `
    <li class="row" data-index="${index}" data-result="${r.result}">
      ${head}
      <div class="row-body" id="body-${index}" ${open ? '' : 'hidden'}>${open ? renderBody(r) : ''}</div>
    </li>`;
}

// What's inside an open row: the boxes, then what's wrong and how to fix it.
function renderBody(r) {
  const parts = [];
  if (r.value) parts.push(renderSplit(r));
  if (r.message) parts.push(`<p class="message">${esc(r.message)}</p>`);

  if (r.problems.length) {
    const showHints = r.suggestions.length === 0; // a full fix replaces the per-problem hints (rule 16)
    parts.push(`<ul class="problems">${r.problems.map((p) => renderProblem(r, p, showHints)).join('')}</ul>`);
  }
  for (const suggestion of r.suggestions) {
    parts.push(`
      <p class="suggestion">Did you mean <span class="mono" translate="no">${esc(suggestion)}</span>?
        <button type="button" class="button small secondary" data-copy="${esc(suggestion)}">Copy</button></p>`);
  }
  if (r.warnings.length) {
    parts.push(`<ul class="warnings">${r.warnings.map((w) =>
      `<li><span class="icon" aria-hidden="true">!</span>${esc(w)}</li>`).join('')}</ul>`);
  }

  const type = r.kind === 'CIN' && r.value ? r.value.slice(12, 15) : '';
  if (COMPANY_TYPES[type]?.startsWith('Sources differ')) {
    parts.push(`<p class="note">Sources differ on what ${type} means: ${esc(COMPANY_TYPES[type].replace('Sources differ: ', ''))}.</p>`);
  }
  if (r.details?.note) parts.push(`<p class="note">${esc(r.details.note)}</p>`);
  return parts.join('');
}

// The number in boxes, one per part, with a label under each.
// A part with a problem is red, and the exact wrong characters are marked.
function renderSplit(r) {
  const parts = r.kind === 'CIN' ? CIN_PARTS : LLPIN_PARTS;
  return `<ol class="split" aria-label="Parts of the ${r.kind}">${parts.map((part) => {
    const text = r.value.slice(part.start, part.end);
    const problem = r.problems.find((p) => p.start >= part.start && p.end <= part.end);
    const chars = [...text].map((char, i) => {
      const position = part.start + i;
      const wrong = problem && position >= problem.start && position < problem.end;
      return wrong ? `<mark>${esc(char)}</mark>` : esc(char);
    }).join('');
    const meaning = problem ? 'Not valid' : part.meaning?.(text);
    return `
      <li class="part${problem ? ' bad' : ''}">
        <span class="box" translate="no">${chars}</span>
        <span class="part-name">${part.name}</span>
        ${meaning ? `<span class="part-meaning">${esc(meaning)}</span>` : ''}
      </li>`;
  }).join('')}</ol>`;
}

// One problem: which part, what was found, what was expected, and any hint.
function renderProblem(r, p, showHints) {
  const parts = r.kind === 'CIN' ? CIN_PARTS : LLPIN_PARTS;
  const part = p.start === null ? null : parts.find((x) => p.start >= x.start && p.end <= x.end);
  let text = part
    ? `${part.name} (position${p.position.includes('\u2013') ? 's' : ''} ${p.position}): found \u201C${p.found}\u201D, expected ${p.expected}.`
    : `Found ${p.found}, expected ${p.expected}.`;
  if (p.note) text += ` ${p.note}`;
  if (showHints && p.hints.length) text += ` Did you mean ${p.hints.map((h) => `\u201C${h}\u201D`).join(' or ')}?`;
  return `<li><span class="icon" aria-hidden="true">\u00D7</span>${esc(text)}</li>`;
}

// The short line under a valid number, e.g. "Listed · Maharashtra · 1973 · Public limited company".
function summaryOf(r) {
  if (r.result === 'invalid') return '';
  if (r.kind === 'LLPIN') return 'LLP';
  const d = r.details;
  return [d.listing, d.state, d.year, typeName(r.value.slice(12, 15), `${r.value.slice(12, 15)} (sources differ)`)].join(' \u00B7 ');
}

// What was cleaned or ignored (rule 5), and repeats (rule 6). Shown even when the row is closed.
function notesOf(r) {
  const notes = [];
  if (r.ignored.length) notes.push(`Ignored: ${r.ignored.map((text) => `\u201C${text}\u201D`).join(', ')}`);
  if (r.cleaned.length) notes.push(`Cleaned: ${r.cleaned.join(', ')}`);
  return [...notes, ...r.notes].join(' \u00B7 ');
}

// A company type's name; for the three disputed codes, a short stand-in.
function typeName(code, ifDisputed) {
  const name = COMPANY_TYPES[code];
  return name.startsWith('Sources differ') ? ifDisputed : name;
}

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function plural(n, word) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

```

Result:

```text
File created successfully at: d:\cin-checker\src\app.js (file state is current in your context — no need to Read it back)
```

</details>

**Claude:**

Now the styles, using the values from [docs/style.md](docs/style.md):

<details><summary>Write: d:\cin-checker\src\style.css</summary>

file_path:

```text
d:\cin-checker\src\style.css
```

content:

```text
/* Styles for the checker page. Every value comes from docs/style.md. */

@font-face {
  font-family: Geist;
  src: url("../fonts/Geist-Variable.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}
@font-face {
  font-family: "Geist Mono";
  src: url("../fonts/GeistMono-Variable.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

:root {
  --button: #864d94;
  --button-hover: #72417e;
  --accent: #a860b9;           /* small accents only */
  --tint-hover: #fcefff;
  --tint-ring: #fbebff;

  --text-primary: #192839;
  --text-body: #545454;
  --text-muted: #6b6e78;

  --bg: #ffffff;
  --surface: #fafafa;
  --border: #e5e7eb;
  --border-input: #d1d5db;
  --divider: #f2f2f2;

  --valid-bg: #ecfdf3;   --valid-border: #bbf7d0;   --valid-text: #15803d;
  --warning-bg: #fff6ed; --warning-border: #f2e6da; --warning-text: #a75707;
  --invalid-bg: #fef2f2; --invalid-border: #fecaca; --invalid-text: #de1818;

  --sans: Geist, system-ui, -apple-system, sans-serif;
  --mono: "Geist Mono", ui-monospace, monospace;

  --radius-control: 6px;
  --radius-card: 14px;
  --shadow-card: 0 2px 20px rgba(0, 0, 0, 0.04);
}

/* ---- Page ---------------------------------------------------------------- */

body {
  margin: 0;
  background: var(--bg);
  color: var(--text-body);
  font: 400 14px/20px var(--sans);
  -webkit-font-smoothing: antialiased;
}

.page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 32px 32px;
}

.title {
  margin: 0;
  font: 600 32px/1.1 var(--sans);
  letter-spacing: -1.2px;
  color: var(--text-primary);
  text-wrap: balance;
}
.accent { color: var(--accent); }

.lede {
  max-width: 640px;
  margin: 16px 0 0;
  font: 400 16px/1.55 var(--sans);
  text-wrap: pretty;
}

.top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 364px);
  gap: 48px;
  align-items: start;
  margin-top: 32px;
}

.footer {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 32px 32px;
  border-top: 1px solid var(--border);
  font: 400 12px/18px var(--sans);
  color: var(--text-muted);
}

.mono { font-family: var(--mono); }

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

/* ---- Small labels, cards, notes ------------------------------------------ */

.label,
.eyebrow {
  display: block;
  margin: 0 0 4px;
  font: 600 12px/normal var(--sans);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.card {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: var(--radius-card);
  background: var(--bg);
  box-shadow: var(--shadow-card);
}

.note,
.hint {
  margin: 8px 0 0;
  font: 400 12px/18px var(--sans);
  color: var(--text-muted);
}
.hint.error { color: var(--invalid-text); }

/* ---- Buttons ------------------------------------------------------------- */

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 24px;
  border-radius: var(--radius-control);
  font: 600 14px/20px var(--sans);
  white-space: nowrap;
  cursor: pointer;
  touch-action: manipulation;
}
.button.primary {
  border: 0;
  background: var(--button);
  color: #fff;
}
.button.primary:hover { background: var(--button-hover); }
.button.secondary {
  border: 1px solid var(--border-input);
  background: var(--bg);
  color: var(--text-primary);
  font-weight: 500;
}
.button.secondary:hover { background: var(--tint-hover); }
.button.small {
  height: 32px;
  padding: 0 12px;
}
.button[aria-pressed="true"] {
  border-color: var(--button);
  background: var(--tint-hover);
  color: var(--button);
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

/* ---- Paste box ----------------------------------------------------------- */

.paste-box {
  overflow: hidden;
  border: 1px solid var(--border-input);
  border-radius: var(--radius-card);
  background: var(--bg);
  box-shadow: var(--shadow-card);
}
/* The box shows focus, so the textarea itself doesn't need an outline. */
.paste-box:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--tint-ring);
}

textarea {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: calc(8 * 24px + 32px); /* 8 lines; longer lists scroll inside */
  padding: 16px;
  border: 0;
  outline: none;
  resize: vertical;
  background: transparent;
  font: 400 16px/24px var(--mono);
  color: var(--text-primary);
}
textarea::placeholder { color: var(--text-muted); }

.paste-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  padding: 8px;
  border-top: 1px solid var(--divider);
}

/* ---- The card beside the paste box --------------------------------------- */

.counts {
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}
.count {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 4px;
  border-bottom: 1px solid var(--divider);
  color: var(--text-primary);
}
.count:last-child { border-bottom: 0; }
.count-number {
  min-width: 2.5em;
  font: 600 16px/24px var(--sans);
  font-variant-numeric: tabular-nums;
}

/* ---- Result pills -------------------------------------------------------- */

.pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: 1px solid;
  border-radius: 9999px;
  font: 500 12px/18px var(--sans);
  white-space: nowrap;
}
.pill-valid   { background: var(--valid-bg);   border-color: var(--valid-border);   color: var(--valid-text); }
.pill-warning { background: var(--warning-bg); border-color: var(--warning-border); color: var(--warning-text); }
.pill-invalid { background: var(--invalid-bg); border-color: var(--invalid-border); color: var(--invalid-text); }

.dot {
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: currentColor;
}
.dot-valid { color: var(--valid-text); }
.dot-warning { color: var(--warning-text); }
.dot-invalid { color: var(--invalid-text); }

/* ---- Results list -------------------------------------------------------- */

.results { margin-top: 32px; }

.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}
.filters-total { display: none; } /* phones only: the card with the counts is hidden there */
.filters-label { color: var(--text-muted); }

.list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--border);
}
.row {
  border-bottom: 1px solid var(--border);
  content-visibility: auto;          /* long lists: off-screen rows aren't drawn */
  contain-intrinsic-size: auto 72px;
}

.row-head {
  display: grid;
  grid-template-columns: 40px minmax(0, 1fr) auto 16px;
  grid-template-areas: "line main pill chevron";
  gap: 12px;
  align-items: start;
  box-sizing: border-box;
  width: 100%;
  padding: 12px 4px;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: left;
}
button.row-head { cursor: pointer; touch-action: manipulation; }
button.row-head:hover { background: var(--surface); }

.row-line {
  grid-area: line;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
  line-height: 24px;
}
.row-main {
  grid-area: main;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.row-number {
  font: 500 15px/24px var(--mono);
  color: var(--text-primary);
  overflow-wrap: anywhere;
}
.row-summary { color: var(--text-body); }
.row-notes {
  font: 400 12px/18px var(--sans);
  color: var(--text-muted);
  overflow-wrap: anywhere;
}
.row-head .pill { grid-area: pill; }

.chevron {
  grid-area: chevron;
  width: 8px;
  height: 8px;
  margin-top: 7px;
  border-right: 2px solid var(--text-muted);
  border-bottom: 2px solid var(--text-muted);
  transform: rotate(-45deg);          /* points right: closed */
}
.row-head[aria-expanded="true"] .chevron { transform: rotate(45deg); } /* points down: open */

.row-body {
  padding: 4px 32px 20px 56px;        /* lines up with the number */
}

/* ---- The split number ---------------------------------------------------- */

.split {
  display: flex;
  flex-wrap: wrap;
  gap: 16px 12px;
  margin: 4px 0 12px;
  padding: 0;
  list-style: none;
}
.part {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  max-width: 11em;
}
.box {
  padding: 8px 12px;
  border: 1px solid var(--border-input);
  border-radius: var(--radius-control);
  background: var(--bg);
  font: 500 18px/24px var(--mono);
  letter-spacing: 0.04em;
  color: var(--text-primary);
}
.part-name {
  margin-top: 2px;
  font: 600 11px/16px var(--sans);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
}
.part-meaning {
  font: 500 13px/18px var(--sans);
  color: var(--text-primary);
}

/* A part with a problem: red box, red label, and the exact wrong characters underlined. */
.part.bad .box {
  border-color: var(--invalid-text);
  box-shadow: inset 0 0 0 1px var(--invalid-text);
  background: var(--invalid-bg);
}
.part.bad .part-name,
.part.bad .part-meaning { color: var(--invalid-text); }
.box mark {
  background: none;
  color: var(--invalid-text);
  text-decoration: underline 2px;
  text-underline-offset: 5px;
}

.side .split { margin-top: 12px; }

/* ---- Problems, fixes, warnings ------------------------------------------- */

.message { margin: 0 0 8px; color: var(--text-primary); }

.problems,
.warnings {
  display: grid;
  gap: 8px;
  margin: 0 0 8px;
  padding: 0;
  list-style: none;
  color: var(--text-primary);
  max-width: 760px;
}
.problems li,
.warnings li {
  display: grid;
  grid-template-columns: 16px minmax(0, 1fr);
  gap: 8px;
  overflow-wrap: anywhere;
}
.icon { font-weight: 700; text-align: center; }
.problems .icon { color: var(--invalid-text); }
.warnings .icon { color: var(--warning-text); }

.suggestion {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin: 0 0 8px 24px;
  color: var(--text-primary);
}
.suggestion .mono { font-weight: 500; }

.valid-note {
  max-width: 760px;
  margin: 24px 0 0;
  font: 400 12.5px/18.75px var(--sans);
  color: var(--text-muted);
}

/* ---- Phones -------------------------------------------------------------- */

@media (max-width: 640px) {
  .page { padding: 24px 16px; }
  .title { letter-spacing: -0.8px; }
  .top { display: block; margin-top: 24px; }
  .side { display: none; }
  .footer { padding: 24px 16px; }

  .paste-actions .button { flex: 1; }
  .filters-total { display: inline; color: var(--text-primary); font-weight: 600; margin-right: 4px; }
  .filters-label { display: none; }

  .row-head {
    grid-template-columns: 28px minmax(0, 1fr) 16px;
    grid-template-areas:
      "line main chevron"
      ".    pill .";
    row-gap: 6px;
  }
  .row-head .pill { justify-self: start; }
  .row-body { padding: 4px 4px 20px; }

  .split {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .part { max-width: none; }
  .box { font-size: 16px; padding: 6px 10px; }
  .suggestion { margin-left: 0; }
}

```

Result:

```text
File created successfully at: d:\cin-checker\src\style.css (file state is current in your context — no need to Read it back)
```

</details>

**Claude:**

Last file: a tiny local server for previewing. Browsers won't run JavaScript modules from a `file://` address.

<details><summary>Write: d:\cin-checker\scripts\serve.js</summary>

file_path:

```text
d:\cin-checker\scripts\serve.js
```

content:

```text
// Local preview only: `npm start`, then open http://localhost:8000.
// Needed because browsers won't run the page's JavaScript modules from a file:// address.
// It answers only on this computer (localhost), not to others on the network.

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';

const ROOT = process.cwd();
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
};

createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = normalize(join(ROOT, path.endsWith('/') ? path + 'index.html' : path));
  if (!file.startsWith(ROOT + sep)) return response.writeHead(403).end();
  try {
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' }).end(body);
  } catch {
    response.writeHead(404).end('Not found');
  }
}).listen(8000, 'localhost', () => console.log('Preview at http://localhost:8000'));

```

Result:

```text
File created successfully at: d:\cin-checker\scripts\serve.js (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Read: d:\cin-checker\package.json</summary>

file_path:

```text
d:\cin-checker\package.json
```

Result:

```text
1	{
2	  "name": "cin-checker",
3	  "version": "0.1.0",
4	  "description": "Checks Indian CINs and LLPINs: format, decoded details and typo hints.",
5	  "type": "module",
6	  "private": true,
7	  "scripts": {
8	    "test": "node --test"
9	  }
10	}
11	
```

</details>

<details><summary>Edit: d:\cin-checker\package.json</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\package.json
```

old_string:

```text
    "test": "node --test"
```

new_string:

```text
    "test": "node --test",
    "start": "node scripts/serve.js"
```

Result:

```text
The file d:\cin-checker\package.json has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

**Claude:**

Everything's written. Now I'll start the preview server and look at the page in a real browser: headless Edge, which you already have, so nothing new gets installed.

<details><summary>Bash: Run tests and find a browser for screenshots</summary>

command:

```text
npm test 2>&1 | grep -E '^ℹ (tests|pass|fail)'
for p in "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" "/c/Program Files/Microsoft/Edge/Application/msedge.exe" "/c/Program Files/Google/Chrome/Application/chrome.exe"; do [ -f "$p" ] && echo "found: $p"; done
```

description:

```text
Run tests and find a browser for screenshots
```

Result:

```text
ℹ tests 56
ℹ pass 56
ℹ fail 0
found: /c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe
found: /c/Program Files/Google/Chrome/Application/chrome.exe
```

</details>

<details><summary>Bash: Start the local preview server</summary>

command:

```text
node scripts/serve.js
```

description:

```text
Start the local preview server
```

run_in_background:

```text
true
```

Result:

```text
Command running in background with ID: bbru9djls. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a\tasks\bbru9djls.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
```

</details>

**Claude:**

Server's up. Next, a short script drives a separate headless Edge profile (yours isn't touched) and takes screenshots at laptop and phone sizes:

<details><summary>Bash: Screenshot the page at laptop and phone sizes</summary>

command:

```text
mkdir -p "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots" && cat > "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots/shoot.mjs" <<'EOF'
// Drives headless Edge over the DevTools protocol: fills the page, clicks, screenshots.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
const [,, OUT, EDGE] = process.argv;
const PROFILE = OUT + '/profile';
mkdirSync(PROFILE, { recursive: true });
const browser = spawn(EDGE, ['--headless=new', '--remote-debugging-port=9333', `--user-data-dir=${PROFILE}`, '--no-first-run', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) { try { target = (await (await fetch('http://127.0.0.1:9333/json')).json()).find((t) => t.type === 'page'); } catch { await sleep(200); } }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const waiting = new Map(); const errors = [];
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value || a.description).join(' '));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errors.push(m.params.entry.text + ' ' + (m.params.entry.url || ''));
});
const send = (method, params = {}) => new Promise((r) => { const n = ++id; waiting.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const run = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');

const lines1000 = [];
const states = ['MH', 'DL', 'KA', 'TN', 'GJ', 'WB', 'TG', 'PN'];
for (let i = 0; i < 1000; i++) {
  const reg = String(100000 + i).slice(-6);
  const kind = i % 10;
  if (kind === 3) lines1000.push(`U72900CG2015PTC${reg}`);           // invalid state
  else if (kind === 6) lines1000.push(`L72900KA2015PTC${reg}`);      // warning
  else if (kind === 8) lines1000.push(`AAA-${String(i).padStart(4, '0')}`);
  else lines1000.push(`U62099${states[i % 8]}20${10 + (i % 16)}PTC${reg}`);
}

async function shot(name, { width, mobile = false, text = null, example = false, after = '', maxHeight = 4000 }) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: mobile ? 844 : 900, deviceScaleFactor: 1, mobile });
  await send('Page.navigate', { url: 'http://localhost:8000/' });
  await sleep(700);
  let ms = null;
  if (example) await run(`document.querySelector('#example').click()`);
  if (text !== null) ms = await run(`(() => { const t = performance.now(); document.querySelector('#numbers').value = ${JSON.stringify(text)}; document.querySelector('#form').requestSubmit(); return Math.round(performance.now() - t); })()`);
  if (after) await run(after);
  await run('window.scrollTo(0, 0)');
  await sleep(300);
  const h = Math.min(maxHeight, await run('document.documentElement.scrollHeight'));
  const img = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: h, scale: 1 } });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(img.result.data, 'base64'));
  const info = await run(`({rows: document.querySelectorAll('.row').length, open: document.querySelectorAll('.row-head[aria-expanded=true]').length, docHeight: document.documentElement.scrollHeight, hScroll: document.documentElement.scrollWidth > document.documentElement.clientWidth, font: document.fonts.check('16px Geist') && document.fonts.check('16px "Geist Mono"')})`);
  console.log(name, JSON.stringify({ checkMs: ms, ...info }));
}

await shot('laptop-empty', { width: 1280 });
await shot('laptop-example', { width: 1280, example: true });
await shot('laptop-one', { width: 1280, text: 'U72900CG2015PTC123456' });
await shot('laptop-1000', { width: 1280, text: lines1000.join('\n'), maxHeight: 2200 });
await shot('laptop-example-open-filter', { width: 1280, example: true, after: `document.querySelector('.row-head[aria-expanded=false]').click(); document.querySelector('[data-filter=valid]').click();` });
await shot('phone-empty', { width: 390, mobile: true });
await shot('phone-example', { width: 390, mobile: true, example: true });
await shot('phone-1000', { width: 390, mobile: true, text: lines1000.join('\n'), maxHeight: 2600 });
console.log('errors:', JSON.stringify(errors));
ws.close(); browser.kill();
EOF
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots"
cd "$S" && node shoot.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots" "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
```

description:

```text
Screenshot the page at laptop and phone sizes
```

timeout:

```text
180000
```

Result:

```text
laptop-empty {"checkMs":null,"rows":0,"open":0,"docHeight":900,"hScroll":false,"font":true}
laptop-example {"checkMs":null,"rows":8,"open":5,"docHeight":1971,"hScroll":false,"font":true}
laptop-one {"checkMs":10,"rows":1,"open":0,"docHeight":988,"hScroll":false,"font":true}
laptop-1000 {"checkMs":159,"rows":1000,"open":200,"docHeight":79653,"hScroll":false,"font":true}
laptop-example-open-filter {"checkMs":null,"rows":8,"open":6,"docHeight":1112,"hScroll":false,"font":true}
phone-empty {"checkMs":null,"rows":0,"open":0,"docHeight":844,"hScroll":false,"font":true}
phone-example {"checkMs":null,"rows":8,"open":5,"docHeight":2828,"hScroll":false,"font":true}
phone-1000 {"checkMs":140,"rows":1000,"open":200,"docHeight":76146,"hScroll":false,"font":true}
errors: ["Failed to load resource: the server responded with a status of 404 (Not Found) http://localhost:8000/favicon.ico"]
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Claude's thinking</summary>

```text
The page works with no script errors, no sideways scrolling, and the Geist fonts loaded, and 1000 numbers check in about 0.15 s. I'm fixing the missing favicon next, then looking at the screenshots.


```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-empty.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-empty.png
```

Result:

![Image from the chat](images/session1-05.png)

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-example.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-example.png
```

Result:

![Image from the chat](images/session1-06.png)

</details>

<details><summary>Claude's thinking</summary>

```text
The screenshot's blank rows 3–8 come from content-visibility skipping off-screen rows, not from the page, so I'm turning that off for screenshots only. There's also a real stray space in "U72900CT2015PTC123456 ?", which I'm fixing along with the wide label and a favicon.


```

</details>

<details><summary>Edit: d:\cin-checker\src\app.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\app.js
```

old_string:

```text
      <p class="suggestion">Did you mean <span class="mono" translate="no">${esc(suggestion)}</span>?
        <button type="button" class="button small secondary" data-copy="${esc(suggestion)}">Copy</button></p>`);
```

new_string:

```text
      <p class="suggestion"><span>Did you mean <span class="mono" translate="no">${esc(suggestion)}</span>?</span>
        <button type="button" class="button small secondary" data-copy="${esc(suggestion)}">Copy</button></p>`);
```

Result:

```text
The file d:\cin-checker\src\app.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\style.css</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\style.css
```

old_string:

```text
  gap: 4px;
  max-width: 11em;
}
```

new_string:

```text
  gap: 4px;
  max-width: 9em;
}
```

Result:

```text
The file d:\cin-checker\src\style.css has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\index.html</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\index.html
```

old_string:

```text
  <meta name="theme-color" content="#ffffff">
```

new_string:

```text
  <meta name="theme-color" content="#ffffff">
  <link rel="icon" href="data:,">
```

Result:

```text
The file d:\cin-checker\index.html has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Bash: Re-take screenshots with every row drawn</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots"
cd "$S" && sed -i "s#  await sleep(700);#  await sleep(700);\n  await run(\`document.head.insertAdjacentHTML('beforeend', '<style>.row{content-visibility:visible!important}</style>')\`);#" shoot.mjs && grep -n "content-visibility" shoot.mjs && node shoot.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots" "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" 2>&1 | grep -E "example|one|errors"
```

description:

```text
Re-take screenshots with every row drawn
```

timeout:

```text
180000
```

Result:

```text
40:  await run(`document.head.insertAdjacentHTML('beforeend', '<style>.row{content-visibility:visible!important}</style>')`);
laptop-example {"checkMs":null,"rows":8,"open":5,"docHeight":2025,"hScroll":false,"font":true}
laptop-one {"checkMs":19,"rows":1,"open":0,"docHeight":1006,"hScroll":false,"font":true}
laptop-example-open-filter {"checkMs":null,"rows":8,"open":6,"docHeight":1130,"hScroll":false,"font":true}
phone-empty {"checkMs":null,"rows":0,"open":0,"docHeight":844,"hScroll":false,"font":true}
phone-example {"checkMs":null,"rows":8,"open":5,"docHeight":2780,"hScroll":false,"font":true}
phone-1000 {"checkMs":422,"rows":1000,"open":200,"docHeight":184826,"hScroll":false,"font":true}
errors: []
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-example.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-example.png
```

Result:

![Image from the chat](images/session1-07.png)

</details>

**Claude:**

That's the layout from the sketch. One thing I can't judge at this size: in row 6 the wrong character is the **letter O** in "2O15", and it has to look visibly different from a zero. Zooming in:

<details><summary>Bash: Take a zoomed screenshot of the letter-O box</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots"
cat > "$S/zoom.mjs" <<'EOF'
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const [,, OUT, EDGE] = process.argv;
const browser = spawn(EDGE, ['--headless=new', '--remote-debugging-port=9334', `--user-data-dir=${OUT}/profile2`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 50 && !t; i++) { try { t = (await (await fetch('http://127.0.0.1:9334/json')).json()).find((x) => x.type === 'page'); } catch { await sleep(200); } }
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const w = new Map(); ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && w.has(m.id)) { w.get(m.id)(m); w.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const n = ++id; w.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const run = async (e) => (await send('Runtime.evaluate', { expression: e, returnByValue: true })).result?.result?.value;
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'http://localhost:8000/' }); await sleep(700);
await run(`document.querySelector('#numbers').value = 'u72900ka2o15ptc123456\\nU72900KA2015PTC123456'; document.querySelector('#form').requestSubmit();`);
await sleep(300);
const r = await run(`(() => { const b = document.querySelector('.row .split'); b.scrollIntoView(); const x = b.getBoundingClientRect(); return {x: x.left, y: x.top + scrollY, w: x.width, h: x.height}; })()`);
const img = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: r.x - 8, y: r.y - 8, width: r.w + 16, height: r.h + 16, scale: 2.5 } });
writeFileSync(`${OUT}/zoom-O.png`, Buffer.from(img.result.data, 'base64'));
ws.close(); browser.kill();
EOF
cd "$S" && node zoom.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots" "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" && echo done
```

description:

```text
Take a zoomed screenshot of the letter-O box
```

timeout:

```text
60000
```

Result:

```text
done
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-O.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-O.png
```

Result:

![Image from the chat](images/session1-08.png)

</details>

<details><summary>Automatic note added by Claude Code</summary>

```text
[Image: original 2820x300, displayed at 2576x274. Multiply coordinates by 1.09 to map to original image.]
```

</details>

<details><summary>Claude's thinking</summary>

```text
The O in the box looks almost like the zeros in Geist Mono, which matters for an O/0 checker, so I'm turning on the slashed-zero option to see if the font has one.


```

</details>

<details><summary>Bash: Turn on slashed zeros and re-zoom</summary>

command:

```text
python - <<'EOF'
import re
p='src/style.css'
s=open(p,encoding='utf-8').read()
s=s.replace(""".mono { font-family: var(--mono); }""", """.mono { font-family: var(--mono); }

/* Numbers are shown with a slashed zero, so a letter O (a common typo) looks different from 0. */
.mono, .box, .row-number, textarea { font-variant-numeric: slashed-zero; }""")
open(p,'w',encoding='utf-8').write(s)
EOF
grep -n "slashed-zero" src/style.css
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots"
cd "$S" && node zoom.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots" "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" && echo done
```

description:

```text
Turn on slashed zeros and re-zoom
```

timeout:

```text
60000
```

Result:

```text
97:.mono, .box, .row-number, textarea { font-variant-numeric: slashed-zero; }
done
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-O.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-O.png
```

Result:

![Image from the chat](images/session1-09.png)

</details>

<details><summary>Automatic note added by Claude Code</summary>

```text
[Image: original 2820x300, displayed at 2576x274. Multiply coordinates by 1.09 to map to original image.]
```

</details>

**Claude:**

No change, so this copy of Geist Mono may not have a slashed zero. I'll check the font file instead of guessing:

<details><summary>Bash: Check what tools exist to inspect the font</summary>

command:

```text
G="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/geist/package"
python -c "import fontTools; print('fontTools', fontTools.version)" 2>&1 | head -1
python -c "import brotli; print('brotli ok')" 2>&1 | head -1
ls "$G/dist/fonts/geist-mono/" | grep -i -E "ttf|otf" | head; ls "$G/font" 2>/dev/null | head
```

description:

```text
Check what tools exist to inspect the font
```

Result:

```text
fontTools 4.62.1
brotli ok
GeistMono-Black.ttf
GeistMono-BlackItalic.ttf
GeistMono-Bold.ttf
GeistMono-BoldItalic.ttf
GeistMono-ExtraBoldItalic.ttf
GeistMono-ExtraLightItalic.ttf
GeistMono-Italic.ttf
GeistMono-Italic[wght].ttf
GeistMono-Light.ttf
GeistMono-LightItalic.ttf
mono-non-variable.d.ts
mono.d.ts
pixel
pixel.d.ts
sans-non-variable.d.ts
sans.d.ts
serif
serif.d.ts
```

</details>

<details><summary>Bash: List the OpenType features in Geist Mono</summary>

command:

```text
PYTHONIOENCODING=utf-8 python - "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/geist/package/dist/fonts/geist-mono/GeistMono-Variable.woff2" <<'EOF'
import sys
from fontTools.ttLib import TTFont
f = TTFont(sys.argv[1])
gsub = f['GSUB'].table
tags = sorted({fr.FeatureTag for fr in gsub.FeatureList.FeatureRecord})
print('features:', tags)
names = f.getGlyphOrder()
print('zero-like glyphs:', [n for n in names if 'zero' in n.lower()][:20])
EOF
```

description:

```text
List the OpenType features in Geist Mono
```

Result:

```text
features: ['aalt', 'case', 'ccmp', 'dnom', 'frac', 'locl', 'numr', 'ordn', 'sinf', 'ss01', 'ss02', 'ss03', 'ss04', 'ss06', 'ss07', 'ss08', 'ss09', 'ss10', 'ss11', 'subs', 'sups']
zero-like glyphs: ['zero', 'zero.ss09', 'zero.dnom', 'zero.numr']
```

</details>

**Claude:**

There's no standard slashed-zero switch, but there's an alternate zero (`zero.ss09`) under stylistic set 9. Checking what else set 9 changes before using it:

<details><summary>Bash: See which glyphs stylistic set 9 replaces</summary>

command:

```text
PYTHONIOENCODING=utf-8 python - "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/geist/package/dist/fonts/geist-mono/GeistMono-Variable.woff2" <<'EOF'
import sys
from fontTools.ttLib import TTFont
f = TTFont(sys.argv[1]); g = f['GSUB'].table
for fr in g.FeatureList.FeatureRecord:
    if fr.FeatureTag != 'ss09': continue
    for li in fr.Feature.LookupListIndex:
        for st in g.LookupList.Lookup[li].SubTable:
            m = getattr(st, 'mapping', None) or getattr(getattr(st, 'ExtSubTable', None), 'mapping', None)
            print('ss09 lookup', li, '->', m)
EOF
```

description:

```text
See which glyphs stylistic set 9 replaces
```

Result:

```text
ss09 lookup 34 -> {'zero': 'zero.ss09'}
```

</details>

**Claude:**

Set 9 changes only the zero, which is exactly what we want. Switching to it:

<details><summary>Bash: Use stylistic set 9 for zeros and re-zoom</summary>

command:

```text
python - <<'EOF'
p='src/style.css'
s=open(p,encoding='utf-8').read()
old="""/* Numbers are shown with a slashed zero, so a letter O (a common typo) looks different from 0. */
.mono, .box, .row-number, textarea { font-variant-numeric: slashed-zero; }"""
new="""/* Geist Mono's alternate zero (stylistic set 9, which changes nothing else),
   so a letter O, a common typo, looks different from 0. */
.mono, .box, .row-number, textarea { font-feature-settings: "ss09"; }"""
assert old in s
open(p,'w',encoding='utf-8').write(s.replace(old,new))
EOF
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots"
cd "$S" && node zoom.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots" "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" && echo done
```

description:

```text
Use stylistic set 9 for zeros and re-zoom
```

timeout:

```text
60000
```

Result:

```text
done
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-O.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-O.png
```

Result:

![Image from the chat](images/session1-10.png)

</details>

<details><summary>Automatic note added by Claude Code</summary>

```text
[Image: original 2820x300, displayed at 2576x274. Multiply coordinates by 1.09 to map to original image.]
```

</details>

**Claude:**

The zoom looks the same again. Before going further I'll check two things: is the browser actually applying the setting, and is the alternate zero really drawn differently?

<details><summary>Bash: Compare the zero glyphs and confirm the served CSS</summary>

command:

```text
PYTHONIOENCODING=utf-8 python - "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/geist/package/dist/fonts/geist-mono/GeistMono-Variable.woff2" <<'EOF'
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
f = TTFont(sys.argv[1]); gs = f.getGlyphSet()
for n in ['zero', 'zero.ss09', 'O']:
    p = RecordingPen(); gs[n].draw(p)
    print(n, 'contours:', sum(1 for op, _ in p.value if op == 'closePath'), '| width:', f['hmtx'][n][0])
EOF
curl -s http://localhost:8000/src/style.css | grep -n "ss09"
```

description:

```text
Compare the zero glyphs and confirm the served CSS
```

Result:

```text
zero contours: 3 | width: 600
zero.ss09 contours: 2 | width: 600
O contours: 2 | width: 600
98:.mono, .box, .row-number, textarea { font-feature-settings: "ss09"; }
```

</details>

<details><summary>Claude's thinking</summary>

```text
The normal zero in Geist Mono already has an extra mark, so stylistic set 9 made things worse; I'm reverting that line and zooming in on the default zero next.


```

</details>

<details><summary>Bash: Remove the stylistic set and zoom closer on the year box</summary>

command:

```text
python - <<'EOF'
p='src/style.css'
s=open(p,encoding='utf-8').read()
old="""

/* Geist Mono's alternate zero (stylistic set 9, which changes nothing else),
   so a letter O, a common typo, looks different from 0. */
.mono, .box, .row-number, textarea { font-feature-settings: "ss09"; }"""
assert old in s
open(p,'w',encoding='utf-8').write(s.replace(old,''))
EOF
grep -c "ss09\|slashed" src/style.css
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots"
cd "$S" && sed -e 's/scale: 2.5/scale: 6/' -e "s#const b = document.querySelector('.row .split')#const b = document.querySelectorAll('.row .part')[3]#" zoom.mjs > zoom6.mjs && node zoom6.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots" "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" && echo done
```

description:

```text
Remove the stylistic set and zoom closer on the year box
```

timeout:

```text
60000
```

Result:

```text
0
done
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-O.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-O.png
```

Result:

![Image from the chat](images/session1-11.png)

</details>

**Claude:**

That's the letter O. To compare, I need a real zero at the same zoom: the "72900" box in the same row.

<details><summary>Bash: Zoom on the industry-code box to see a real zero</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots"
cd "$S" && cp zoom-O.png zoom-letterO.png && sed -e "s#querySelectorAll('.row .part')\[3\]#querySelectorAll('.row .part')[1]#" -e 's#zoom-O.png#zoom-zero.png#' zoom6.mjs > zoom6b.mjs && node zoom6b.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots" "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" && echo done
```

description:

```text
Zoom on the industry-code box to see a real zero
```

timeout:

```text
60000
```

Result:

```text
done
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-zero.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\zoom-zero.png
```

Result:

![Image from the chat](images/session1-12.png)

</details>

<details><summary>Claude's thinking</summary>

```text
The default zero already has a slash that tells it apart from the letter O, so the font needs no setting; I'm reverting and re-taking the full set with the final CSS to check the phone views.


```

</details>

<details><summary>Bash: Re-take all screenshots with final styles</summary>

command:

```text
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots"
cd "$S" && node shoot.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/678599424181/scratchpad/shots" "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" 2>&1
```

description:

```text
Re-take all screenshots with final styles
```

timeout:

```text
180000
```

Result:

```text
laptop-empty {"checkMs":null,"rows":0,"open":0,"docHeight":900,"hScroll":false,"font":true}
laptop-example {"checkMs":null,"rows":8,"open":5,"docHeight":2025,"hScroll":false,"font":true}
laptop-one {"checkMs":9,"rows":1,"open":0,"docHeight":1006,"hScroll":false,"font":true}
laptop-1000 {"checkMs":203,"rows":1000,"open":200,"docHeight":112353,"hScroll":false,"font":true}
laptop-example-open-filter {"checkMs":null,"rows":8,"open":6,"docHeight":1130,"hScroll":false,"font":true}
phone-empty {"checkMs":null,"rows":0,"open":0,"docHeight":844,"hScroll":false,"font":true}
phone-example {"checkMs":null,"rows":8,"open":5,"docHeight":2780,"hScroll":false,"font":true}
phone-1000 {"checkMs":191,"rows":1000,"open":200,"docHeight":184826,"hScroll":false,"font":true}
errors: []
Shell cwd was reset to d:\cin-checker
```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\phone-example.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\phone-example.png
```

Result:

![Image from the chat](images/session1-13.png)

</details>

<details><summary>Automatic note added by Claude Code</summary>

```text
[Image: original 390x2780, displayed at 361x2576. Multiply coordinates by 1.08 to map to original image.]
```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-one.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-one.png
```

Result:

![Image from the chat](images/session1-14.png)

</details>

<details><summary>Claude's thinking</summary>

```text
The phone view matches the sketch, but the laptop shows a counts card for a single number, which the sketch didn't call for. I'm hiding that card for single numbers and then checking the filter and the 1000-number view.


```

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-example-open-filter.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\laptop-example-open-filter.png
```

Result:

![Image from the chat](images/session1-15.png)

</details>

<details><summary>Read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\phone-1000.png</summary>

file_path:

```text
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\678599424181\scratchpad\shots\phone-1000.png
```

Result:

![Image from the chat](images/session1-16.png)

</details>

<details><summary>Automatic note added by Claude Code</summary>

```text
[Image: original 390x2600, displayed at 386x2576. Multiply coordinates by 1.01 to map to original image.]
```

</details>

**Claude:**

Both work: the filter shows only the valid rows, and 1000 numbers render on a phone with the problems already open. Now the single-number fix:

<details><summary>Edit: d:\cin-checker\src\app.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\app.js
```

old_string:

```text
    resultsSection.hidden = true;
    side.innerHTML = renderSample();
```

new_string:

```text
    resultsSection.hidden = true;
    side.innerHTML = renderSample();
    side.hidden = false;
```

Result:

```text
The file d:\cin-checker\src\app.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\app.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\app.js
```

old_string:

```text
  side.innerHTML = renderCounts(counts);
  filters.innerHTML
```

new_string:

```text
  side.innerHTML = renderCounts(counts);
  side.hidden = results.length === 1; // one number needs no counts
  filters.innerHTML
```

Result:

```text
The file d:\cin-checker\src\app.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

**Claude:**

The page is built, so now the Vercel checklist, as planned:

<details><summary>Skill: web-design-guidelines</summary>

skill:

```text
web-design-guidelines
```

args:

```text
index.html src/app.js src/style.css
```

Result:

```text
Launching skill: web-design-guidelines
```

</details>

<details><summary>Automatic note added by Claude Code</summary>

```text
Base directory for this skill: d:\cin-checker\.claude\skills\web-design-guidelines

# Web Interface Guidelines

Review files for compliance with Web Interface Guidelines.

## How It Works

1. Read the bundled guidelines at [references/command.md](references/command.md)
2. Read the specified files (or prompt user for files/pattern)
3. Check against all rules in the guidelines
4. Output findings in the terse `file:line` format

## Guidelines Source

The rules are bundled with this skill in the [references/command.md](references/command.md) file. Read that file before each review. Do not fetch rules from the network.

The snapshot is pinned to a specific upstream commit:

Source: https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md

SHA-256: `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`

The file contains all the rules and output format instructions.
Where it says `index.html src/app.js src/style.css`, use the files or pattern the user asked to review.

## Updating the Guidelines

To update the snapshot to a newer upstream version:

1. Get the latest commit SHA: `gh api repos/vercel-labs/web-interface-guidelines/commits/main --jq .sha`
2. Download it: `curl -fsSL https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/<SHA>/command.md -o references/command.md`
3. Review the changes, then update the Source URL and SHA-256 above (`shasum -a 256 references/command.md`)
4. Regenerate `skills/web-design-guidelines.zip` so it matches the updated folder

## Usage

When a user provides a file or pattern argument:
1. Read [references/command.md](references/command.md)
2. Read the specified files
3. Apply all rules from the guidelines
4. Output findings using the format specified in the guidelines

If no files specified, ask the user which files to review.

```

</details>

**Claude:**

Reviewing against the bundled rules. I checked that the rules file still matches Vercel's published checksum, and its full text is already in this conversation. Getting line numbers for each finding:

<details><summary>Bash: Locate lines for each checklist finding</summary>

command:

```text
sha256sum .claude/skills/web-design-guidelines/references/command.md | cut -c1-16
grep -n -E "id=\"example\"|type=\"submit\"|rel=\"preload\"|doesn't|MCA's" index.html
grep -n -E "textarea.value = EXAMPLE|button.textContent = |What you'll see|plural\(results.length|\\\$\{total\} checked|count\}</button>|counts\[result\]\}" src/app.js
grep -n -E "^\.message" src/style.css
grep -n -E "\.\.\.|\"[^\"]*\" with|can't|doesn't|isn't" src/checker.js | head -8
```

description:

```text
Locate lines for each checklist finding
```

Result:

```text
d246b026f4f29b58
10:  <link rel="preload" href="fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
27:            <button type="button" id="example" class="button secondary">Try an example</button>
28:            <button type="submit" class="button primary">Check</button>
41:      <p class="valid-note">Valid format means the number is built correctly. It doesn't confirm that the company exists or that this is still its CIN. Details such as listed/unlisted, state and company type are read from the number itself and may be out of date, because a CIN changes when a company lists, converts or moves state. Check MCA's master data to be sure.</p>
68:  textarea.value = EXAMPLE;
108:  status.textContent = `${plural(results.length, 'number')} checked: ${counts.valid} valid format, ` +
139:    button.textContent = 'Copied';
141:    button.textContent = 'Couldn\u2019t copy';
143:  setTimeout(() => { button.textContent = 'Copy'; }, 2000);
154:    <p class="eyebrow">What you'll see</p>
163:      <span class="count-number">${counts[result]}</span>${RESULT_NAMES[result]}</li>`;
165:    <p class="eyebrow">${total} checked</p>
174:      aria-pressed="${filter === 'all'}">${label} ${count}</button>`;
176:    <span class="filters-total">${total} checked</span>
405:.message { margin: 0 0 8px; color: var(--text-primary); }
15://   message      one-line explanation when the line isn't a CIN or LLPIN at all
200:        result.cleaned.push(`replaced "${separator}" with "-"`);
280:  if (dashes.length) cleaned.push(`replaced "${dashes[0]}" with "-"`);
304:  const words = [...text.matchAll(WORD)].map((match) => match[0].toUpperCase());
437:    warnings.push(`Listed (L) but a private company (${type}). Private companies can't list their shares, so check this number for a typo, or whether it's out of date.`);
577:  return [...part].map((char, i) => (allowed.test(char) ? -1 : i)).filter((i) => i >= 0);
581:  const chars = [...part];
```

</details>

**Claude:**

Applying the findings that are worth fixing:

<details><summary>Edit: d:\cin-checker\index.html</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\index.html
```

old_string:

```text
            <button type="submit" class="button primary">Check</button>
```

new_string:

```text
            <button type="submit" class="button primary">Check numbers</button>
```

Result:

```text
The file d:\cin-checker\index.html has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\index.html</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\index.html
```

old_string:

```text
  <link rel="preload" href="fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
```

new_string:

```text
  <link rel="preload" href="fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="fonts/GeistMono-Variable.woff2" as="font" type="font/woff2" crossorigin>
```

Result:

```text
The file d:\cin-checker\index.html has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\app.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\app.js
```

old_string:

```text
document.querySelector('#example').addEventListener('click', () => {
  textarea.value = EXAMPLE;
  check();
});
```

new_string:

```text
document.querySelector('#example').addEventListener('click', () => {
  const ownList = textarea.value.trim() !== '' && textarea.value !== EXAMPLE;
  if (ownList && !confirm('Replace your list with the example?')) return;
  textarea.value = EXAMPLE;
  check();
});
```

Result:

```text
The file d:\cin-checker\src\app.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\app.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\app.js
```

old_string:

```text
  status.textContent = `${plural(results.length, 'number')} checked: ${counts.valid} valid format, ` +
    `${counts.warning} with a warning, ${counts.invalid} invalid.`;
```

new_string:

```text
  status.textContent = `${number(results.length)} checked: ${number(counts.valid)} valid format, ` +
    `${number(counts.warning)} with a warning, ${number(counts.invalid)} invalid.`;
```

Result:

```text
The file d:\cin-checker\src\app.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\app.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\app.js
```

old_string:

```text
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied';
```

new_string:

```text
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied';
    status.textContent = `Copied ${button.dataset.copy}`; // for screen readers
```

Result:

```text
The file d:\cin-checker\src\app.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\app.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\app.js
```

old_string:

```text
      <span class="count-number">${counts[result]}</span>${RESULT_NAMES[result]}</li>`;
  return `
    <p class="eyebrow">${total} checked</p>
```

new_string:

```text
      <span class="count-number">${number(counts[result])}</span>${RESULT_NAMES[result]}</li>`;
  return `
    <p class="eyebrow">${number(total)} checked</p>
```

Result:

```text
The file d:\cin-checker\src\app.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\app.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\app.js
```

old_string:

```text
      aria-pressed="${filter === 'all'}">${label} ${count}</button>`;
  return `
    <span class="filters-total">${total} checked</span>
```

new_string:

```text
      aria-pressed="${filter === 'all'}">${label} ${number(count)}</button>`;
  return `
    <span class="filters-total">${number(total)} checked</span>
```

Result:

```text
The file d:\cin-checker\src\app.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\app.js</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\app.js
```

old_string:

```text
function plural(n, word) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}
```

new_string:

```text
// Indian digit grouping: 1,000 and 1,00,000.
function number(n) {
  return n.toLocaleString('en-IN');
}
```

Result:

```text
The file d:\cin-checker\src\app.js has been updated successfully. (file state is current in your context — no need to Read it back)
```

</details>

<details><summary>Edit: d:\cin-checker\src\style.css</summary>

replace_all:

```text
false
```

file_path:

```text
d:\cin-checker\src\style.css
```

old_string:

```text
.message { margin: 0 0 8px; color: var(--text-primary); }
```

new_string:

```text
.message { margin: 0 0 8px; color: var(--text-primary); overflow-wrap: anywhere; }
```

Result:

```text
The file d:\cin-checker\src\style.css has been updated successfully. (note: the file had been modified on disk since you last read it — the edit applied cleanly, but the file contains other changes not in your context. Read it before edits that depend on surrounding content.)

You may not have seen this part of the file. Its first lines and the lines around your edit:
1	/* Styles for the checker page. Every value comes from docs/style.md. */
2	
3	@font-face {
...
402	
403	/* ---- Problems, fixes, warnings ------------------------------------------- */
404	
[your edit]
406	
407	.problems,
408	.warnings {
```

</details>

<details><summary>Claude's thinking</summary>

```text
I'm checking that nothing else still uses `plural`, then doing a final browser pass on the new confirm prompt, a malicious-looking input that should display as plain text, and the single-number case.


```

</details>
