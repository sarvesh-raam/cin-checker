# Claude Code, session 2

Copied from the Claude Code window and split into prompts and replies by a script. Lightly edited: private details and a few lines were left out. Claude Code itself shortens some long command outputs with "…".
```text
/clear
```

---

## My prompt 1

```text
read the docs and src files first. the page is done but not committed, so
commit it, .claude folder too.

before that, remove the "Co-Authored-By: Claude" line from the old commits and
don't add it to new ones. nothing is pushed yet. keep the rest of the messages
the same, and check the commits use my own git name and email.

then fix 3 things:

1. the comment in checker.js about step 2 and rule 4 in test-cases.md don't
   match what the code does with dashes and capitals. correct both.
2. "CIN: L17110MH1973PLC019786 Companies Act-2013" says two numbers, it should
   be valid. a real llpin next to a cin should still say two numbers. add
   tests.
3. if i edit the list after checking, the old results still show like they're
   for the new list. keep them but add a small line saying the list changed,
   check again.

don't touch the layout. run the tests, check 3 in the browser on phone size
too, and show me what changed. don't deploy yet, i'll try it first.
```

---

**Claude:**

I'll start by reading the docs and source files.

```text

Bash Show commit history, git identity, and file list
IN
git log --format='%H%n%an <%ae>%n%cn <%ce>%n%B---' && echo "=== config ===" && git config user.name && git config user.email && echo "=== files ===" && git ls-files && echo "=== untracked ===" && git status --porcelain -uall && echo "=== remotes ===" && git remote -v && git branch -a

OUT
83d57796ab676503ec0645e80dbd7702f3ab59ce
sarvesh-raam <sarveshraam5@gmail.com>
sarvesh-raam <sarveshraam5@gmail.com>
Add style note for the checker page

docs/style.md records FileSure's colours, fonts, spacing, buttons,
inputs and tables, read from their CSS on 24 Dec 2026. Buttons use the
darker #864d94 so white text passes 4.5:1; FileSure's #a860b9 is kept
for small accents. No FileSure logo; a footer line says it's a
take-home project, not an official FileSure page.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
---
435d796406d3670a3282ab2819e0399b1fb241b3
sarvesh-raam <sarveshraam5@gmail.com>
sarvesh-raam <sarveshraam5@gmail.com>
Only clean dashes that are part of the number

"CIN – L17110…" used to report the dash as cleaned and show the
ignored text as "CIN -". Dashes are now handled only inside the
number (between CIN parts, or as the LLPIN hyphen), so ignored text
stays exactly as pasted.

Adds test cases 54 ("CIN –" label) and 55 ("Companies Act 2013" after
the CIN is not a second number) to the docs and the test suite.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
---
bb00e1fd3c90ce2dec8aca6a28bd9d31cdf4c69c
sarvesh-raam <sarveshraam5@gmail.com>
sarvesh-raam <sarveshraam5@gmail.com>
Add CIN/LLPIN checker logic with tests

Plain-JS checker in src/checker.js that follows the 17 rules in
docs/test-cases.md: cleaning and ignored text, per-position problems,
typo suggestions, warnings, and GSTIN/PAN/FCRN detection. The year
limit uses today's date in India time, never a fixed year.

tests/checker.test.js has one node:test test per documented case
(53 cases plus a data-table check). No dependencies: run npm test.

```

Also adds the research notes and test cases in docs/.

```text

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
---
=== config ===
sarvesh-raam
sarveshraam5@gmail.com
=== files ===
.gitignore
docs/cin-format.md
docs/style.md
docs/test-cases.md
package.json
src/checker.js
tests/checker.test.js
=== untracked ===
 M package.json
?? .claude/skills/web-design-guidelines/SKILL.md
?? .claude/skills/web-design-guidelines/references/LICENSE
?? .claude/skills/web-design-guidelines/references/command.md
?? fonts/Geist-Variable.woff2
?? fonts/GeistMono-Variable.woff2
?? fonts/OFL.txt
?? index.html
?? scripts/serve.js
?? src/app.js
?? src/style.css
=== remotes ===
* main
Bash Check where git identity is set and inspect pending changes
IN
git config --show-origin --get-all user.name; git config --show-origin --get-all user.email; echo "=== diff package.json ==="; git diff package.json; echo "=== .gitignore ==="; cat .gitignore; echo "=== stash/reflog ==="; git stash list; git reflog | head -20; ls -la; ls -la .claude

OUT
file:C:/Users/sarvesh raam/.gitconfig	sarvesh-raam
file:C:/Users/sarvesh raam/.gitconfig	sarveshraam5@gmail.com
=== diff package.json ===
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
diff --git a/package.json b/package.json
index 27cc50f..3195026 100644
--- a/package.json
+++ b/package.json
@@ -5,6 +5,7 @@
   "type": "module",
   "private": true,
   "scripts": {
-    "test": "node --test"
+    "test": "node --test",
+    "start": "node scripts/serve.js"
   }
 }
=== .gitignore ===
node_modules/
=== stash/reflog ===
83d5779 HEAD@{0}: commit: Add style note for the checker page
435d796 HEAD@{1}: commit: Only clean dashes that are part of the number
bb00e1f HEAD@{2}: commit (initial): Add CIN/LLPIN checker logic with tests
total 42
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 02:14 .
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 13:29 ..
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 01:41 .claude
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 15:22 .git
-rw-r--r-- 1 sarvesh raam 197609   14 Dec 24 01:11 .gitignore
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 01:54 docs
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 02:04 fonts
-rw-r--r-- 1 sarvesh raam 197609 2558 Dec 24 02:14 index.html
-rw-r--r-- 1 sarvesh raam 197609  264 Dec 24 02:06 package.json
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 02:06 scripts
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 02:14 src
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 01:19 tests
total 4
drwxr-xr-x 1 sarvesh raam 197609 0 Dec 24 01:41 .
drwxr-xr-x 1 sarvesh raam 197609 0 Dec 24 02:14 ..
drwxr-xr-x 1 sarvesh raam 197609 0 Dec 24 01:41 skills
Read test-cases.md, checker.js
```

Now the remaining docs, the page files, and the tests.

```text

Read app.js
Read index.html
Read style.css
Read checker.test.js
Read style.md
Read cin-format.md
Bash Read the server script, package.json, the .claude skill, and the raw commit header
IN
cat scripts/serve.js && echo "=== package.json ===" && cat package.json && echo "=== .claude ===" && find .claude -type f -exec wc -c {} + && head -40 .claude/skills/web-design-guidelines/SKILL.md && echo ... && cat .claude/skills/web-design-guidelines/references/command.md | head -60 && echo "=== node ===" && node --version && echo "=== raw commit ===" && git cat-file -p HEAD | head -8

OUT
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
=== package.json ===
{
  "name": "cin-checker",
  "version": "0.1.0",
  "description": "Checks Indian CINs and LLPINs: format, decoded details and typo hints.",
  "type": "module",
  "private": true,
  "scripts": {
    "test": "node --test",
    "start": "node scripts/serve.js"
  }
}
=== .claude ===
 8055 .claude/skills/web-design-guidelines/references/command.md
 1068 .claude/skills/web-design-guidelines/references/LICENSE
 2077 .claude/skills/web-design-guidelines/SKILL.md
11200 total
---
name: web-design-guidelines
description: Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".
metadata:
  author: vercel
  version: "1.1.0"
  argument-hint: <file-or-pattern>
---

# Web Interface Guidelines

```

Review files for compliance with Web Interface Guidelines.

```text

## How It Works

1. Read the bundled guidelines at [references/command.md](references/command.md)
2. Read the specified files (or prompt user for files/pattern)
3. Check against all rules in the guidelines
4. Output findings in the terse `file:line` format

## Guidelines Source

```

The rules are bundled with this skill in the \[references/command.md\](references/command.md) file. Read that file before each review. Do not fetch rules from the network.

The snapshot is pinned to a specific upstream commit:

```text

Source: https://github.com/vercel-labs/web-interface-guidelines/blob/434b7f91364665f2f733b310ec54809bf8f37937/command.md

SHA-256: `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`

```

The file contains all the rules and output format instructions.

Where it says \`$ARGUMENTS\`, use the files or pattern the user asked to review.

```text

## Updating the Guidelines

```

To update the snapshot to a newer upstream version:

```text

1. Get the latest commit SHA: `gh api repos/vercel-labs/web-interface-guidelines/commits/main --jq .sha`
2. Download it: `curl -fsSL https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/<SHA>/command.md -o references/command.md`
3. Review the changes, then update the Source URL and SHA-256 above (`shasum -a 256 references/command.md`)
...
---
description: Review UI code for Vercel Web Interface Guidelines compliance
argument-hint: <file-or-pattern>
---

# Web Interface Guidelines

Review these files for compliance: $ARGUMENTS

```

Read files, check against rules below. Output concise but comprehensive—sacrifice grammar for brevity. High signal-to-noise.

```text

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
=== node ===
v24.14.1
=== raw commit ===
tree e40f1b46ffea0c52c404042dcc707644ce04e3e3
parent 435d796406d3670a3282ab2819e0399b1fb241b3
author sarvesh-raam <sarveshraam5@gmail.com> 1798057447 +0530
committer sarvesh-raam <sarveshraam5@gmail.com> 1798057447 +0530

Add style note for the checker page

docs/style.md records FileSure's colours, fonts, spacing, buttons,
```

All three commits are authored and committed under your global git identity and are unsigned, and some of the LLPIN formats in the research could match ACT-2013, which affects how I handle fix 2. I'm checking my memory notes and then running the tests for a baseline.

```text
Bash Read memory notes and run the test suite for a baseline
IN
cd "/c/Users/sarvesh raam/.claude/projects/d--cin-checker/memory" && for f in *.md; do echo "=== $f ==="; cat "$f"; done; cd /d/cin-checker && echo "=== tests ===" && npm test 2>&1 | tail -12

OUT
=== MEMORY.md ===
- [CIN checker project](cin-checker-project.md) — FileSure take-home; static site, design matters; rules in docs/, awaiting user sign-off
- [Research: tag confidence](research-tag-confidence.md) — tag claims confirmed/conflict/unverified, show both sides, link sources
- [Tool recommendation bias](tool-recommendation-bias.md) — rank by fit to user's criteria, flag that Claude isn't neutral on Anthropic tools, consider "none"
=== cin-checker-project.md ===
---
name: cin-checker-project
description: "CIN/LLPIN checker is a take-home for FileSure; static site, design matters as much as code; rules decided in docs/"
metadata:
  node_type: memory
  type: project
  originSessionId: ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a
  modified: 2026-12-23T20:45:29.130Z
---

d:\cin-checker is a take-home project for FileSure (filesure.in): paste CINs/LLPINs one per line, get validity and decoded details. Users are CAs, lawyers and business owners. FileSure will test with tricky numbers.

```

Later it becomes a simple static site on a free host; design matters as much as the code, and it must work well on phone and laptop.

Page design constraints (user, 2026-12-24): a plain tool page where users paste a list and read results fast, not a flashy landing page; plain HTML, CSS and JS; it must match filesure.in's existing style, not a new one. The user wants any design skill/plugin checked for who made it before installing, and installs it themselves. Decided 2026-12-24: no design skill. Vercel's web-design-guidelines checklist was copied by hand (no installer) into .claude/skills/web-design-guidelines (MIT LICENSE included), to run after the page is built. docs/style.md holds the style note with FileSure's real CSS tokens (Geist font, brand \#a860b9). The style note was committed as 83d5779: buttons \#864d94, \#a860b9 only for small accents, no FileSure logo, and a footer line saying it's a take-home project. On 2026-12-24 the page was built as "Layout 1": one list, with problem rows open. The files are index.html, src/app.js, src/style.css, scripts/serve.js (npm start), and self-hosted Geist in fonts/. The page isn't committed yet. The result pills say "Invalid", following the rules, until the user decides on "Needs fixing". The filesure.in company pages sit behind a Cloudflare bot check (403), so screenshots are the source there.

All validation rules were decided on 2026-12-24 and live in docs/test-cases.md (section "Rules", 17 numbered rules + 55 test cases); research in docs/cin-format.md. Checker logic (src/checker.js, plain JS, no UI) and tests (node:test, npm test) committed 2026-12-24 as the repo's first commit. Next step: the UI.

User wants code kept simple because they must explain and change it live; failing tests are reported, never "fixed" by editing expected answers.

```text

User is alert to hard-coded dates: year checks must use today's date (IST) at run time, and tests use {Y}/{Y+1} placeholders.

**Why:** It's an assessment, so correctness on edge cases and honest wording ("valid" = format only) are what's being judged.

**How to apply:** Wait for the user's go-ahead before building; keep every behaviour traceable to a numbered rule in docs/test-cases.md. See [[research-tag-confidence]].
=== research-tag-confidence.md ===
---
name: research-tag-confidence
description: "For research tasks, tag every claim confirmed/conflict/unverified, show both sides of conflicts, link sources"
metadata:
  node_type: memory
  type: feedback
  originSessionId: ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a
  modified: 2026-12-23T19:23:33.158Z
---

```

When researching, tag each claim as confirmed / conflict / unverified, show both sides when sources disagree (never silently pick one), and link a source for every claim. Real-world examples (e.g. actual CINs) count as strong evidence.

```text

**Why:** The user explicitly praised this ("good research, especially marking what you couldn't confirm") on the CIN-format research for [[cin-checker-project]].

**How to apply:** Any fact-finding or rules research for this user, not just CIN work. Also: decisions stay with the user; give a recommendation per open question and stop for review when they ask.
=== tool-recommendation-bias.md ===
---
name: tool-recommendation-bias
description: "When recommending tools, rank by fit to the user's stated criteria, and say upfront that Claude isn't neutral about Anthropic-made options"
metadata:
  node_type: memory
  type: feedback
  originSessionId: ac169a47-b8bf-4a33-bb6d-a4ed7e0d6c4a
  modified: 2026-12-23T20:03:50.800Z
---

```

When comparing tools or plugins, rank by how well each fits the user's own criteria, not by who made it. If an Anthropic-made option is in the list, say upfront that Claude isn't a neutral judge of it. Always consider "use none of them" as an option too.

```text

**Why:** On 2026-12-24 the user asked whether I picked Anthropic's frontend-design skill only because Anthropic made it. It had scored worst on their two fit criteria (a tool page, matching filesure.in), and I'd let safety and maker outweigh fit.

**How to apply:** Score each option against every stated criterion, name the decisive criterion, and flag where the maker affected the score. See [[cin-checker-project]].
=== tests ===
✔ #52 two numbers on one line: put each on its own line (0.2056ms)
✔ #53 blank lines are skipped and not counted (0.2518ms)
✔ #54 "CIN –" with an en dash: ignored exactly as pasted, nothing cleaned (7.4769ms)
✔ #55 "Companies Act 2013" after the CIN is not a second number (0.1312ms)
ℹ tests 56
ℹ suites 0
ℹ pass 56
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 216.8086
```

Baseline is green at 56 tests; next I'm rebuilding the three commits with git commit-tree to strip only the trailer line, keeping trees, authors and dates and leaving your uncommitted files alone.

```text
Bash Check signing config and the exact bytes at the end of each message
IN
echo "gpgsign: [$(git config commit.gpgsign)]" && for c in $(git rev-list --reverse HEAD); do echo "--- $c raw message tail:"; git cat-file commit $c | tail -3 | od -c | tail -4; done

OUT
gpgsign: []
--- bb00e1fd3c90ce2dec8aca6a28bd9d31cdf4c69c raw message tail:
0000100   e   d   -   B   y   :       C   l   a   u   d   e       O   p
0000120   u   s       5   .   5       <   n   o   r   e   p   l   y   @
0000140   a   n   t   h   r   o   p   i   c   .   c   o   m   >  \n
0000157
--- 435d796406d3670a3282ab2819e0399b1fb241b3 raw message tail:
0000120       C   l   a   u   d   e       O   p   u   s       5   .   5
0000140       <   n   o   r   e   p   l   y   @   a   n   t   h   r   o
0000160   p   i   c   .   c   o   m   >  \n
0000171
--- 83d57796ab676503ec0645e80dbd7702f3ab59ce raw message tail:
0000100   y   :       C   l   a   u   d   e       O   p   u   s       5
0000120   .   5       <   n   o   r   e   p   l   y   @   a   n   t   h
0000140   r   o   p   i   c   .   c   o   m   >  \n
0000153
Write strip-trailer.sh
25 lines
Bash Rebuild the 3 commits without the trailer line
IN
bash "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/strip-trailer.sh"

OUT
bb00e1fd3c90ce2dec8aca6a28bd9d31cdf4c69c -> 56012ea53249b548f56e99e98074b5d0dad61a24
435d796406d3670a3282ab2819e0399b1fb241b3 -> 96279aae1d07e48e5e623689862f259448d9e134
83d57796ab676503ec0645e80dbd7702f3ab59ce -> 411c817d8884bfaa94e41e9e5c06f095ca6ee436
main: 83d57796ab676503ec0645e80dbd7702f3ab59ce -> 411c817d8884bfaa94e41e9e5c06f095ca6ee436
```

Now I'll verify that only the trailer changed: same trees and identities, and messages identical apart from the removed lines.

```text

Bash Compare old and new commits line by line
IN
for pair in bb00e1f:56012ea 435d796:96279aa 83d5779:411c817; do o=${pair%%:*}; n=${pair##*:}; echo "=== $o vs $n"; diff <(git cat-file commit $o | grep -v '^parent') <(git cat-file commit $n | grep -v '^parent') && echo "(identical)"; done; echo "=== any Claude trailer left?"; git log --format=%B | grep -i 'co-authored' || echo none; echo "=== identities"; git log --format='%h %an <%ae> | %cn <%ce> | %ad' --date=iso; git status --short

OUT
=== bb00e1f vs 56012ea
16,17d15
< 
< Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
=== 435d796 vs 96279aa
14,15d13
< 
< Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
=== 83d5779 vs 411c817
12,13d11
< 
< Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
=== any Claude trailer left?
none
=== identities
411c817 sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com> | 2026-12-24 01:54:07 +0530
96279aa sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com> | 2026-12-24 01:19:27 +0530
56012ea sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com> | 2026-12-24 01:11:42 +0530
 M package.json
?? .claude/
?? fonts/
?? index.html
?? scripts/
?? src/app.js
?? src/style.css
```

The commits now match the rewrite, with only the blank line and trailer line removed and trees, identities and dates unchanged. I'll save your no-trailer preference for later sessions and commit the page next.

```text
Write no-coauthor-trailer.md
12 lines
Edit MEMORY.md
Added 1 line
Bash Check the font files and licence headers before committing
IN
ls -la fonts && head -5 fonts/OFL.txt && head -3 .claude/skills/web-design-guidelines/references/LICENSE && git check-ignore -v .claude/* || echo "(nothing ignored)"

OUT
total 156
drwxr-xr-x 1 sarvesh raam 197609     0 Dec 24 02:04 .
drwxr-xr-x 1 sarvesh raam 197609     0 Dec 24 02:14 ..
-rw-r--r-- 1 sarvesh raam 197609 69764 Dec 24 02:04 Geist-Variable.woff2
-rw-r--r-- 1 sarvesh raam 197609 71196 Dec 24 02:04 GeistMono-Variable.woff2
-rw-r--r-- 1 sarvesh raam 197609  4368 Dec 24 02:04 OFL.txt
Copyright (c) 2023 Vercel, in collaboration with basement.studio

```

This Font Software is licensed under the SIL Open Font License, Version 1.1.

This license is copied below, and is also available with a FAQ at:

```text
http://scripts.sil.org/OFL
MIT License

Copyright (c) 2025 Vercel Labs
(nothing ignored)
Bash Commit the page, then the .claude skill folder
IN
git add index.html src/app.js src/style.css scripts/serve.js fonts package.json && git commit -q -F - <<'EOF'
Add the checker page

index.html, src/app.js and src/style.css: paste CINs or LLPINs, one
per line, and see each result with the number split into its parts.
Rows that need attention start open. All checking stays in
src/checker.js; app.js only displays. Styles follow docs/style.md.

Geist and Geist Mono are self-hosted in fonts/ (SIL Open Font License,
fonts/OFL.txt). npm start runs scripts/serve.js, a localhost-only
preview, because browsers won't run modules from a file:// address.
EOF
git add .claude && git commit -q -F - <<'EOF'
Add the web-design-guidelines review skill

Vercel's Web Interface Guidelines checklist, copied by hand into
.claude/skills/web-design-guidelines with its MIT licence. Pinned to
upstream commit 434b7f9, for reviewing the page against the checklist.
EOF
git log --format='%h %an <%ae> | %s' && git status --short && git show --stat --format= HEAD~1 HEAD

OUT
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'fonts/OFL.txt', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'scripts/serve.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of '.claude/skills/web-design-guidelines/SKILL.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of '.claude/skills/web-design-guidelines/references/LICENSE', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of '.claude/skills/web-design-guidelines/references/command.md', LF will be replaced by CRLF the next time Git touches it
7ea7a26 sarvesh-raam <sarveshraam5@gmail.com> | Add the web-design-guidelines review skill
fd601b6 sarvesh-raam <sarveshraam5@gmail.com> | Add the checker page
411c817 sarvesh-raam <sarveshraam5@gmail.com> | Add style note for the checker page
96279aa sarvesh-raam <sarveshraam5@gmail.com> | Only clean dashes that are part of the number
56012ea sarvesh-raam <sarveshraam5@gmail.com> | Add CIN/LLPIN checker logic with tests
 fonts/Geist-Variable.woff2     | Bin 0 -> 69764 bytes
 fonts/GeistMono-Variable.woff2 | Bin 0 -> 71196 bytes
 fonts/OFL.txt                  |  92 ++++++++
 index.html                     |  50 +++++
 package.json                   |   3 +-
 scripts/serve.js               |  27 +++
 src/app.js                     | 305 ++++++++++++++++++++++++++
 src/style.css                  | 475 +++++++++++++++++++++++++++++++++++++++++
 8 files changed, 951 insertions(+), 1 deletion(-)
 .claude/skills/web-design-guidelines/SKILL.md      |  51 ++++++
 .../web-design-guidelines/references/LICENSE       |  21 +++
 .../web-design-guidelines/references/command.md    | 191 +++++++++++++++++++++
 3 files changed, 263 insertions(+)
```

Both committed, with no trailer. Working tree is clean.

Now fix 1. Before rewording anything, I'll confirm what the code actually does with dashes and capitals in each step.

```text

Bash Probe the checker's handling of dashes and capitals
IN
node --input-type=module -e "
import { checkLine } from './src/checker.js';
const show = (s) => { const r = checkLine(s); console.log(JSON.stringify(s).padEnd(52), '->', r.result, r.value, '| cleaned', JSON.stringify(r.cleaned), '| ignored', JSON.stringify(r.ignored), r.message ? '| ' + r.message : ''); };
show('L17110\u2013MH\u20131973\u2013PLC\u2013019786');   // step 2 with en dashes
show('l17110mh1973plc019786');                 // step 2 lowercase
show('cin: l17110mh1973plc019786 Reliance');   // step 3: only the number is capitalised
show('CIN: L17110-MH-1973-PLC-019786');        // step 3: CIN with hyphens inside a longer line
show('LLPIN: aaa\u20131234');                  // step 3: LLPIN dash + lowercase
show('CIN: L17110MH1973PLC019786 Companies Act-2013');
show('CIN: L17110MH1973PLC019786 Companies Act\u20132013');
"

OUT
"L17110–MH–1973–PLC–019786"                          -> valid L17110MH1973PLC019786 | cleaned ["removed 4 dashes"] | ignored [] 
"l17110mh1973plc019786"                              -> valid L17110MH1973PLC019786 | cleaned ["changed to capital letters"] | ignored [] 
"cin: l17110mh1973plc019786 Reliance"                -> valid L17110MH1973PLC019786 | cleaned ["changed to capital letters"] | ignored ["cin:","Reliance"] 
"CIN: L17110-MH-1973-PLC-019786"                     -> invalid null | cleaned [] | ignored [] | This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
"LLPIN: aaa–1234"                                    -> valid AAA-1234 | cleaned ["changed to capital letters","replaced \"–\" with \"-\""] | ignored ["LLPIN:"] 
"CIN: L17110MH1973PLC019786 Companies Act-2013"      -> invalid null | cleaned [] | ignored [] | This line has two numbers (L17110MH1973PLC019786 and Act-2013). Put each one on its own line.
"CIN: L17110MH1973PLC019786 Companies Act–2013"      -> invalid null | cleaned [] | ignored [] | This line has two numbers (L17110MH1973PLC019786 and Act–2013). Put each one on its own line.
```

Both mismatches are confirmed, along with the Act-2013 bug: step 1 never capitalises the text, and step 2 strips dashes that the docs leave out. I'm making the checker.js fixes now, starting with the comment and the mixed-case LLPIN case.

```text
Edit checker.js
Added 1 line
Edit checker.js
Added 3 lines
Edit test-cases.md
Modified
Edit test-cases.md
Modified
Edit test-cases.md
Added 4 lines
Now the tests for cases 56–59:

Edit checker.test.js
Added 29 lines
Bash Run the test suite
IN
npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))|#5[5-9]' 

OUT
✔ #55 "Companies Act 2013" after the CIN is not a second number (0.2201ms)
✔ #56 "Companies Act-2013": "Act" mixes capitals and small letters, so it is a word, not an LLPIN (0.1185ms)
✔ #57 a real LLPIN next to a CIN is still two numbers (0.0905ms)
✔ #58 an LLPIN in all small letters next to a CIN is still two numbers (0.0841ms)
✔ #59 known limit: "ACT-2013" in capitals could be a real LLPIN, so it is two numbers (0.0862ms)
ℹ tests 60
ℹ pass 60
ℹ fail 0
```

All 60 pass. To make sure \#56 actually catches the bug, here's the same input run through the committed (unfixed) checker:

```text

Bash Compare old and new checker on the fix 2 inputs
IN
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && git show HEAD:src/checker.js > "$S/checker-old.mjs" && cp src/checker.js "$S/checker-new.mjs" && cd "$S" && node --input-type=module -e "
for (const f of ['./checker-old.mjs', './checker-new.mjs']) {
  const { checkLine } = await import(f);
  for (const s of ['CIN: L17110MH1973PLC019786 Companies Act-2013', 'CIN: L17110MH1973PLC019786 LLPIN: ACP-2287']) {
    const r = checkLine(s); console.log(f.padEnd(18), s.padEnd(48), '->', r.result, r.message || JSON.stringify(r.ignored));
  }
}"

OUT
./checker-old.mjs  CIN: L17110MH1973PLC019786 Companies Act-2013    -> invalid This line has two numbers (L17110MH1973PLC019786 and Act-2013). Put each one on its own line.
./checker-old.mjs  CIN: L17110MH1973PLC019786 LLPIN: ACP-2287       -> invalid This line has two numbers (L17110MH1973PLC019786 and ACP-2287). Put each one on its own line.
./checker-new.mjs  CIN: L17110MH1973PLC019786 Companies Act-2013    -> valid ["CIN:","Companies Act-2013"]
./checker-new.mjs  CIN: L17110MH1973PLC019786 LLPIN: ACP-2287       -> invalid This line has two numbers (L17110MH1973PLC019786 and ACP-2287). Put each one on its own line.
Shell cwd was reset to d:\cin-checker
```

Fix 2 works, and a real LLPIN next to a CIN still counts as two numbers. Now fix 3: the "list changed" line.

```text

Edit index.html
Added 1 line
Edit app.js
Added 2 lines
Edit app.js
Added 5 lines
Edit app.js
Added 2 lines
Edit style.css
Added 7 lines
```

Next, the browser check. I'll use the run skill to drive the page.

```text

run skill
```

The only project skill is web-design-guidelines, which doesn't cover running the app. I'll use the browser-driven pattern.

```text

Read playwright.md
Bash Look for a browser and drivers, and check if port 8000 is free
IN
which chromium-cli playwright 2>/dev/null; ls "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" "/c/Program Files/Google/Chrome/Application/chrome.exe" 2>/dev/null; npm ls -g --depth=0 2>/dev/null | head; curl -s -o /dev/null -w "port 8000: %{http_code}\n" http://localhost:8000/ || true

OUT
/c/Users/sarvesh raam/AppData/Local/Programs/Python/Python312/Scripts/playwright
/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe
/c/Program Files/Google/Chrome/Application/chrome.exe
C:\Users\sarvesh raam\AppData\Roaming\npm
+-- firebase-tools@15.34.1
`-- neon@8.13.1

port 8000: 000
```

No chromium-cli here, so I'll drive the installed Chrome with Playwright; next I'm checking the Python setup and starting the preview server.

```text
Bash Check Python Playwright and Pillow versions
IN
python -c "import playwright, importlib.metadata as m; print('playwright', m.version('playwright'))"; python -c "import PIL; print('PIL', PIL.__version__)" 2>&1 | tail -1

OUT
playwright 1.64.1
PIL 11.3.0
Bash Start the local preview server on port 8000
IN
node scripts/serve.js

OUT
Command running in background with ID: blyk4v7b2. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\blyk4v7b2.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
```

The server is running, and I'm now checking the line's behaviour at desktop and phone sizes. I'll then compare screenshots of the committed and edited pages to confirm the layout hasn't shifted.

```text
Write check_stale.py
120 lines
Bash Run the browser check at desktop and phone size
IN
curl -s -o /dev/null -w "server: %{http_code}\n" http://localhost:8000/ && cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I check_stale.py

OUT
Exit code 1
server: 200
Error occurred in event listener
Traceback (most recent call last):
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_page.py", line 312, in _on_route
    handled = await route_handler.handle(route)
              ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_helper.py", line 456, in handle
    raise e
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_helper.py", line 443, in handle
    return await self._handle_internal(route)
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_helper.py", line 479, in _handle_internal
    await handler_finished_future
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_helper.py", line 470, in _handler
    self.handler(route, route.request)  # type: ignore
    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_impl_to_api_mapping.py", line 140, in wrapper_func
    return handler(
           ^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\check_stale.py", line 56, in <lambda>
    page.route(url, lambda route, body=body, ctype=ctype: route.fulfill(body=body, content_type=ctype))
                                                          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\sync_api\_generated.py", line 22711, in fulfill
    self._sync(
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_sync_base.py", line 111, in _sync
    return task.result()
           ^^^^^^^^^^^^^
…
```

My bug in the script: Playwright passed the request into my body default argument. Fixing the handler:

```text

Edit check_stale.py
Removed 1 line
Edit check_stale.py
Added 6 lines
Bash Rerun the browser check
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I check_stale.py 2>&1 | tail -40

OUT
== desktop ==
PASS  layout unchanged while the line is hidden (pixel-identical to the committed page)
PASS  no line while typing before the first check
PASS  no line right after checking
PASS  line shows after editing the list
PASS  line has the right text
PASS  old results are kept (4 rows)
PASS  line sits above the results
PASS  line hides when the edit is undone
PASS  line shows again after another edit
PASS  line hides after checking again
PASS  results now cover the new list (5 rows)
PASS  line hides after 'Try an example' (which checks)
PASS  no line when there are no results on screen
PASS  no console errors

== phone ==
PASS  layout unchanged while the line is hidden (pixel-identical to the committed page)
PASS  no line while typing before the first check
PASS  no line right after checking
PASS  line shows after editing the list
PASS  line has the right text
PASS  old results are kept (4 rows)
PASS  line sits above the results
PASS  line hides when the edit is undone
PASS  line shows again after another edit
PASS  line hides after checking again
PASS  results now cover the new list (5 rows)
PASS  line hides after 'Try an example' (which checks)
PASS  no line when there are no results on screen
PASS  no console errors

ALL PASSED
Shell cwd was reset to d:\cin-checker
```

Every check passes at both sizes. Now let me look at the screenshots myself.

```text

Read desktop-edited-view.png
Read phone-edited-results.png
```

Both look right. The line is in the warning colour, just above the filters, and fits on one line on the phone. One more: what the phone shows while you're still editing.

```text

Read phone-edited-view.png
```

The phone layout looks fine in headless Chrome, though a real phone keyboard may cover the line while typing. I'm stopping the server I started next.

```text
TaskStop
IN
{
  "task_id": "blyk4v7b2"
}
OUT
{"message":"Successfully stopped task: blyk4v7b2 (node scripts/serve.js)","task_id":"blyk4v7b2","task_type":"local_bash","command":"node scripts/serve.js"}
Bash Run the tests again and show the uncommitted diff
IN
npm test 2>&1 | grep -E '^ℹ (tests|pass|fail)'; git status --short; echo; git diff --stat; echo; git diff -- src/checker.js src/app.js src/style.css index.html

OUT
ℹ tests 60
ℹ pass 60
ℹ fail 0
 M docs/test-cases.md
 M index.html
 M src/app.js
 M src/checker.js
 M src/style.css
 M tests/checker.test.js

warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
 docs/test-cases.md    | 12 ++++++++----
 index.html            |  1 +
 src/app.js            | 11 ++++++++++-
 src/checker.js        |  8 ++++++--
 src/style.css         |  7 +++++++
 tests/checker.test.js | 29 +++++++++++++++++++++++++++++
 6 files changed, 61 insertions(+), 7 deletions(-)

warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
diff --git a/index.html b/index.html
index fba5e0b..a01182c 100644
--- a/index.html
+++ b/index.html
@@ -37,6 +37,7 @@
     </div>
 
     <section id="results" class="results" aria-label="Results" hidden>
+      <p id="stale" class="stale" hidden>The list has changed. Check again to update these results.</p>
       <div id="filters" class="filters"></div>
       <ol id="list" class="list"></ol>
       <p class="valid-note">Valid format means the number is built correctly. It doesn't confirm that the company exists or that this is still its CIN. Details such as listed/unlisted, state and company type are read from the number itself and may be out of date, because a CIN changes when a company lists, converts or moves state. Check MCA's master data to be sure.</p>
diff --git a/src/app.js b/src/app.js
index c570cfa..e8610d0 100644
--- a/src/app.js
+++ b/src/app.js
@@ -53,9 +53,11 @@ const resultsSection = document.querySelector('#results');
 const filters = document.querySelector('#filters');
 const list = document.querySelector('#list');
 const status = document.querySelector('#status');
+const stale = document.querySelector('#stale');
 
 const HINT_TEXT = hint.textContent;
 let results = []; // the latest results, so a row's details can be drawn when it's opened
+let checkedText = ''; // the list as it was when it was last checked
 
 side.innerHTML = renderSample();
 
@@ -64,6 +66,11 @@ form.addEventListener('submit', (event) => {
   check();
 });
 
+// Editing the list after a check keeps the old results, with a line saying they're out of date.
+textarea.addEventListener('input', () => {
+  stale.hidden = resultsSection.hidden || textarea.value === checkedText;
+});
+
 document.querySelector('#example').addEventListener('click', () => {
   const ownList = textarea.value.trim() !== '' && textarea.value !== EXAMPLE;
   if (ownList && !confirm('Replace your list with the example?')) return;
@@ -85,7 +92,9 @@ filters.addEventListener('click', (event) => {
 
 // Checks the pasted list and shows the results.
 function check() {
-  results = checkList(textarea.value);
+  checkedText = textarea.value;
+  stale.hidden = true;
+  results = checkList(checkedText);
 
   if (results.length === 0) {
     hint.textContent = 'Paste at least one CIN or LLPIN first.';
diff --git a/src/checker.js b/src/checker.js
index 5fa6262..abb3f1b 100644
--- a/src/checker.js
+++ b/src/checker.js
@@ -181,7 +181,8 @@ export function checkLine(line, options = {}) {
     return result;
   }
 
-  // Step 2: the whole line, ignoring spaces, hyphens and dots, is one number.
+  // Step 2: the whole line, ignoring spaces, dots, hyphens and dashes, is one number.
+  // Only here, or in step 3, is the number changed to capitals.
   const whole = readWholeLine(text, result.cleaned);
   if (whole) return checkNumber(result, whole.kind, whole.value, today);
 
@@ -292,9 +293,12 @@ function findNumbersInText(text) {
     }
   }
   // An LLPIN: 3 letters, an optional hyphen (or dash), 4 digits, not touching other letters or digits.
+  // Letters that mix capitals and small letters, like "Act-2013", are a word, not an LLPIN.
   const llpin = /(?<![\p{L}\p{Nd}])\p{L}{3}[-\u2010-\u2015\u2212]?\p{Nd}{4}(?![\p{L}\p{Nd}])/gu;
   for (const match of text.matchAll(llpin)) {
-    found.push({ kind: 'LLPIN', raw: match[0], index: match.index });
+    const letters = match[0].slice(0, 3);
+    const mixedCase = letters !== letters.toUpperCase() && letters !== letters.toLowerCase();
+    if (!mixedCase) found.push({ kind: 'LLPIN', raw: match[0], index: match.index });
   }
   return found.sort((a, b) => a.index - b.index);
 }
diff --git a/src/style.css b/src/style.css
index 2db3b00..4b65f31 100644
--- a/src/style.css
+++ b/src/style.css
@@ -264,6 +264,13 @@ textarea::placeholder { color: var(--text-muted); }
 
 .results { margin-top: 32px; }
 
+/* Shown when the list is edited after a check. */
+.stale {
+  margin: 0 0 12px;
+  font: 500 12px/18px var(--sans);
+  color: var(--warning-text);
+}
+
 .filters {
   display: flex;
   flex-wrap: wrap;
```

I'll update the project memory so the next session knows where things stand.

```text

Edit cin-checker-project.md
Modified
Edit cin-checker-project.md
Modified
```

I did everything you asked. All 60 tests pass, fix 3 works in Chrome at laptop and phone size, and nothing is deployed.

```text

History and commits

```

Old commits: I removed the Co-Authored-By: Claude line from the 3 old commits. Comparing old and new, the only change in each is that line and the blank line above it. Files, author, committer and dates are the same. New hashes: 56012ea, 96279aa, 411c817.

New commits: the page is fd601b6 Add the checker page and .claude is 7ea7a26 Add the web-design-guidelines review skill. Neither has the line, and I've noted not to add it in future.

Identity: all 5 commits are sarvesh-raam \<sarveshraam5@gmail.com\>, from your global git config. Your Claude account uses [email removed]. If the commits should use that one, tell me before you push.

```text
The 3 fixes (not committed, so you can try them first)

Rule 4 and the comment now match the code.
```

Step 1 no longer says it changes everything to capitals. Only the number is capitalised, so ignored text stays as pasted.

Step 2 now lists dashes (– —) along with spaces, dots and hyphens.

Step 3 now says that inside a longer line, a CIN must be one unbroken run. An LLPIN can have a hyphen, a dash or nothing.

Companies Act-2013 is now valid, and the words show as ignored text. The new rule: inside a longer line, three letters that mix capitals and small letters (like "Act") are a word, not an LLPIN. A real LLPIN next to a CIN still gives "two numbers", in capitals or in small letters. Cases 56–59 in the doc and tests cover this.

One limit for you to decide on: COMPANIES ACT-2013 in all capitals still gives "two numbers". Your research shows real 2025–26 LLPINs running from ACP to ACX, so ACT-2013 in capitals could be a real LLPIN. It's case 59, marked as a known limit.

Editing the list after a check shows "The list has changed. Check again to update these results." above the old results, in the warning colour. It goes away when you check again, use "Try an example", or undo the edit.

```text
The code changes:


 src/checker.js
-  // Step 2: the whole line, ignoring spaces, hyphens and dots, is one number.
+  // Step 2: the whole line, ignoring spaces, dots, hyphens and dashes, is one number.
+  // Only here, or in step 3, is the number changed to capitals.
 ...
+  // Letters that mix capitals and small letters, like "Act-2013", are a word, not an LLPIN.
   for (const match of text.matchAll(llpin)) {
-    found.push({ kind: 'LLPIN', raw: match[0], index: match.index });
+    const letters = match[0].slice(0, 3);
+    const mixedCase = letters !== letters.toUpperCase() && letters !== letters.toLowerCase();
+    if (!mixedCase) found.push({ kind: 'LLPIN', raw: match[0], index: match.index });

 src/app.js
+let checkedText = ''; // the list as it was when it was last checked
+textarea.addEventListener('input', () => {
+  stale.hidden = resultsSection.hidden || textarea.value === checkedText;
+});
 function check() {
-  results = checkList(textarea.value);
+  checkedText = textarea.value;
+  stale.hidden = true;
+  results = checkList(checkedText);

 index.html: one hidden <p id="stale" class="stale"> at the top of the results section
 src/style.css: .stale is 12px, warning colour, 12px gap below
```

Browser check: I used Playwright to drive your installed Chrome at 1280×900 and at phone size (390×844). All 14 checks passed at both sizes, with no console errors. While the line is hidden, the page matches the committed version pixel for pixel, so the layout hasn't changed. Screenshots:

```text

C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\shots\desktop-edited-view.png
C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\shots\phone-edited-results.png
```

The test browser can't show a phone keyboard. On a real phone, the keyboard may cover the line while you type.

I found one more problem and didn't change it: a CIN with hyphens after a label, like CIN: L17110-MH-1973-PLC-019786, isn't recognised. It gets "doesn't look like a CIN". Rule 4.3 now describes this. Tell me if you want it fixed.

To try it: run npm start, then open http://localhost:8000.

Once you've tried them, should I commit the three fixes as three separate commits?

---

## My prompt 2

```text
tried it, looks good. commit the 3 fixes separately. leave COMPANIES ACT-2013
in capitals as a known limit.

found a few more:

1. these say "doesn't look like a CIN" but should be valid, they work without
   the label:
   CIN: L17110-MH-1973-PLC-019786
   CIN: L17110 MH 1973 PLC 019786
2. "LLPIN: Aaa-1234" stopped working after the Act fix. mixed letters should
   only be ignored when there's another number on the line.
3. the tab has no icon, so my browser shows one from an old project. add a
   simple one in our purple, not filesure's logo.

add tests for 1 and 2, and make sure two real numbers on one line still says
two numbers. keep the code simple, i have to explain it. if it gets
complicated, tell me before doing it. show me what changed and commit.
```

---

**Claude:**

Good. I'll commit your 3 tested fixes first, one commit each. Fixes 1 and 2 both touched checker.js and test-cases.md, so for the first commit I'll stage a version with only fix 1's lines. Your working files stay as they are.

```text

Write fix1-versions.mjs
42 lines
Bash Stage fix-1-only versions and show the staged diff
IN
F="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/fix1" && node "$F/../fix1-versions.mjs" && for p in src/checker.js docs/test-cases.md; do sha=$(git hash-object -w --path "$p" "$F/$(basename $p)"); git update-index --cacheinfo 100644,$sha,$p; done && git diff --cached

OUT
written
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
diff --git a/docs/test-cases.md b/docs/test-cases.md
index b04cb4b..6bccc6a 100644
--- a/docs/test-cases.md
+++ b/docs/test-cases.md
@@ -28,9 +28,9 @@ This file has two parts: the agreed rules for the checker, and 55 test inputs wi
 ### Reading a line
 
 4. **How a line is read:**
-   1. Normalise it: convert full-width characters to normal ones, remove invisible characters, change to capitals, trim the ends.
-   2. If the whole line, ignoring spaces, hyphens and dots, is one CIN (21 letters/digits) or one LLPIN (3 letters + 4 digits), check that.
-   3. Otherwise, look for a CIN or LLPIN that stands on its own in the line, not touching other letters or digits. If there is exactly one, check it and tell the user which text was ignored. **A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.**
+   1. Normalise it: convert full-width characters to normal ones, remove invisible characters, trim the ends. Capitals and dashes are left alone here, so ignored text is shown exactly as pasted (rule 5).
+   2. If the whole line, ignoring spaces, dots, hyphens and dashes (– —), is one CIN (21 letters/digits) or one LLPIN (3 letters + 4 digits), change it to capitals and check it.
+   3. Otherwise, look for a CIN or LLPIN that stands on its own in the line, not touching other letters or digits. Here a CIN must be one unbroken run of 21 letters/digits, while an LLPIN may have a hyphen, a dash or nothing between its letters and digits. If there is exactly one number, change just that number to capitals, check it and tell the user which text was ignored. **A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.**
    4. If there are two or more CINs/LLPINs on the line, it's invalid ("two numbers on one line"). Other numbers on the line, such as a GSTIN on a letterhead, are just ignored text.
    5. If there are none, check whether the line is a GSTIN, PAN or FCRN (rule 17). Otherwise, report on the part that looks closest to a CIN or LLPIN (rule 7).
 
@@ -190,4 +190,4 @@ The user is always told what was cleaned or ignored.
 | # | Input | Result | What the user sees | Notes |
 |---|---|---|---|---|
 | 54 | `CIN – L17110MH1973PLC019786` (en dash after the label) | Valid format | Ignored: "CIN –". Nothing cleaned. Then the same as case 1. | Common on letterheads. The dash is in the ignored text, so it's shown exactly as pasted and not reported as cleaned. |
-| 55 | `CIN: L17110MH1973PLC019786 Companies Act 2013` | Valid format | Ignored: "CIN:" and "Companies Act 2013". | "Act 2013" has a space in it, so it isn't read as the LLPIN ACT-2013, and there's no "two numbers" error. |
+| 55 | `CIN: L17110MH1973PLC019786 Companies Act 2013` | Valid format | Ignored: "CIN:" and "Companies Act 2013". | "Act 2013" has a space in it, so it isn't read as the LLPIN ACT-2013, and there's no "two numbers" error. ||
diff --git a/src/checker.js b/src/checker.js
index 5fa6262..8d52aed 100644
--- a/src/checker.js
+++ b/src/checker.js
@@ -181,7 +181,8 @@ export function checkLine(line, options = {}) {
     return result;
   }
 
-  // Step 2: the whole line, ignoring spaces, hyphens and dots, is one number.
+  // Step 2: the whole line, ignoring spaces, dots, hyphens and dashes, is one number.
+  // Only here, or in step 3, is the number changed to capitals.
   const whole = readWholeLine(text, result.cleaned);
   if (whole) return checkNumber(result, whole.kind, whole.value, today);
My slice was off by one and left a stray | on row 55. Fixing that and re-staging:

Edit fix1-versions.mjs
Modified
Bash Re-stage fix 1 and run tests on exactly what's staged
IN
F="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/fix1" && node "$F/../fix1-versions.mjs" && for p in src/checker.js docs/test-cases.md; do sha=$(git hash-object -w --path "$p" "$F/$(basename $p)"); git update-index --cacheinfo 100644,$sha,$p; done 2>/dev/null; git diff --cached --stat; git diff --cached -- docs/test-cases.md | tail -5; echo "=== fix-1 snapshot passes tests? ==="; T=$(mktemp -d) && git checkout-index --prefix="$T/" -a && (cd "$T" && node --test 2>&1 | grep -E '^ℹ (pass|fail)'); rm -rf "$T"

OUT
written
 docs/test-cases.md | 6 +++---
 src/checker.js     | 3 ++-
 2 files changed, 5 insertions(+), 4 deletions(-)
+   2. If the whole line, ignoring spaces, dots, hyphens and dashes (– —), is one CIN (21 letters/digits) or one LLPIN (3 letters + 4 digits), change it to capitals and check it.
+   3. Otherwise, look for a CIN or LLPIN that stands on its own in the line, not touching other letters or digits. Here a CIN must be one unbroken run of 21 letters/digits, while an LLPIN may have a hyphen, a dash or nothing between its letters and digits. If there is exactly one number, change just that number to capitals, check it and tell the user which text was ignored. **A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.**
    4. If there are two or more CINs/LLPINs on the line, it's invalid ("two numbers on one line"). Other numbers on the line, such as a GSTIN on a letterhead, are just ignored text.
    5. If there are none, check whether the line is a GSTIN, PAN or FCRN (rule 17). Otherwise, report on the part that looks closest to a CIN or LLPIN (rule 7).
 
=== fix-1 snapshot passes tests? ===
ℹ pass 56
ℹ fail 0
```

Fix 1 is staged cleanly, and the tests pass on exactly what's staged. Committing the three fixes, and testing each commit's snapshot as I go:

```text

Bash Commit fixes 1, 2 and 3 separately, testing each snapshot
IN
snaptest() { T=$(mktemp -d) && git checkout-index --prefix="$T/" -a && (cd "$T" && node --test 2>&1 | grep -E '^ℹ (pass|fail)' | tr '\n' ' '); rm -rf "$T"; echo; }
git commit -q -F - <<'EOF'
Make rule 4 and the step 2 comment match the code

Rule 4 said the whole line is changed to capitals in step 1, and that
step 2 ignores only spaces, hyphens and dots. The code changes only the
number to capitals, so ignored text stays as pasted, and step 2 also
ignores dashes (– —). Rule 4.3 now also says that inside a longer line
a CIN must be one unbroken run, while an LLPIN may use a hyphen, a dash
or nothing. No change to what the checker does.
EOF
git add src/checker.js docs/test-cases.md tests/checker.test.js && echo -n "fix 2 snapshot: " && snaptest && git commit -q -F - <<'EOF'
Don't read "Act-2013" as a second number

"CIN: L17110MH1973PLC019786 Companies Act-2013" said "two numbers",
because Act-2013 has the shape of an LLPIN. Inside a longer line, three
letters that mix capitals and small letters are now a word, not an
LLPIN. A real LLPIN next to a CIN, in capitals or in small letters, is
still two numbers.

Adds cases 56-59. Case 59 is a known limit: "COMPANIES ACT-2013" in
capitals is still two numbers, because real LLPINs from 2025-26 run
from ACP to ACX, so ACT-2013 could be one.
EOF
git add index.html src/app.js src/style.css && echo -n "fix 3 snapshot: " && snaptest && git commit -q -F - <<'EOF'
Say when the results are for an older version of the list

Editing the list after a check left the old results looking as if they
were for the new list. They now stay on screen with a small line above
them: "The list has changed. Check again to update these results." It
goes away on the next check, or when the edit is undone. While it's
hidden the page is unchanged, pixel for pixel, on laptop and phone.
EOF
git status --short; git log --format='%h %an <%ae> | %s' -4; git log -3 --format=%B | grep -ci 'co-authored' || true

OUT
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
fix 2 snapshot: ℹ pass 60 ℹ fail 0 
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
fix 3 snapshot: ℹ pass 60 ℹ fail 0 
13d5c21 sarvesh-raam <sarveshraam5@gmail.com> | Say when the results are for an older version of the list
5d1eeff sarvesh-raam <sarveshraam5@gmail.com> | Don't read "Act-2013" as a second number
3090f4a sarvesh-raam <sarveshraam5@gmail.com> | Make rule 4 and the step 2 comment match the code
7ea7a26 sarvesh-raam <sarveshraam5@gmail.com> | Add the web-design-guidelines review skill
0
```

All three fixes are committed and the tree is clean; next I'm taking on item 1, splitting a CIN into parts after a label.

```text
Read checker.js (lines 184-303)
```

I'll match the CIN's six parts in one pattern, reuse the line-cleaning function on the number found, and rename it to readNumber.

```text
Edit checker.js
Removed 10 lines
Edit checker.js
Added 1 line
Edit checker.js
Added 5 lines
Bash Run tests and probe item 1 inputs, two-number lines and edge cases
IN
grep -n "readWholeLine\|DASH\b" src/checker.js; npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))'; node --input-type=module -e "
import { checkLine } from './src/checker.js';
for (const s of ['CIN: L17110-MH-1973-PLC-019786', 'CIN: L17110 MH 1973 PLC 019786', 'CIN: L17110\u2013MH\u20131973\u2013PLC\u2013019786',
  'L17110 MH 1973 PLC 019786 U72900 PN 2012 FTC 145395', 'L17110-MH-1973-PLC-019786, AAA-1234', 'CIN: L17110-MH-1973-PLC-0197866',
  'CIN: L17110MH1973PLC0197866', 'CIN L17110 MH 1973 PLC 019786 Reliance Industries', 'I think we need the budget now',
  'CIN: l17110-mh-1973-plc-o19786']) {
  const r = checkLine(s); console.log(JSON.stringify(s).padEnd(56), r.result.padEnd(8), r.value, JSON.stringify(r.cleaned), JSON.stringify(r.ignored), r.message || '', r.suggestions.join(' '));
}"

OUT
137:const DASH = /[\u2010-\u2015\u2212]/;
262:  const dashes = text.match(new RegExp(DASH, 'g')) || [];
ℹ tests 60
ℹ pass 60
ℹ fail 0
"CIN: L17110-MH-1973-PLC-019786"                         valid    L17110MH1973PLC019786 ["removed 4 hyphens"] ["CIN:"]  
"CIN: L17110 MH 1973 PLC 019786"                         valid    L17110MH1973PLC019786 ["removed 4 spaces"] ["CIN:"]  
"CIN: L17110–MH–1973–PLC–019786"                         valid    L17110MH1973PLC019786 ["removed 4 dashes"] ["CIN:"]  
"L17110 MH 1973 PLC 019786 U72900 PN 2012 FTC 145395"    invalid  null [] [] This line has two numbers (L17110 MH 1973 PLC 019786 and U72900 PN 2012 FTC 145395). Put each one on its own line. 
"L17110-MH-1973-PLC-019786, AAA-1234"                    invalid  null [] [] This line has two numbers (L17110-MH-1973-PLC-019786 and AAA-1234). Put each one on its own line. 
"CIN: L17110-MH-1973-PLC-0197866"                        invalid  null [] [] This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234). 
"CIN: L17110MH1973PLC0197866"                            invalid  null [] []  
"CIN L17110 MH 1973 PLC 019786 Reliance Industries"      valid    L17110MH1973PLC019786 ["removed 4 spaces"] ["CIN","Reliance Industries"]  
"I think we need the budget now"                         invalid  null [] [] This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234). 
"CIN: l17110-mh-1973-plc-o19786"                         invalid  L17110MH1973PLCO19786 ["changed to capital letters","removed 4 hyphens"] ["CIN:"]  L17110MH1973PLC019786
```

All 60 tests pass and both of your lines now parse correctly. Next I'm updating the doc and tests for item 1.

```text
Edit test-cases.md
Modified
Edit test-cases.md
Modified
Bash Check how the doc and test file end
IN
tail -c 200 docs/test-cases.md | od -c | tail -3 && tail -c 120 tests/checker.test.js | od -c | tail -2

OUT
0000260   n   t   i   f   i   c   a   t   i   o   n   -   n   u   m   b
0000300   e   r   )   )   .       |  \n
0000310
0000160   '   )   ;  \n   }   )   ;  \n
0000170
Edit test-cases.md
Added 5 lines
Edit checker.test.js
Added 37 lines
Bash Run the test suite
IN
npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))|#6[0-4]'

OUT
✔ #60 "CIN:" label before a CIN with hyphens between its parts (0.1728ms)
✔ #61 "CIN:" label before a CIN with spaces between its parts (0.1264ms)
✔ #62 two real CINs split by spaces are still two numbers (0.09ms)
✔ #63 a CIN with hyphens and an LLPIN on one line are still two numbers (0.1576ms)
✔ #64 no CIN is cut out of a 22-character one with hyphens between its parts (0.1655ms)
ℹ tests 65
ℹ pass 65
ℹ fail 0
All 65 pass. Committing item 1:

Bash Commit item 1
IN
git add src/checker.js docs/test-cases.md tests/checker.test.js && git commit -q -F - <<'EOF'
Find a CIN with separators between its parts after a label

"CIN: L17110-MH-1973-PLC-019786" and "CIN: L17110 MH 1973 PLC 019786"
said "doesn't look like a CIN", though both work without the label.
Inside a longer line, a CIN may now have one space, dot, hyphen or
dash between its six parts, but not inside a part, so no CIN is cut
out of a longer run.

The number found in a longer line is now cleaned by the same function
as a whole line (readWholeLine, renamed readNumber), which reports the
removed hyphens or spaces and fixes the LLPIN hyphen. That replaces the
separate LLPIN dash code in step 3.

```

Adds cases 60-64, including two real numbers on one line (62, 63).

```text
EOF
git log --oneline -1; git status --short

OUT
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
5c683d1 Find a CIN with separators between its parts after a label
```

Item 2 is next: mixed letters are ignored only when there's another number on the line.

```text

Edit checker.js
Added 2 lines
Edit test-cases.md
Modified
Edit test-cases.md
Modified
Edit test-cases.md
Modified
Edit test-cases.md
Modified
Edit test-cases.md
Added 1 line
Edit checker.test.js
Added 7 lines
Bash Run tests and probe mixed-case LLPIN lines
IN
npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))|#5[6-9]|#65'; node --input-type=module -e "
import { checkLine } from './src/checker.js';
for (const s of ['LLPIN: Aaa-1234', 'CIN: L17110MH1973PLC019786 Companies Act-2013', 'CIN: L17110MH1973PLC019786 LLPIN: Aaa-1234', 'Aaa-1234 and Bbb-5678', 'Registered under the Companies Act-2013']) {
  const r = checkLine(s); console.log(JSON.stringify(s).padEnd(50), r.result.padEnd(8), r.value, JSON.stringify(r.ignored), r.message || '');
}"

OUT
✔ #56 "Companies Act-2013": "Act" mixes capitals and small letters, so it is a word, not an LLPIN (0.1506ms)
✔ #57 a real LLPIN next to a CIN is still two numbers (0.1113ms)
✔ #58 an LLPIN in all small letters next to a CIN is still two numbers (0.1002ms)
✔ #59 known limit: "ACT-2013" in capitals could be a real LLPIN, so it is two numbers (0.0842ms)
✔ #65 "LLPIN: Aaa-1234": mixed letters count as an LLPIN when there is no other number (0.1001ms)
ℹ tests 66
ℹ pass 66
ℹ fail 0
"LLPIN: Aaa-1234"                                  valid    AAA-1234 ["LLPIN:"] 
"CIN: L17110MH1973PLC019786 Companies Act-2013"    valid    L17110MH1973PLC019786 ["CIN:","Companies Act-2013"] 
"CIN: L17110MH1973PLC019786 LLPIN: Aaa-1234"       valid    L17110MH1973PLC019786 ["CIN:","LLPIN: Aaa-1234"] 
```

"Aaa-1234 and Bbb-5678"                            invalid  null \[\] This line has two numbers (Aaa-1234 and Bbb-5678). Put each one on its own line.

```text
"Registered under the Companies Act-2013"          valid    ACT-2013 ["Registered under the Companies"]
```

All 66 tests pass and the LLPIN check accepts Aaa-1234 again. Your rule has two side effects I'll cover in the summary, and I'm fixing test \#56's name before committing.

```text
Edit checker.test.js
Modified
Bash Run tests and commit item 2
IN
npm test 2>&1 | grep -E '^ℹ (pass|fail)' && git add src/checker.js docs/test-cases.md tests/checker.test.js && git commit -q -F - <<'EOF'
Count "Aaa-1234" as an LLPIN when it's the only number

The "Act-2013" fix made "LLPIN: Aaa-1234" invalid, because three
letters that mix capitals and small letters were always taken as a
word. They're now ignored only when there's another number on the
line. On their own they count as an LLPIN, as before.

Adds case 65.
EOF
git log --oneline -1; git status --short

OUT
ℹ pass 66
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
f75af8a Count "Aaa-1234" as an LLPIN when it's the only number
```

Item 3 will be the tab icon, using the darker button purple \#864d94 as a rounded white-check-mark square in its own icon.svg, and the preview server needs a new line to serve the .svg type.

```text
Write icon.svg
4 lines
Edit index.html
Modified
Edit serve.js
Added 1 line
Bash Start the local preview server on port 8000
IN
node scripts/serve.js

OUT
Command running in background with ID: b10u0urd2. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\b10u0urd2.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Background command "Start the local preview server on port 8000" failed with exit code 1
```

The preview server didn't start. Let me see why.

```text

Bash Read the server error and check what's on port 8000
IN
cat "/c/Users/sarvesh raam/AppData/Local/Temp/claude/d5ea4b70feaaaba2/dcd9e61d-fcb4-444b-9c7c-85b0cdb40957/tasks/b10u0urd2.output" | tail -8; curl -s -o /dev/null -w "port 8000 now: %{http_code}\n" http://localhost:8000/; curl -s -o /dev/null -w "icon.svg: %{http_code} %{content_type}\n" http://localhost:8000/icon.svg

OUT
  syscall: 'listen',
  address: '::1',
  port: 8000
}

Node.js v24.14.1

[exited with code 1]
port 8000 now: 200
icon.svg: 200 application/octet-stream
```

Port 8000 is held, most likely by the npm start you ran earlier, and that process serves the old icon type, so restart it to see the fix. I'm testing the new server on port 8001 in the meantime.

```text
Bash Run a copy of the updated preview server on port 8001
IN
S="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && sed 's/listen(8000/listen(8001/; s/localhost:8000/localhost:8001/' scripts/serve.js > "$S/serve-8001.mjs" && grep -n "8001\|svg" "$S/serve-8001.mjs" && node "$S/serve-8001.mjs"

OUT
Command running in background with ID: b3v3vd29l. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\b3v3vd29l.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Write check_icon.py
39 lines
Bash Check the icon loads in Chrome and screenshot it at tab sizes
IN
curl -s -o /dev/null -w "8001: %{http_code}\n" --retry 5 --retry-connrefused --retry-delay 1 http://localhost:8001/ && cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I check_icon.py

OUT
8001: 200
icon link: http://localhost:8001/icon.svg
served as: 200 image/svg+xml
loads as an image: [150, 150]
console errors: none
Shell cwd was reset to d:\cin-checker
Read icon.png
```

It's clear at 16 px on both light and dark tab bars. Stopping my test server, then committing:

```text

TaskStop
IN
{
  "task_id": "b3v3vd29l"
}
OUT
{"message":"Successfully stopped task: b3v3vd29l (S=\"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad\" && sed 's/listen(8000/listen(8001/; s/localhost:8000/localhost:8001/' scripts/serve.js > \"$S/serve-8001.mjs\" && grep -n \"8001\\|svg\" \"$S/serve-8001.mjs\" && node \"$S/serve-8001.mjs\")","task_id":"b3v3vd29l","task_type":"local_bash","command":"S=\"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad\" && sed 's/listen(8000/listen(8001/; s/localhost:8000/localhost:8001/' scripts/serve.js > \"$S/serve-8001.mjs\" && grep -n \"8001\\|svg\" \"$S/serve-8001.mjs\" && node \"$S/serve-8001.mjs\""}
Bash Run tests, commit the icon, and list the new commits
IN
npm test 2>&1 | grep -E '^ℹ (pass|fail)' && git add icon.svg index.html scripts/serve.js && git commit -q -F - <<'EOF'
Add a tab icon

The page had an empty icon, so browsers showed a cached one from an
old project on the same address. icon.svg is a white check mark on our
button purple (#864d94), not FileSure's logo. The preview server now
sends .svg files with the right type.
EOF
git status --short; git log --format='%h %an <%ae> | %s' 6c2b0a1~0 2>/dev/null; git log --format='%h %an <%ae> | %s' -6; echo "trailers: $(git log --format=%B | grep -ci co-authored)"

OUT
ℹ pass 66
ℹ fail 0
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'scripts/serve.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'icon.svg', LF will be replaced by CRLF the next time Git touches it
563e5ca sarvesh-raam <sarveshraam5@gmail.com> | Add a tab icon
f75af8a sarvesh-raam <sarveshraam5@gmail.com> | Count "Aaa-1234" as an LLPIN when it's the only number
5c683d1 sarvesh-raam <sarveshraam5@gmail.com> | Find a CIN with separators between its parts after a label
13d5c21 sarvesh-raam <sarveshraam5@gmail.com> | Say when the results are for an older version of the list
5d1eeff sarvesh-raam <sarveshraam5@gmail.com> | Don't read "Act-2013" as a second number
3090f4a sarvesh-raam <sarveshraam5@gmail.com> | Make rule 4 and the step 2 comment match the code
trailers: 0
```

All committed. Here's the code diff for the three new items, so I can show it accurately:

```text

Bash Show the checker.js diff for items 1 and 2
IN
git diff 13d5c21 HEAD -- src/checker.js && git diff --stat 13d5c21 HEAD

OUT
diff --git a/src/checker.js b/src/checker.js
index abb3f1b..48f7d0c 100644
--- a/src/checker.js
+++ b/src/checker.js
@@ -183,29 +183,19 @@ export function checkLine(line, options = {}) {
 
   // Step 2: the whole line, ignoring spaces, dots, hyphens and dashes, is one number.
   // Only here, or in step 3, is the number changed to capitals.
-  const whole = readWholeLine(text, result.cleaned);
+  const whole = readNumber(text, result.cleaned);
   if (whole) return checkNumber(result, whole.kind, whole.value, today);
 
   // Step 3: exactly one CIN or LLPIN stands on its own in the line.
+  // The number is cleaned as in step 2; the text around it is ignored, exactly as pasted.
   const found = findNumbersInText(text);
   if (found.length === 1) {
-    const { kind, raw, index } = found[0];
+    const { raw, index } = found[0];
     result.ignored = [text.slice(0, index), text.slice(index + raw.length)]
       .map((part) => part.trim())
       .filter((part) => part !== '');
-    if (raw !== raw.toUpperCase()) result.cleaned.push('changed to capital letters');
-    let value = raw.toUpperCase();
-    if (kind === 'LLPIN') {
-      const separator = value[3]; // '-', a dash, or the first digit if there's nothing
-      if (DASH.test(separator)) {
-        result.cleaned.push(`replaced "${separator}" with "-"`);
-        value = value.slice(0, 3) + '-' + value.slice(4);
-      } else if (separator !== '-') {
-        result.cleaned.push('added the hyphen');
-        value = value.slice(0, 3) + '-' + value.slice(3);
-      }
-    }
-    return checkNumber(result, kind, value, today);
+    const number = readNumber(raw, result.cleaned);
+    return checkNumber(result, number.kind, number.value, today);
   }
 
   // Step 4: two or more numbers on one line.
@@ -256,9 +246,10 @@ function normalise(line, cleaned) {
   return trimmed;
 }
 
-// Step 2: is the whole line one CIN (21 characters) or one LLPIN (7 characters),
-// once spaces, dots, hyphens and dashes are taken out?
-function readWholeLine(text, cleaned) {
+// Is this text one CIN (21 characters) or one LLPIN (7 characters), once spaces,
+// dots, hyphens and dashes are taken out? Used on the whole line (step 2) and on
+// a number found inside a longer line (step 3). Returns null if it isn't.
+function readNumber(text, cleaned) {
   const compact = text.replace(SEPARATORS, '');
   if (!/^[\p{L}\p{Nd}]+$/u.test(compact)) return null;
   if (compact.length !== 21 && compact.length !== 7) return null;
@@ -287,20 +278,27 @@ function readWholeLine(text, cleaned) {
 // A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.
 function findNumbersInText(text) {
   const found = [];
-  for (const match of text.matchAll(WORD)) {
-    if (match[0].length === 21 && /\p{Nd}/u.test(match[0])) {
-      found.push({ kind: 'CIN', raw: match[0], index: match.index });
-    }
+  // A CIN: its six parts (1, 5, 2, 4, 3 and 6 letters/digits), with at most one space, dot,
+  // hyphen or dash between parts, as in "L17110-MH-1973-PLC-019786". Not touching other
+  // letters or digits, and with at least one digit.
+  const part = (n) => String.raw`[\p{L}\p{Nd}]{${n}}`;
+  const cin = new RegExp(String.raw`(?<![\p{L}\p{Nd}])` +
+    [1, 5, 2, 4, 3, 6].map(part).join(SEPARATORS.source + '?') +
+    String.raw`(?![\p{L}\p{Nd}])`, 'gu');
+  for (const match of text.matchAll(cin)) {
+    if (/\p{Nd}/u.test(match[0])) found.push({ kind: 'CIN', raw: match[0], index: match.index });
   }
   // An LLPIN: 3 letters, an optional hyphen (or dash), 4 digits, not touching other letters or digits.
-  // Letters that mix capitals and small letters, like "Act-2013", are a word, not an LLPIN.
   const llpin = /(?<![\p{L}\p{Nd}])\p{L}{3}[-\u2010-\u2015\u2212]?\p{Nd}{4}(?![\p{L}\p{Nd}])/gu;
   for (const match of text.matchAll(llpin)) {
     const letters = match[0].slice(0, 3);
     const mixedCase = letters !== letters.toUpperCase() && letters !== letters.toLowerCase();
-    if (!mixedCase) found.push({ kind: 'LLPIN', raw: match[0], index: match.index });
+    found.push({ kind: 'LLPIN', raw: match[0], index: match.index, mixedCase });
   }
-  return found.sort((a, b) => a.index - b.index);
+  // Letters that mix capitals and small letters, like "Act-2013", are probably a word.
+  // They're ignored when there's another number on the line.
+  const others = found.filter((f) => !f.mixedCase);
+  return (others.length > 0 ? others : found).sort((a, b) => a.index - b.index);
 }
 
 // Step 5: say what the line looks like when there's no CIN or LLPIN in it.
 docs/test-cases.md    | 14 ++++++++++----
 icon.svg              |  4 ++++
 index.html            |  2 +-
 scripts/serve.js      |  1 +
 src/checker.js        | 48 +++++++++++++++++++++++-------------------------
 tests/checker.test.js | 46 +++++++++++++++++++++++++++++++++++++++++++++-
 6 files changed, 84 insertions(+), 31 deletions(-)
```

Updating the project memory with where things stand:

```text

Edit cin-checker-project.md
Modified
Edit cin-checker-project.md
Modified
```

Everything is committed as 6 separate commits, with no trailer. All 66 tests pass, and nothing is pushed or deployed.

```text

Commit	What
3090f4a	Fix 1: rule 4 and the step 2 comment match the code
5d1eeff	Fix 2: "Act-2013" isn't a second number (cases 56–59; COMPANIES ACT-2013 in capitals stays a known limit)
13d5c21	Fix 3: the "list has changed" line
5c683d1	New 1: a CIN with separators between its parts, after a label
f75af8a	New 2: "Aaa-1234" is an LLPIN when it's the only number
563e5ca	New 3: tab icon
What changed in the code

```

New 1 (checker.js): inside a longer line, a CIN is now its six parts with an optional separator between them:

```text


const part = (n) => String.raw`[\p{L}\p{Nd}]{${n}}`;
const cin = new RegExp(String.raw`(?<![\p{L}\p{Nd}])` +
  [1, 5, 2, 4, 3, 6].map(part).join(SEPARATORS.source + '?') +
  String.raw`(?![\p{L}\p{Nd}])`, 'gu');
```

In plain words: the six part lengths, each part being that many letters or digits, with an optional space, dot, hyphen or dash between parts. The ends can't touch other letters or digits.

The number found that way is cleaned by the same function step 2 uses on a whole line, renamed from readWholeLine to readNumber. That made step 3's own capitals and dash code unnecessary, so I removed 11 lines from it and the file is shorter overall.

New 2 (checker.js): mixed-letter LLPINs are still found, but dropped only when the line has another number:

```text


const others = found.filter((f) => !f.mixedCase);
return (others.length > 0 ? others : found).sort((a, b) => a.index - b.index);
New 3: icon.svg is a white check mark on our button purple #864d94. index.html links it, and serve.js now sends .svg files with the right type. In Chrome it loaded with no console errors and is clear at 16 px on light and dark tab bars: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\shots\icon.png

New tests

```

Your two lines: \#60 (hyphens) and \#61 (spaces) are valid, with CIN: ignored and "removed 4 hyphens" or "removed 4 spaces" reported.

Two real numbers on one line still say "two numbers": \#62 (two CINs split by spaces) and \#63 (a hyphenated CIN plus AAA-1234). \#57 and \#58 also still pass.

No CIN is cut out of a longer one: \#64, a 22-character CIN with hyphens.

```text
"LLPIN: Aaa-1234": #65.
Things to know

```

Restart your preview. npm start was already running on port 8000, so I tested on a copy of the new server on port 8001. Your running copy is the old code and sends the icon with the wrong type. Restart npm start to see the icon; if the old icon sticks, a hard reload (Ctrl+F5) should fix it.

Two results follow from your rule 2. I left both as they are:

CIN: L17110MH1973PLC019786 LLPIN: Aaa-1234 is a valid CIN, and the mixed-letter LLPIN is shown as ignored text rather than "two numbers".

A line like Registered under the Companies Act-2013, with no CIN, is read as the LLPIN ACT-2013.

One message is still vague. Case 64 gets the generic "doesn't look like a CIN" instead of "has 22 characters", because the length guess only looks at unbroken runs. It's noted in the doc and isn't a wrong result.

---

## My prompt 3

```text
last changes, then we stop adding things:

1. if someone pastes one very long line, cut it short in the result
2. if more than 20 rows need fixing, start them closed with the reason in one
   line. right now a big list is endless scrolling
3. add a download csv button, CAs will want this in excel. make sure pasted
   text can't run as a formula
4. LA should suggest LH for ladakh, like CG suggests CT. see if we missed any
   other common wrong codes, but use our research, don't guess
5. L typed instead of 1 should suggest 1, like O suggests 0
6. put filesure's own cin U62013MH2023PTC411571 first in try an example

keep the look same and code simple. add tests and commit each one separately.

then check it on laptop and phone with 1, 20 and 1000 numbers. for phone use
playwright's webkit with iphone size too, since iphones use safari. ok to
download it.

after that act like a senior tester seeing this for the first time and try to
break it. tell me what you find, don't fix anything yet.
```

---

**Claude:**

I'll take these in order, one commit each. Some planning first, so the code stays simple:

A new file for testable display code: items 1, 2, 3 and 6 are display changes, and app.js can't run in the test runner (it needs a browser page). So I'll move the plain functions they need into src/results.js: shortening text, the one-line reason, building the CSV, and the example list. app.js keeps only the page wiring and drawing. That's how they get tests.

Rules doc: I'll add the new page behaviours as numbered rules in test-cases.md, so they stay traceable like everything else.

Item 1 first. Long text can show up in three places: the line itself (when no number was found), the ignored text, and the "two numbers" message. A line with 1,000 CINs separated by commas would list all of them there.

```text

Read app.js (lines 1-60)
Write results.js
20 lines
Edit app.js
Added 2 lines
Edit app.js
Modified
Edit app.js
Removed 8 lines
Edit checker.js
Added 3 lines
```

Now the doc. I'm adding rule 18 under a new "The page" heading, case 66 (many numbers on one line) and a new section 10 for page cases:

```text

Bash Find section boundaries in the rules doc
IN
grep -n "^17\. \|^---$\|^## \|^### " docs/test-cases.md | head -30

OUT
5:## How to read the tables
13:---
15:## Rules
17:### Results and wording
28:### Reading a line
41:### CIN checks
79:### LLPIN
83:### Typos
87:### Other identifiers
```

89:17. \*\*GSTIN, PAN or FCRN\*\* → Invalid, and say what it is. For a PAN, also say who it belongs to, based on its 4th letter (\`C\` company, \`F\` firm, \`P\` individual, …). The GSTIN check character isn't verified.

```text
91:---
93:## 1. Valid CINs and LLPINs
112:## 2. Year limits and today's date
123:## 3. Accepted after cleaning or ignoring text
142:## 4. Valid, with a warning
150:## 5. Invalid, with a suggested fix
164:## 6. Invalid
173:## 7. Other identifiers
181:## 8. Whole-line problems
188:## 9. Added after the first build
Edit test-cases.md
Added 4 lines
Edit test-cases.md
Added 10 lines
Edit test-cases.md
Modified
Edit checker.test.js
Added 7 lines
Write results.test.js
27 lines
Bash Run all tests including the new results tests
IN
echo -n "address length: " && node -e "console.log('Regd. Office: 3rd Floor, Maker Chambers IV, 222 Nariman Point, Mumbai 400021'.length)" && npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))|#6[6-8]'

OUT
address length: 76
✔ #66 five numbers on one line: the message names three, then "and 2 more" (0.6983ms)
✔ #67 a very long line is cut to 60 characters, then "…" (0.8513ms)
✔ #67 cutting never splits an emoji in half (0.8065ms)
✔ #68 long ignored text is cut in the notes (4.4239ms)
ℹ tests 70
ℹ pass 70
ℹ fail 0
```

The test's address is 76 characters, not the 80 the doc says, so I'm correcting the doc and starting my own preview server on port 8001 for smoke tests before each commit.

```text
Edit test-cases.md
Modified
Bash Run a copy of the preview server on port 8001
IN
sed 's/listen(8000/listen(8001/; s/localhost:8000/localhost:8001/' scripts/serve.js > "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs" && node "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs"

OUT
Command running in background with ID: bkszu42e0. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\bkszu42e0.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Write smoke.py
26 lines
Bash Smoke-test item 1 in Chrome
IN
curl -s -o /dev/null --retry 5 --retry-connrefused --retry-delay 1 http://localhost:8001/ && cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I smoke.py "$(printf 'x%.0s' $(seq 1 100))\nCIN: L17110MH1973PLC019786 Regd. Office: 3rd Floor, Maker Chambers IV, 222 Nariman Point, Mumbai 400021\nL17110MH1973PLC019786, AAA-1234, AAB-1234, AAC-1234, AAD-1234"

OUT
example rows: 8
  row: 
  row: 
  row: 
errors: none
Shell cwd was reset to d:\cin-checker
```

The rows came back empty because of the page's content-visibility: auto: off-screen rows aren't rendered, so innerText has nothing to read. I'll read the DOM text instead.

```text

Bash Read row text from the DOM and rerun the smoke test
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && sed -i 's/print("  row:", row.inner_text().replace("\\n", " | ")\[:160\])/print("  row:", " ".join(row.text_content().split())[:170])/' smoke.py && grep -n 'row:' smoke.py && python -I smoke.py "$(printf 'x%.0s' $(seq 1 100))\nCIN: L17110MH1973PLC019786 Regd. Office: 3rd Floor, Maker Chambers IV, 222 Nariman Point, Mumbai 400021\nL17110MH1973PLC019786, AAA-1234, AAB-1234, AAC-1234, AAD-1234"

OUT
24:            print("  row:", " ".join(row.text_content().split())[:170])
example rows: 8
  row: 1 xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx� Invalid
  row: 2 L17110MH1973PLC019786 Listed � Maharashtra � 1973 � Public limited company Ignored: �CIN:�, �Regd. Office: 3rd Floor, Maker Chambers IV, 222 Nariman Poin�� Valid format
  row: 3 L17110MH1973PLC019786, AAA-1234, AAB-1234, AAC-1234, AAD-123� Invalid
errors: none
Shell cwd was reset to d:\cin-checker
[This command modified 1 file you've previously read: C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\smoke.py. Call Read before editing.]
```

Item 1 checks out: the long lines are cut at 60 characters, and the stray � marks come from the Windows console's code page, so I'll switch to UTF-8 for later runs. Committing item 1 now.

```text
Bash Run tests and commit item 1
IN
npm test 2>&1 | grep -E '^ℹ (pass|fail)' && git add src/results.js src/app.js src/checker.js docs/test-cases.md tests/checker.test.js tests/results.test.js && git commit -q -F - <<'EOF'
Cut very long lines short in the results

A line with no number in it, and ignored text, are now cut to 60
characters with "…" (cut by character, so an emoji isn't split). A
"two numbers" message names at most three numbers, then "and N more",
so a line of 1,000 CINs doesn't make a 1,000-name message.

shorten() and notesOf() live in the new src/results.js, so they can be
tested without a browser; app.js imports them. Adds rule 18, case 66
(checker) and cases 67-68 (tests/results.test.js).
EOF
git log --oneline -1; git status --short

OUT
ℹ pass 70
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/results.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/results.test.js', LF will be replaced by CRLF the next time Git touches it
cc486a7 Cut very long lines short in the results
```

I'm moving the problem wording and the part names it uses from app.js into results.js, so that the closed rows and the open rows share one reason format.

```text
Read app.js (lines 88-302)
Edit results.js
Added 50 lines
Edit app.js
Added 2 lines
Edit app.js
Removed 15 lines
Edit app.js
Added 1 line
Edit app.js
Added 1 line
Edit app.js
Added 3 lines
Edit app.js
Removed 5 lines
Edit app.js
Removed 6 lines
Edit style.css
Added 5 lines
Now rule 19, its cases and tests:

Edit test-cases.md
Added 1 line
Edit test-cases.md
Added 4 lines
Edit test-cases.md
Modified
Edit results.test.js
Added 3 lines
Edit results.test.js
Added 28 lines
Bash Run tests, then smoke-test a list with 26 rows to fix
IN
npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))|#(69|7[0-2])' && cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && PYTHONIOENCODING=utf-8 python -I smoke.py "$(for i in $(seq 1 25); do printf 'U72900CG2015PTC123456\\n'; done)L1711OMH1973PLCO19786\nL17110MH1973PLC019786"

OUT
✔ #69 rows that need fixing start open up to 20, closed from 21; valid rows don't count (5.7419ms)
✔ #70 one problem: the reason is the same words as in the open row (0.4626ms)
✔ #71 two problems: the count, then the first one (0.2316ms)
✔ #72 no problems: the message, or the warning (1.1634ms)
ℹ tests 74
ℹ pass 74
ℹ fail 0
example rows: 8
  row: 1 U72900CG2015PTC123456 State (positions 7�8): found �CG�, expected an MCA state or ROC code, such as MH or DL. CG is the ISO code for Chhattisgarh; MCA uses CT. Invalid
  row: 2 U72900CG2015PTC123456 State (positions 7�8): found �CG�, expected an MCA state or ROC code, such as MH or DL. CG is the ISO code for Chhattisgarh; MCA uses CT. Same as 
  row: 3 U72900CG2015PTC123456 State (positions 7�8): found �CG�, expected an MCA state or ROC code, such as MH or DL. CG is the ISO code for Chhattisgarh; MCA uses CT. Same as 
  row: 4 U72900CG2015PTC123456 State (positions 7�8): found �CG�, expected an MCA state or ROC code, such as MH or DL. CG is the ISO code for Chhattisgarh; MCA uses CT. Same as 
  row: 5 U72900CG2015PTC123456 State (positions 7�8): found �CG�, expected an MCA state or ROC code, such as MH or DL. CG is the ISO code for Chhattisgarh; MCA uses CT. Same as 
errors: none
Shell cwd was reset to d:\cin-checker
```

Rows from \#27 now end with their reason, but the ? marks are still a console encoding issue, so I'll switch to -X utf8. Then I'll check that the reason stays on one line on a laptop and a phone before committing.

```text
Write shot_rows.py
25 lines
Bash Screenshot closed rows with reasons on laptop and phone
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 shot_rows.py

OUT
desktop reason lines: 24 heights: [20]
phone reason lines: 24 heights: [20]
Shell cwd was reset to d:\cin-checker
Read desktop-bigrows.png
Read phone-bigrows.png
```

The reasons are one line each on both sizes, cut with "…" on the phone, and the rest of the row looks as before. Committing item 2:

```text

Bash Run tests and commit item 2
IN
npm test 2>&1 | grep -E '^ℹ (pass|fail)' && git add src/results.js src/app.js src/style.css docs/test-cases.md tests/results.test.js && git commit -q -F - <<'EOF'
Start rows closed when more than 20 need fixing

Rows that need fixing start open so their problems show at once. In a
big list that meant endless scrolling, so with more than 20 of them
they now start closed, each with its reason in one line under the
number: the message, or the first problem or warning, with the count
when there's more than one. Valid rows always start closed.

The reason uses the same words as the open row: problemText() and the
part names it needs moved from app.js to src/results.js, so the page,
the reason line and the tests share them. Adds rule 19 and cases
69-72.
EOF
git log --oneline -1; git status --short

OUT
ℹ pass 74
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/results.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/results.test.js', LF will be replaced by CRLF the next time Git touches it
30530bd Start rows closed when more than 20 need fixing
```

I'm planning the CSV download: quoting and doubling inner quotes, a leading apostrophe on risky cells to block formula injection, a UTF-8 marker for Excel, and leaving out industry code and registration number as columns so their leading zeros survive.

```text
Edit results.js
Added 7 lines
Edit results.js
Added 31 lines
Edit app.js
Removed 6 lines
Edit app.js
Added 1 line
Edit app.js
Added 1 line
Edit app.js
Added 10 lines
Edit style.css
Added 1 line
Rule 20, its cases and tests:

Edit test-cases.md
Added 1 line
Edit test-cases.md
Added 3 lines
Edit test-cases.md
Modified
Edit results.test.js
Added 2 lines
Edit results.test.js
Added 34 lines
Bash Run all tests and show any failures
IN
npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))|#7[3-5]' ; npm test 2>&1 | grep -B2 -A20 '^✖' | head -60

OUT
✔ #73 CSV: a header row, then one row per checked line (1.0925ms)
✔ #74 CSV: pasted text can't run as a formula (0.5391ms)
✔ #75 CSV: byte-order mark, CR LF line ends, commas stay inside their cell (0.3809ms)
ℹ tests 77
ℹ pass 77
ℹ fail 0
```

All 77 pass. Now the real download in Chrome, plus where the button sits on laptop and phone:

```text

Write check_csv.py
35 lines
Bash Download the CSV in Chrome and inspect it
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 check_csv.py

OUT
desktop file: cin-check-results.csv 786 bytes, BOM: True
    "Line","As pasted","Number","Result","Listing","State","Year","Company type","Problems or warnings","Suggested fix","Notes"
    "1","CIN: L17110MH1973PLC019786","L17110MH1973PLC019786","Valid format","Listed","Maharashtra","1973","Public limited company","","","Ignore
    "2","'=HYPERLINK(""http://example.com"",""Click"")","","Invalid","","","","","This doesn't look like a CIN (21 characters, like L17110MH1973
   errors: none
phone file: cin-check-results.csv 786 bytes, BOM: True
    "Line","As pasted","Number","Result","Listing","State","Year","Company type","Problems or warnings","Suggested fix","Notes"
    "1","CIN: L17110MH1973PLC019786","L17110MH1973PLC019786","Valid format","Listed","Maharashtra","1973","Public limited company","","","Ignore
    "2","'=HYPERLINK(""http://example.com"",""Click"")","","Invalid","","","","","This doesn't look like a CIN (21 characters, like L17110MH1973
   errors: none
Shell cwd was reset to d:\cin-checker
Read desktop-csv-button.png
Read phone-csv-button.png
```

The download works in Chrome on both sizes, and the formula line is guarded in the file. The button sits at the right end of the filter row and wraps neatly on the phone. Committing item 3:

```text

Bash Run tests and commit item 3
IN
npm test 2>&1 | grep -E '^ℹ (pass|fail)' && git add src/results.js src/app.js src/style.css docs/test-cases.md tests/results.test.js && git commit -q -F - <<'EOF'
Add a Download CSV button

Downloads every checked line, whatever the filter, as
cin-check-results.csv for Excel: line, as pasted, number, result,
listing, state, year, company type, problems or warnings, suggested
fix and notes. Industry code and registration number have no columns
of their own, because Excel would drop their leading zeros.

Pasted text can't run as a formula: every cell is in double quotes,
and a cell that starts with = + - @, a space or a tab (or a full-width
＝ ＋ － ＠) gets a ' in front. The file is UTF-8 with a byte-order
mark so Excel shows "–" and "·". toCsv() and csvCell() are in
src/results.js; RESULT_NAMES moved there too. Adds rule 20 and cases
73-75.
EOF
git log --oneline -1; git status --short

OUT
ℹ pass 77
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/results.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/results.test.js', LF will be replaced by CRLF the next time Git touches it
17403af Add a Download CSV button
```

Item 4. Before adding codes, I'll search the research notes for every wrong code they mention, plus anything about Ladakh:

```text

Grep "Ladakh|\bLA\b|not in any|ISO|vehicle|PVT|LTD|wrong code|MCA doesn't use" (in d:\cin-checker\docs\cin-format.md)
9 lines of output
```

The research flags five wrong codes (CG and UK for state, PVT, LTD and LLP for type), and the checker already handles all but LTD. For Ladakh, LA suggests only LH, and LTD gets a note naming both PLC and PTC, since the research doesn't say which it means.

```text
Edit checker.js
Added 2 lines
Edit test-cases.md
Modified
Edit test-cases.md
Added 2 lines
Edit test-cases.md
Modified
Edit checker.test.js
Added 16 lines
Bash Check the doc anchor, run tests, commit item 4
IN
grep -n "4-company-type-codes\|^## 4\. Company" docs/cin-format.md | head -3; npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))|#7[67]' && git add src/checker.js docs/test-cases.md tests/checker.test.js && git commit -q -F - <<'EOF'
Suggest LH for LA, and explain LTD in the type position

"LA" in positions 7-8 now suggests LH, like CG suggests CT. LA isn't in
the research notes; it was added on request. The research shows real
Ladakh CINs with LH (2020-22) and one 2026 Leh company with JK; only LH
is suggested.

Of the wrong codes the research names (CG, UK, PVT, LTD, LLP), only LTD
had no hint. It now gets a note that a limited company's code is PLC
(public) or PTC (private). The research doesn't say which was meant,
so no number is suggested, as with LLP. Adds cases 76-77.
EOF
git log --oneline -1; git status --short

OUT
204:## 4. Company type codes (positions 13–15)
✔ #76 LA is not an MCA code; LH is suggested for Ladakh (0.1274ms)
✔ #77 LTD is not a type code: a note naming PLC and PTC, no suggestion (0.1453ms)
ℹ tests 79
ℹ pass 79
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
b320e88 Suggest LH for LA, and explain LTD in the type position
```

Item 5: L typed instead of 1 should suggest 1. It's one more entry in the digit hints. Lowercase l is covered too, because the number is changed to capitals before the checks.

```text

Edit checker.js
Modified
Edit test-cases.md
Modified
Edit test-cases.md
Added 1 line
Edit test-cases.md
Modified
Edit checker.test.js
Added 11 lines
Bash Run tests and commit item 5
IN
npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))|#78' && git add src/checker.js docs/test-cases.md tests/checker.test.js && git commit -q -F - <<'EOF'
Suggest 1 for an L in a digit position

An L where a digit should be now gets the hint "1" and a suggested
number, the same way O gets "0". A small l works too, because the
number is changed to capitals before it's checked. The reverse (1 in
a letter position) still suggests I only. Adds case 78.
EOF
git log --oneline -1; git status --short

OUT
✔ #78 letter L in a digit position: did you mean "1" (0.1725ms)
ℹ tests 80
ℹ pass 80
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
9d1052d Suggest 1 for an L in a digit position
```

I'm moving the "Try an example" list into results.js so a test can check that FileSure's CIN goes first and the example still shows every kind of result.

```text
Edit app.js
Removed 16 lines
Edit results.js
Added 13 lines
Edit test-cases.md
Added 1 line
Edit test-cases.md
Modified
Edit results.test.js
Modified
Edit results.test.js
Added 16 lines
Bash Run tests and smoke-test Try an example in Chrome
IN
npm test 2>&1 | grep -E '^(✖|ℹ (tests|pass|fail))|#79' && cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 smoke.py | head -3

OUT
✔ #79 "Try an example" starts with FileSure's own CIN, and shows every kind of result (20.1074ms)
ℹ tests 81
ℹ pass 81
ℹ fail 0
example rows: 9
errors: none
Shell cwd was reset to d:\cin-checker
```

The example now has 9 rows in Chrome, with no errors. Committing item 6:

```text

Bash Commit item 6 and list the six new commits
IN
git add src/results.js src/app.js docs/test-cases.md tests/results.test.js && git commit -q -F - <<'EOF'
Put FileSure's CIN first in "Try an example"

U62013MH2023PTC411571 is now the first line of the example, before
the other one-of-each-result lines. The example list moved to
src/results.js so a test can check that it starts with FileSure's
CIN, that the CIN is valid, and that the example still shows every
kind of result. Adds case 79.
EOF
git log --format='%h %an <%ae> | %s' -6; echo "trailers: $(git log --format=%B | grep -ci co-authored)"; git status --short

OUT
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/results.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/results.test.js', LF will be replaced by CRLF the next time Git touches it
36f1020 sarvesh-raam <sarveshraam5@gmail.com> | Put FileSure's CIN first in "Try an example"
9d1052d sarvesh-raam <sarveshraam5@gmail.com> | Suggest 1 for an L in a digit position
b320e88 sarvesh-raam <sarveshraam5@gmail.com> | Suggest LH for LA, and explain LTD in the type position
17403af sarvesh-raam <sarveshraam5@gmail.com> | Add a Download CSV button
30530bd sarvesh-raam <sarveshraam5@gmail.com> | Start rows closed when more than 20 need fixing
cc486a7 sarvesh-raam <sarveshraam5@gmail.com> | Cut very long lines short in the results
trailers: 0
```

All six committed, no trailers, 81 tests passing. Next, the device checks. Downloading Playwright's WebKit as you okayed:

```text

Bash Install Playwright WebKit and check it launches
IN
python -m playwright install webkit 2>&1 | tail -4; python -I -X utf8 -c "
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.webkit.launch(); print('webkit', b.version); b.close()
    d = p.devices['iPhone 15']; print('iPhone 15:', d['viewport'], 'scale', d['device_scale_factor'], d['user_agent'][:90])
"

OUT
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■                |  80% of 60.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■        |  90% of 60.2 MiB
|■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■■| 100% of 60.2 MiB
WebKit 27.2 (playwright webkit v2370) downloaded to C:\Users\sarvesh raam\AppData\Local\ms-playwright\webkit-2370
webkit 27.2
iPhone 15: {'width': 393, 'height': 659} scale 3 Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like G
```

WebKit 27.2 is installed, and I'm about to run the device checks on three screens across 1, 20 and 1,000 numbers, measuring timing, rows, scrolling, page height, the CSV download and errors.

```text
Write matrix.py
102 lines
Bash Run the 1/20/1000 check on laptop, phone and iPhones
IN
curl -s -o /dev/null -w "8001: %{http_code}\n" http://localhost:8001/ && cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 matrix.py

OUT
8001: 200
laptop-chrome       1: {"checkMs": 21, "drawnMs": 34, "rows": 1, "open": 1, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 1034, "counts": "1 checked: 0 valid format, 0 with a warning, 1 invalid.", "csvLines": 2, "staleShows": true, "errors": []}
laptop-chrome      20: {"checkMs": 17, "drawnMs": 32, "rows": 20, "open": 8, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 3253, "counts": "20 checked: 12 valid format, 3 with a warning, 5 invalid.", "csvLines": 21, "staleShows": true, "errors": []}
laptop-chrome    1000: {"checkMs": 50, "drawnMs": 66, "rows": 1000, "open": 0, "reasons": 352, "tallestReason": 20, "sideways": 0, "pageHeight": 73759, "counts": "1,000 checked: 648 valid format, 84 with a warning, 268 invalid.", "openedClosedRow": true, "csvLines": 1001, "staleShows": true, "errors": []}
phone-chrome        1: {"checkMs": 15, "drawnMs": 22, "rows": 1, "open": 1, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 1195, "counts": "1 checked: 0 valid format, 0 with a warning, 1 invalid.", "csvLines": 2, "staleShows": true, "errors": []}
phone-chrome       20: {"checkMs": 18, "drawnMs": 32, "rows": 20, "open": 8, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 4932, "counts": "20 checked: 12 valid format, 3 with a warning, 5 invalid.", "csvLines": 21, "staleShows": true, "errors": []}
phone-chrome     1000: {"checkMs": 43, "drawnMs": 61, "rows": 1000, "open": 0, "reasons": 352, "tallestReason": 20, "sideways": 0, "pageHeight": 74822, "counts": "1,000 checked: 648 valid format, 84 with a warning, 268 invalid.", "openedClosedRow": true, "csvLines": 1001, "staleShows": true, "errors": []}
iphone15-webkit     1: {"checkMs": 12, "drawnMs": 35, "rows": 1, "open": 1, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 1195, "counts": "1 checked: 0 valid format, 0 with a warning, 1 invalid.", "csvLines": 2, "staleShows": true, "errors": []}
iphone15-webkit    20: {"checkMs": 16, "drawnMs": 40, "rows": 20, "open": 8, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 2338, "counts": "20 checked: 12 valid format, 3 with a warning, 5 invalid.", "csvLines": 21, "staleShows": true, "errors": []}
iphone15-webkit  1000: {"checkMs": 107, "drawnMs": 164, "rows": 1000, "open": 0, "reasons": 352, "tallestReason": 20, "sideways": 0, "pageHeight": 73858, "counts": "1,000 checked: 648 valid format, 84 with a warning, 268 invalid.", "openedClosedRow": true, "csvLines": 1001, "staleShows": true, "errors": []}
iphoneSE-webkit     1: {"checkMs": 10, "drawnMs": 23, "rows": 1, "open": 1, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 1402, "counts": "1 checked: 0 valid format, 0 with a warning, 1 invalid.", "csvLines": 2, "staleShows": true, "errors": []}
iphoneSE-webkit    20: {"checkMs": 15, "drawnMs": 23, "rows": 20, "open": 8, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 2875, "counts": "20 checked: 12 valid format, 3 with a warning, 5 invalid.", "csvLines": 21, "staleShows": true, "errors": []}
iphoneSE-webkit  1000: {"checkMs": 97, "drawnMs": 114, "rows": 1000, "open": 0, "reasons": 352, "tallestReason": 20, "sideways": 0, "pageHeight": 74335, "counts": "1,000 checked: 648 valid format, 84 with a warning, 268 invalid.", "openedClosedRow": true, "csvLines": 1001, "staleShows": true, "errors": []}
Shell cwd was reset to d:\cin-checker
```

All runs passed with no errors or layout overflow, and in this browser checking and drawing 1,000 numbers took 61–66 ms in Chrome and 114–164 ms in WebKit. I'm checking the new WebKit iPhone screenshots next.

```text
Read iphone15-webkit-1000.png
Read iphoneSE-webkit-20.png
Read iphone15-webkit-1.png
```

The iPhone 15 screenshot at 1,000 numbers shows rows 2 onward blank, though they're on screen. I'm checking the other 1,000-number screenshots, then looking again after a wait and a scroll.

```text
Read iphoneSE-webkit-1000.png
Read phone-chrome-1000.png
```

The iPhone SE and Chrome phone draw their rows fine, so the blank rows only showed up on the iPhone 15 run. I'll reproduce it there: screenshots right away, after waiting, and after scrolling down.

```text

Write blank_rows.py
30 lines
Bash Reproduce the blank-row screenshot in WebKit and Chrome
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 blank_rows.py

OUT
Exit code 1
laptop-chrome       1: {"checkMs": 21, "drawnMs": 33, "rows": 1, "open": 1, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 1034, "counts": "1 checked: 0 valid format, 0 with a warning, 1 invalid.", "csvLines": 2, "staleShows": true, "errors": []}
laptop-chrome      20: {"checkMs": 32, "drawnMs": 50, "rows": 20, "open": 8, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 3253, "counts": "20 checked: 12 valid format, 3 with a warning, 5 invalid.", "csvLines": 21, "staleShows": true, "errors": []}
laptop-chrome    1000: {"checkMs": 48, "drawnMs": 65, "rows": 1000, "open": 0, "reasons": 352, "tallestReason": 20, "sideways": 0, "pageHeight": 73759, "counts": "1,000 checked: 648 valid format, 84 with a warning, 268 invalid.", "openedClosedRow": true, "csvLines": 1001, "staleShows": true, "errors": []}
phone-chrome        1: {"checkMs": 15, "drawnMs": 22, "rows": 1, "open": 1, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 1195, "counts": "1 checked: 0 valid format, 0 with a warning, 1 invalid.", "csvLines": 2, "staleShows": true, "errors": []}
phone-chrome       20: {"checkMs": 21, "drawnMs": 37, "rows": 20, "open": 8, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 4932, "counts": "20 checked: 12 valid format, 3 with a warning, 5 invalid.", "csvLines": 21, "staleShows": true, "errors": []}
phone-chrome     1000: {"checkMs": 54, "drawnMs": 77, "rows": 1000, "open": 0, "reasons": 352, "tallestReason": 20, "sideways": 0, "pageHeight": 74822, "counts": "1,000 checked: 648 valid format, 84 with a warning, 268 invalid.", "openedClosedRow": true, "csvLines": 1001, "staleShows": true, "errors": []}
iphone15-webkit     1: {"checkMs": 12, "drawnMs": 51, "rows": 1, "open": 1, "reasons": 0, "tallestReason": 0, "sideways": 0, "pageHeight": 1195, "counts": "1 checked: 0 valid format, 0 with a warning, 1 invalid.", "csvLines": 2, "staleShows": true, "errors": []}
iphone15-webkit    20: {"checkMs": 23, "drawnMs": 3…
```

Matrix.py re-ran harmlessly on import, but the mouse-wheel scroll failed in mobile WebKit, so I'm copying the list builder in and scrolling with window.scrollBy instead.

```text
Bash Fix the repro script and run it
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python - <<'EOF'
import re, pathlib
src = pathlib.Path("matrix.py").read_text(encoding="utf-8")
gen = src[src.index("def thousand():"):src.index("LISTS = ")]
p = pathlib.Path("blank_rows.py")
t = p.read_text(encoding="utf-8")
t = t.replace("sys.path.insert(0, str(pathlib.Path(__file__).parent))\nfrom matrix import LISTS  # noqa: E402  (the same 1000-number list)\n", gen + "LISTS = {'1000': thousand()}\n")
t = t.replace("page.mouse.wheel(0, 3000)", "page.evaluate('scrollBy(0, 3000)')")
p.write_text(t, encoding="utf-8")
EOF
python -I -X utf8 blank_rows.py

OUT
webkit iPhone 15 scrollY 3000 row height estimate in use: auto 72px
webkit iPhone 15 scrollY 3000 row height estimate in use: auto 72px
chromium iPhone 15 scrollY 3000 row height estimate in use: auto 72px
Shell cwd was reset to d:\cin-checker
Read webkit-0-after-check.png
Read webkit-2-scrolled.png
```

Blank rows came from screenshot timing, though a fast flick on a real iPhone might briefly show empty rows, which I can't verify without a device, so I'll list it as a risk. Device checks are done, and I'm now running the tester pass on the checker with inputs a tester would use.

```text
Write tester_checker.mjs
73 lines
Bash Run the tester's checker probes
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && node tester_checker.mjs

OUT
--- wrapped in punctuation, as copied from documents and spreadsheets
trailing full stop                     valid    L17110MH1973PLC019786  
in brackets                            valid    L17110MH1973PLC019786    ignored=["(",")"]
in quotes from a CSV                   valid    L17110MH1973PLC019786    ignored=["\"","\""]
Excel row: 1,CIN,name                  valid    L17110MH1973PLC019786    ignored=["1,",",Reliance"]
label glued on                         invalid  null                    24 characters: This looks like a CIN with the wrong number of characters. hints=
--- separators the hint says are fine ("Spaces, dashes … are fine")
whole line, double spaces              valid    L17110MH1973PLC019786  
label, double spaces                   invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
label, " - " between parts             invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
slashes                                invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
underscores                            invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
LLPIN with a space                     valid    AAA-1234               
label + LLPIN with a space             invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
--- typos
1 typed for L in position 1            invalid  117110MH1973PLC019786  1 1:  hints=
V typed for U                          invalid  V72900KA2015PTC123456  1 V:  hints=
1 for L in the type (P1C)              invalid  L17110MH1973P1C019786  14 1:  hints=
S for 5                                invalid  L17110MH1973PLC0197S6  20 S:  hints=
B for 8                                invalid  L17110MH1973PLC0197B6  20 B:  hints=
--- things a CA pastes from a column
header row                             invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
header row 2                           invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
```

N/A cell                               invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).

```text
dash cell                              invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
separator-only line                    invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).
```

Excel scientific notation              invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).

```text
Companies Act-2013 alone               valid    ACT-2013                 ignored=["Registered under the Companies"]
mixed-case LLPIN next to a CIN         valid    L17110MH1973PLC019786    ignored=["CIN:","LLPIN: Aaa-1234"]
--- other alphabets and Unicode
Devanagari digits                      invalid  L१७११०MH१९७३PLC०१९७८६  2–6 १७११०:  hints= | 9–12 १९७३:  hints= | 16–21 ०१९७८६:  hints=
line separator U+2028 between two      invalid  null                   This line has two numbers (L17110MH1973PLC019786 and AAA-1234). Put each one on its own line.
```

HTML                                   invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).

```text
--- size
one line of 1,00,000 chars (all CINs): 18 ms, This line has 4545 numbers (L17110MH1973PLC019786, L17110MH1973PLC0197
one line of 1,00,000 x's: 1 ms
one line of 10,00,000 chars (all CINs): 22 ms, This line has 45454 numbers (L17110MH1973PLC019786, L17110MH1973PLC019
one line of 10,00,000 x's: 9 ms
10,000 lines: check 50 ms, CSV 21 ms, 1.4 MB
50,000 lines: check 178 ms, CSV 99 ms, 6.9 MB
--- CSV: what Excel would do with some "As pasted" cells
"1","APR-2024","APR-2024","Valid format","","","","LLP","","
"2","0123456","012-3456","Invalid","","","","","Letters (pos
"3","12345678901234567890","","Invalid","","","","","Found 2
"4","1-2","","Invalid","","","","","This doesn't look like a
Shell cwd was reset to d:\cin-checker
```

The checker handles large inputs fine, but several realistic inputs fail or give no hint, so I'm now testing the page itself in the browser across those cases.

```text
Write tester_page.py
109 lines
Bash Run the tester's page probes in Chrome and WebKit
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 tester_page.py

OUT
Exit code 1
1. XSS: dialogs fired: none | img/svg/script elements in list: 0
2. Check before the script loads -> address bar: http://localhost:8001/
3. chrome laptop, 10,000 lines: Check to drawn 0.5 s, jump to end 0.0 s, page 731k px tall
3. chrome laptop, 50,000 lines: Check to drawn 3.3 s, jump to end 0.4 s, page 3651k px tall
3. webkit iPhone 15, 10,000 lines: Check to drawn 2.9 s, jump to end 0.1 s, page 731k px tall
Traceback (most recent call last):
  File "C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\tester_page.py", line 54, in <module>
    page.click("button[type=submit]")
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\sync_api\_generated.py", line 16267, in click
    self._sync(
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_sync_base.py", line 111, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_page.py", line 891, in click
    return await self._main_frame._click(**locals_to_params(locals()))
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_frame.py", line 598, in _click
    await self._channel.send("click", self._timeout, locals_to_params(locals()))
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_connection.py", line 78, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_connection.py", line 636, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.TimeoutError: Page.click: Timeout 30000ms excee…
```

The 50,000-line list froze WebKit for over 30 seconds, which is a finding in itself. I'll time it with a longer timeout and run the rest of the page checks.

```text

Bash Split the page probes and run checks 4 to 7
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python - <<'EOF'
import re, pathlib
src = pathlib.Path("tester_page.py").read_text(encoding="utf-8")
# Part A: only the WebKit 50k timing, with no click timeout.
a = src.split("    # 1. HTML")[0] + '''
    ctx = webkit.new_context(**p.devices["iPhone 15"])
    page = ctx.new_page()
    page.goto(URL)
    page.evaluate("t => { document.querySelector('#numbers').value = t; }", big(50000))
    t0 = time.perf_counter()
    page.click("button[type=submit]", timeout=300000)
    page.wait_for_function("document.querySelectorAll('#list > li').length === 50000", timeout=300000)
    print(f"3. webkit iPhone 15, 50,000 lines: Check to drawn {time.perf_counter() - t0:.1f} s")
    ctx.close()
    chrome.close()
    webkit.close()
'''
pathlib.Path("tester_page_a.py").write_text(a, encoding="utf-8")
# Part B: checks 4 to 7.
b = src.split("    # 1. HTML")[0] + "    page = chrome.new_page()\n    page.goto(URL)\n" + "    # 4." + src.split("    # 4.")[1].split("    page = chrome.new_page()\n    page.goto(URL)\n", 1)[1]
pathlib.Path("tester_page_b.py").write_text(b, encoding="utf-8")
EOF
python -I -X utf8 tester_page_b.py

OUT
Exit code 1
  File "C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\tester_page_b.py", line 23
    page.fill("#numbers", "\n".join(["U72900CG2015PTC123456"] * n))
IndentationError: unexpected indent
Read webkit-1-after-1s.png
```

Rows directly below row 1 draw fine after a short wait, and rows draw as you scroll. So the blank rows came from the full-page screenshot, not from a page bug. Next, checks 4 to 7 in a clean script:

```text

Bash Run page checks 4 to 7 in Chrome
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python - <<'EOF'
import pathlib
src = pathlib.Path("tester_page.py").read_text(encoding="utf-8")
head = src.split("    # 1. HTML")[0]
tail = "    # 4." + src.split("    # 4.")[1]
b = head + "    page = chrome.new_page()\n    page.goto(URL)\n" + tail
pathlib.Path("tester_page_b.py").write_text(b, encoding="utf-8")
EOF
python -I -X utf8 tester_page_b.py

OUT
4. 20 rows to fix: open rows = 20
4. 21 rows to fix: open rows = 0
5. Download after editing (2 lines in the box): CSV has 0 row(s); line shown: True
6. Ctrl+Enter in the box checks? False | box now: '456'
   Tab order from the box: ['Try an example', 'Check numbers', 'Download CSV', 'CIN and LLPIN checker\n   ', 'TEXTAREA', 'Try an example']
7. Example: box scroll height 248 vs visible 224
Shell cwd was reset to d:\cin-checker
Bash Time 50,000 lines in WebKit at iPhone size
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 tester_page_a.py

OUT
Command running in background with ID: bbu6zj761. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\bbu6zj761.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains d:\cin-checker; directory changes made by the backgrounded command do not apply to subsequent commands.
```

Check 5 says the CSV had no data rows after an edit. I'll look at the file before calling it a bug.

```text

Bash Inspect the CSV downloaded after editing
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && od -c tester/stale.csv | head -5; echo; cat tester/stale.csv; echo; grep -n "download\|function toCsv\|join('\\\\r\\\\n')" /d/cin-checker/src/app.js /d/cin-checker/src/results.js | head -20

OUT
0000000 357 273 277   "   L   i   n   e   "   ,   "   A   s       p   a
0000020   s   t   e   d   "   ,   "   N   u   m   b   e   r   "   ,   "
0000040   R   e   s   u   l   t   "   ,   "   L   i   s   t   i   n   g
0000060   "   ,   "   S   t   a   t   e   "   ,   "   Y   e   a   r   "
0000100   ,   "   C   o   m   p   a   n   y       t   y   p   e   "   ,

"Line","As pasted","Number","Result","Listing","State","Year","Company type","Problems or warnings","Suggested fix","Notes"
"1","L17110MH1973PLC019786","L17110MH1973PLC019786","Valid format","Listed","Maharashtra","1973","Public limited company","","",""

/d/cin-checker/src/app.js:59:  if (event.target.closest('[data-download]')) download();
/d/cin-checker/src/app.js:86:    '<button type="button" class="button small secondary download" data-download>Download CSV</button>';
/d/cin-checker/src/app.js:119:function download() {
/d/cin-checker/src/app.js:123:  link.download = 'cin-check-results.csv';
/d/cin-checker/src/results.js:92:// The CSV download (rule 20): one row per checked line, for Excel. Industry code and
/d/cin-checker/src/results.js:97:export function toCsv(results) {
/d/cin-checker/src/results.js:112:  return '\uFEFF' + [CSV_COLUMNS, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
Shell cwd was reset to d:\cin-checker
The CSV isn't the problem: my script misread it, since Python turns \r\n into \n. I'm checking the page's fallback for when the script hasn't run, such as on older iPhones.
Bash Check the form markup and lookbehind use
IN
grep -n "<form\|<textarea\|<script\|noscript" index.html; grep -n "(?<" src/*.js | head; grep -n "addEventListener('submit'\|preventDefault" src/app.js

OUT
13:  <script type="module" src="src/app.js"></script>
21:      <form id="form" class="paste">
24:          <textarea id="numbers" name="numbers" rows="8" spellcheck="false" autocomplete="off"
src/checker.js:290:  const cin = new RegExp(String.raw`(?<![\p{L}\p{Nd}])` +
src/checker.js:297:  const llpin = /(?<![\p{L}\p{Nd}])\p{L}{3}[-\u2010-\u2015\u2212]?\p{Nd}{4}(?![\p{L}\p{Nd}])/gu;
32:form.addEventListener('submit', (event) => {
33:  event.preventDefault();
Bash See what Check does when the script fails
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 - <<'EOF'
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    page = b.new_page()
    # Pretend the script failed to load or parse, as it would on an older Safari.
    page.route("**/src/app.js", lambda route: route.fulfill(status=200, content_type="text/javascript", body="syntax error here ("))
    page.goto("http://localhost:8001/")
    page.fill("#numbers", "L17110MH1973PLC019786\nU62013MH2023PTC411571")
    page.click("button[type=submit]")
    page.wait_for_load_state()
    print("address bar after Check:", page.url)
    print("box after Check:", repr(page.input_value("#numbers")))
    page.click("#example")
    print("Try an example without the script:", repr(page.input_value("#numbers")[:30]))
    b.close()
EOF

OUT
address bar after Check: http://localhost:8001/?numbers=L17110MH1973PLC019786%0D%0AU62013MH2023PTC411571
box after Check: ''
Try an example without the script: ''
Shell cwd was reset to d:\cin-checker
```

Confirmed: if the script doesn't run, Check reloads the page, puts the whole list in the address bar, and empties the box. Next, a quick look at the accessibility details and what the download uses:

```text

Bash Read the download code and ARIA attributes
IN
sed -n 110,135p src/app.js; grep -n "aria-\|role=" src/app.js index.html | head -30

OUT
  for (const button of filters.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  for (const row of list.children) {
    row.hidden = filter !== 'all' && row.dataset.result !== filter;
  }
}

// Downloads every result, whatever the filter, as a CSV file for Excel (rule 20).
function download() {
  const file = new Blob([toCsv(results)], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'cin-check-results.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

async function copy(button) {
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = 'Copied';
    status.textContent = `Copied ${button.dataset.copy}`; // for screen readers
  } catch {
    button.textContent = 'Couldn\u2019t copy';
  }
src/app.js:102:  const open = head.getAttribute('aria-expanded') !== 'true';
src/app.js:104:  head.setAttribute('aria-expanded', String(open));
src/app.js:111:    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
src/app.js:167:      aria-pressed="${filter === 'all'}">${label} ${number(count)}</button>`;
src/app.js:196:    : `<button type="button" class="row-head" aria-expanded="${open}" aria-controls="body-${index}">
src/app.js:197:         ${headInside}<span class="chevron" aria-hidden="true"></span></button>`;
src/app.js:223:      `<li><span class="icon" aria-hidden="true">!</span>${esc(w)}</li>`).join('')}</ul>`);
src/app.js:238:  return `<ol class="split" aria-label="Parts of the ${r.kind}">${parts.map((part) => {
src/app.js:260:  return `<li><span class="icon" aria-hidden="true">\u00D7</span>${esc(text)}</li>`;
index.html:25:            autocapitalize="off" translate="no" aria-describedby="hint"
index.html:39:    <section id="results" class="results" aria-label="Results" hidden>
index.html:46:    <p id="status" class="visually-hidden" aria-live="polite"></p>
Bash Check CSV cells for indented lines and month-like LLPINs
IN
node --input-type=module -e "
import { checkList } from './src/checker.js';
import { toCsv } from './src/results.js';
const csv = toCsv(checkList(['  L17110MH1973PLC019786', '-L17110MH1973PLC019786', 'JUN-2023', 'Dec-2019'].join('\n')));
console.log(csv.split('\r\n').slice(1, 5).map((l) => l.split(',').slice(0, 4).join(',')).join('\n'));
"

OUT
"1","'  L17110MH1973PLC019786","L17110MH1973PLC019786","Valid format"
"2","'-L17110MH1973PLC019786","L17110MH1973PLC019786","Valid format"
"3","JUN-2023","JUN-2023","Valid format"
"4","Dec-2019","DEC-2019","Valid format"
```

While the 50,000-line WebKit run finishes, I'll update the project memory note.

```text

Read cin-checker-project.md
Edit cin-checker-project.md
Modified
Edit cin-checker-project.md
Modified
Bash Update the memory index line for the project
IN
cd "/c/Users/sarvesh raam/.claude/projects/d--cin-checker/memory" && sed -i 's/— FileSure take-home; static site, design matters; rules in docs\/, awaiting user sign-off/— FileSure take-home; static site, design matters; rules in docs\/; features frozen, not deployed/' MEMORY.md && cat MEMORY.md

OUT
- [CIN checker project](cin-checker-project.md) — FileSure take-home; static site, design matters; rules in docs/; features frozen, not deployed
- [Research: tag confidence](research-tag-confidence.md) — tag claims confirmed/conflict/unverified, show both sides, link sources
- [No co-author trailer](no-coauthor-trailer.md) — never add "Co-Authored-By: Claude" to cin-checker commits
- [Tool recommendation bias](tool-recommendation-bias.md) — rank by fit to user's criteria, flag that Claude isn't neutral on Anthropic tools, consider "none"
Shell cwd was reset to d:\cin-checker
Bash Run the tests and confirm the tree is clean
IN
npm test 2>&1 | tail -8 && git status --short && git log --oneline -7

OUT
ℹ tests 81
ℹ suites 0
ℹ pass 81
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 241.0612
36f1020 Put FileSure's CIN first in "Try an example"
9d1052d Suggest 1 for an L in a digit position
b320e88 Suggest LH for LA, and explain LTD in the type position
17403af Add a Download CSV button
30530bd Start rows closed when more than 20 need fixing
cc486a7 Cut very long lines short in the results
563e5ca Add a tab icon
Bash Check commit identity, trailers and what changed
IN
git log -6 --format='%h %an <%ae> | %cn <%ce>' && git log -6 --format=%B | grep -ci "co-authored" ; git diff --stat 563e5ca HEAD

OUT
36f1020 sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com>
9d1052d sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com>
b320e88 sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com>
17403af sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com>
30530bd sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com>
cc486a7 sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com>
0
 docs/test-cases.md    |  31 ++++++++++++-
 src/app.js            |  95 +++++++++++++--------------------------
 src/checker.js        |  13 ++++--
 src/results.js        | 121 ++++++++++++++++++++++++++++++++++++++++++++++++++
 src/style.css         |   6 +++
 tests/checker.test.js |  34 ++++++++++++++
 tests/results.test.js | 110 +++++++++++++++++++++++++++++++++++++++++++++
 7 files changed, 339 insertions(+), 71 deletions(-)
Bash Read the 50,000-line WebKit timing result
IN
cat "/c/Users/sarvesh raam/AppData/Local/Temp/claude/d5ea4b70feaaaba2/dcd9e61d-fcb4-444b-9c7c-85b0cdb40957/tasks/bbu6zj761.output"

OUT
(Bash completed with no output)
```

The 50,000-line iPhone (WebKit) run is still going after several minutes. The tests and commits are all checked, so I'm only waiting on that number before I write up the tester findings.

```text

Bash Wait for the 50,000-line WebKit timing to print
IN
f="/c/Users/sarvesh raam/AppData/Local/Temp/claude/d5ea4b70feaaaba2/dcd9e61d-fcb4-444b-9c7c-85b0cdb40957/tasks/bbu6zj761.output"; for i in $(seq 1 120); do [ -s "$f" ] && break; sleep 5; done; cat "$f"

OUT
3. webkit iPhone 15, 50,000 lines: Check to drawn 152.8 s

[exited with code 0]
Background command "Time 50,000 lines in WebKit at iPhone size" completed (exit code 0)
```

That run finished: 50,000 lines took 153 seconds to draw in WebKit at iPhone size, against 3 seconds in Chrome. Now I'll stop the port-8001 server I started. Your own server on 8000 stays running.

```text

TaskStop
IN
{
  "task_id": "bkszu42e0"
}
OUT
{"message":"Successfully stopped task: bkszu42e0 (sed 's/listen(8000/listen(8001/; s/localhost:8000/localhost:8001/' scripts/serve.js > \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\" && node \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\")","task_id":"bkszu42e0","task_type":"local_bash","command":"sed 's/listen(8000/listen(8001/; s/localhost:8000/localhost:8001/' scripts/serve.js > \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\" && node \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\""}
```

I've made the six changes as six separate commits and checked them on laptop and phone. Then I tried to break the page and found four problems worth fixing. I haven't fixed anything yet.

All 81 tests pass. The commits are under your git name and email, with no Co-Authored-By lines. Nothing is pushed or deployed, and the look hasn't changed.

```text

The six commits
Commit	Change
cc486a7	A very long line is cut to 60 characters with "…" in the result. A line with many numbers names only the first 3, then "and N more".
```

30530bd	If more than 20 rows need fixing, they start closed, each with its reason on one line.

17403af	A Download CSV button. Any cell that starts with = + - @ or a space gets a ' in front, so it can't run as a formula.

```text
b320e88	LA suggests LH. I searched our research for wrong codes: CG, UK, PVT, LTD and LLP are there, and LTD was the only one not handled yet. It now gets a note: "use PLC (public) or PTC (private)".
```

9d1052d	An L in a digit position suggests 1, the same way O suggests 0.

36f1020	FileSure's CIN U62013MH2023PTC411571 is the first line of "Try an example".

The display code went into a new file, src/results.js, so it can be tested on its own. docs/test-cases.md now has rules 18–20 and cases up to 79.

```text

Laptop and phone check, with 1, 20 and 1,000 numbers
```

I tested Chrome on a laptop (1366×768) and on a Pixel 7 screen, and Playwright's WebKit (the engine behind Safari) at iPhone 15 and iPhone SE sizes. Every run passed:

```text

no errors and no sideways scrolling
the CSV had one row per line
the "list has changed" line appeared after an edit
closed rows opened on tap
with 1,000 numbers, all 352 rows that needed fixing started closed, each reason on one line
```

Drawing 1,000 numbers took about 0.07 s on the laptop and up to 0.2 s at iPhone size.

```text

In one iPhone 15 screenshot the rows below row 1 looked blank. That came from the full-page screenshot: those rows weren't on screen yet, so they hadn't been drawn. When I scrolled, they drew normally, so it isn't a page bug. Screenshots are in C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\matrix.

What a tester would find
Worth fixing:

```

When the script can't run, Check puts the whole list in the address bar. It reloads the page with every number in the URL (so they end up in browser history and the host's logs), and the box empties. I confirmed this in Chrome by making the script fail. One way it can fail: the number search uses a regex feature (checker.js:290, 297) that, as far as I know, Safari only supports from 16.4 (2023). I didn't test an old iPhone, but on one the page would stop working completely.

A label plus spaces fails, the same kind of bug you found last round. These say "doesn't look like a CIN", but work without the label:

```text

LLPIN: AAA 1234
CIN: L17110 MH 1973 PLC 019786 (two spaces between parts)
CIN: L17110 - MH - 1973 - PLC - 019786
The hint under the box says "Spaces, dashes… are fine."

```

Download after editing gives the old list. The page shows the "list has changed" line, but the file has nothing to say it's out of date.

Very long lists freeze Safari. In WebKit at iPhone size, 10,000 lines took 2.9 s and 50,000 took 153 s, with the page frozen the whole time. Chrome took 0.5 s and 3.3 s. Checking alone takes 0.2 s, so the time goes into drawing the rows. Playwright's WebKit isn't a real iPhone, so real numbers may differ.

```text

Smaller:
```

5. Going from 20 to 21 rows that need fixing closes all 20 at once. That's what you asked for, but it feels abrupt.

6. Typo hints only work in digit positions. A 1 typed for an L (117110…, P1C) gets no hint, and neither do S for 5 or B for 8.

7. A spreadsheet header or empty-ish cell (CIN, N/A, -) counts as Invalid in the totals and the CSV.

```text
8. Two side effects of the "Aaa-1234" fix:

```

Registered under the Companies Act-2013 on its own line comes out as a valid LLPIN, ACT-2013.

In CIN: L17110… LLPIN: Aaa-1234, the LLPIN only shows in the notes.

A label stuck to the number (CINL17110MH1973PLC019786) gets "wrong number of characters" instead of being read as a label.

The CSV in Excel. I couldn't test this, since there's no Excel here.

The formula guard means a line starting with a space or dash shows a visible '.

Excel turns text like JUN-2023 into a date, and long all-digit text into 1.23E+19, even inside quotes. CINs are safe because they contain letters.

The CSV always has every row, whatever the filter. That's on purpose, but the button sits with the filters, so someone who picks "Invalid 268" may expect 268 rows.

Devanagari digits (१७११०) get "expected 5 digits", which is confusing because they are digits.

The example is now 9 lines, but the box shows 8, so the last line is hidden until you scroll.

Screen readers don't announce the "list has changed" line, and Ctrl+Enter doesn't run the check.

Every download has the same file name, and 1,000 rows is still about 74,000 px of scrolling with the rows closed.

```text
What held up:

```

HTML or script pasted into the box shows as plain text; nothing ran.

```text
A single 1 MB line is checked in 0.02 s.
A 50,000-line CSV (6.9 MB) builds in 0.1 s.
```

Numbers wrapped in brackets, quotes, a full stop or a spreadsheet row like 1,CIN,name all come out valid, with the extra text in the notes.

```text
Notes
```

Restart npm start. The copy running on port 8000 started before the icon was added, so it doesn't serve the icon properly. I tested on a copy on port 8001, which I've now stopped. I didn't touch yours.

LTD gets a note but no suggested fix, because it could be PLC or PTC.

LA isn't in our research. I suggest LH because that's Ladakh's code there. The research also has a 2026 company in Leh with JK, so suggesting only LH may not cover every case.

Your git email is different from your Claude account email. I raised this earlier; it's still your call.

---

## My prompt 4

```text
good finds. fix 1 to 4, leave the rest.

1. don't let the list go into the url if the script fails, and show a short
   message saying the page couldn't load.
2. make these work: "LLPIN: AAA 1234", and CINs with double spaces or " - "
   between parts after a label. for LLPIN only allow the space right after the
   word LLPIN, so "COMPANIES ACT 2013" doesn't become a number.
3. disable the csv button when the list has changed, until they check again.
4. for big lists show the first 500 rows with a "show more" button. counts,
   filters and csv should still cover everything.

also make the example 8 lines so it fits the box. remove one, but keep one of
each result.

add tests, one commit each, and check 4 in webkit with 10,000 lines. after this
we're done with features.
```

---

**Claude:**

I'll start by reading the page, the checker's number search, and the example list.

```text

Bash Read the page markup and app script
IN
cat -n index.html && cat -n src/app.js

OUT
     1	<!DOCTYPE html>
     2	<html lang="en">
     3	<head>
     4	  <meta charset="utf-8">
     5	  <meta name="viewport" content="width=device-width, initial-scale=1">
     6	  <title>CIN and LLPIN checker</title>
     7	  <meta name="description" content="Paste CINs or LLPINs, one per line. See which are valid and exactly which part is wrong.">
     8	  <meta name="theme-color" content="#ffffff">
     9	  <link rel="icon" href="icon.svg" type="image/svg+xml">
    10	  <link rel="preload" href="fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
    11	  <link rel="preload" href="fonts/GeistMono-Variable.woff2" as="font" type="font/woff2" crossorigin>
    12	  <link rel="stylesheet" href="src/style.css">
    13	  <script type="module" src="src/app.js"></script>
    14	</head>
    15	<body>
    16	  <main class="page">
    17	    <h1 class="title">CIN and LLPIN <span class="accent">checker</span></h1>
    18	    <p class="lede">Paste CINs or LLPINs, one per line. See which are valid and exactly which part is wrong.</p>
    19	
    20	    <div class="top">
    21	      <form id="form" class="paste">
    22	        <label for="numbers" class="label">Paste numbers</label>
    23	        <div class="paste-box">
    24	          <textarea id="numbers" name="numbers" rows="8" spellcheck="false" autocomplete="off"
    25	            autocapitalize="off" translate="no" aria-describedby="hint"
    26	            placeholder="L17110MH1973PLC019786&#10;AAA-1234&#10;…"></textarea>
    27	          <div class="paste-actions">
    28	            <button type="button" id="example" class="button secondary">Try an example</button>
    29	            <button type="submit" class="button primary">Check numbers</button>
    30	          </div>
    31	        </div>
    32	        <p id="hint" class="hint">One per line. Spaces, dashes and lowercase are fine.</p>
    33	      </form>
    34	
    35	      <!-- Before a check: a sample of what you'll see. After: the counts. Filled in by app.js. -->
    36	      <aside id="side" class="card side"></aside>
    37	    </div>
    38	
    39	    <section id="results" class="results" aria-label="Results" hidden>
    40	      <p id="stale" class="stale" hidden>The list has changed. Check again to update these results.</p>
    41	      <div id="filters" class="filters"></div>
    42	      <ol id="list" class="list"></ol>
    43	      <p class="valid-note">Valid format means the number is built correctly. It doesn't confirm that the company exists or that this is still its CIN. Details such as listed/unlisted, state and company type are read from the number itself and may be out of date, because a CIN changes when a company lists, converts or moves state. Check MCA's master data to be sure.</p>
    44	    </section>
    45	
    46	    <p id="status" class="visually-hidden" aria-live="polite"></p>
    47	  </main>
    48	
    49	  <footer class="footer">This is a take-home project, not an official FileSure page.</footer>
    50	</body>
    51	</html>
     1	// The page: reads the pasted list, runs the checker, shows the results.
     2	// All the checking happens in checker.js. This file only displays; the words it
     3	// shows for each result come from results.js.
     4	
     5	import { checkList, COMPANY_TYPES } from './checker.js';
     6	import {
     7	  RESULT_NAMES, shorten, notesOf, CIN_PARTS, LLPIN_PARTS, typeName, problemText,
     8	  openRowsAtStart, reasonOf, toCsv, EXAMPLE,
     9	} from './results.js';
    10	
    11	// ---------------------------------------------------------------------------
    12	// The page
    13	// ---------------------------------------------------------------------------
    14	
    15	const form = document.querySelector('#form');
    16	const textarea = document.querySelector('#numbers');
    17	const hint = document.querySelector('#hint');
    18	const side = document.querySelector('#side');
    19	const resultsSection = document.querySelector('#results');
    20	const filters = document.querySelector('#filters');
    21	const list = document.querySelector('#list');
    22	const status = document.querySelector('#status');
    23	const stale = document.querySelector('#stale');
    24	
    25	const HINT_TEXT = hint.textContent;
    26	let results = []; // the latest results, so a row's details can be drawn when it's opened
    27	let openProblems = true; // whether rows that need fixing start open (rule 19)
    28	let checkedText = ''; // the list as it was when it was last checked
    29	
    30	side.innerHTML = renderSample();
    31	
    32	form.addEventListener('submit', (event) => {
    33	  event.preventDefault();
    34	  check();
    35	});
    36	
    37	// Editing the list after a check keeps the old results, with a line saying they're out of date.
    38	textarea.addEventListener('input', () => {
    39	  stale.hidden = resultsSection.hidden || textarea.value === checkedText;
    40	});
    41	
    42	document.querySelector('#example').addEventListener('click', () => {
    43	  const ownList = textarea.value.trim() !== '' && textarea.value !== EXAMPLE;
    44	  if (ownList && !confirm('Replace your list with the example?')) return;
    45	  textarea.value = EXAMPLE;
    46	  check();
    47	});
    48	
    49	list.addEventListener('click', (event) => {
    50	  const copyButton = event.target.closest('[data-copy]');
    51	  if (copyButton) copy(copyButton);
    52	  const head = event.target.closest('button.row-head');
    53	  if (head) toggle(head.closest('.row'));
    54	});
    55	
    56	filters.addEventListener('click', (event) => {
    57	  const button = event.target.closest('[data-filter]');
    58	  if (button) showOnly(button.dataset.filter);
    59	  if (event.target.closest('[data-download]')) download();
    60	});
    61	
    62	// Checks the pasted list and shows the results.
    63	function check() {
    64	  checkedText = textarea.value;
    65	  stale.hidden = true;
    66	  results = checkList(checkedText);
    67	
    68	  if (results.length === 0) {
    69	    hint.textContent = 'Paste at least one CIN or LLPIN first.';
    70	    hint.classList.add('error');
    71	    resultsSection.hidden = true;
    72	    side.innerHTML = renderSample();
    73	    side.hidden = false;
    74	    textarea.focus();
    75	    return;
    76	  }
    77	  hint.textContent = HINT_TEXT;
    78	  hint.classList.remove('error');
    79	
    80	  const counts = { valid: 0, warning: 0, invalid: 0 };
    81	  for (const r of results) counts[r.result]++;
    82	
    83	  side.innerHTML = renderCounts(counts);
    84	  side.hidden = results.length === 1; // one number needs no counts
    85	  filters.innerHTML = (results.length > 1 ? renderFilters(counts) : '') +
    86	    '<button type="button" class="button small secondary download" data-download>Download CSV</button>';
    87	  openProblems = openRowsAtStart(results);
    88	  list.innerHTML = results.map((r, index) => renderRow(r, index)).join('');
    89	  resultsSection.hidden = false;
    90	  status.textContent = `${number(results.length)} checked: ${number(counts.valid)} valid format, ` +
    91	    `${number(counts.warning)} with a warning, ${number(counts.invalid)} invalid.`;
    92	
    93	  // On a phone the results start below the paste box, out of sight.
    94	  if (resultsSection.getBoundingClientRect().top > window.innerHeight) resultsSection.scrollIntoView();
    95	}
    96	
    97	// Opens or closes one row. A row's details are only drawn the first time it opens,
    98	// so a list of 1000 stays fast.
    99	function toggle(row) {
   100	  const head = row.querySelector('.row-head');
   101	  const body = row.querySelector('.row-body');
   102	  const open = head.getAttribute('aria-expanded') !== 'true';
   103	  if (open && body.innerHTML === '') body.innerHTML = renderBody(results[row.dataset.index]);
   104	  head.setAttribute('aria-expanded', String(open));
   105	  body.hidden = !open;
   106	}
   107	
   108	// Shows only the rows with one result ('valid', 'warning', 'invalid'), or 'all'.
   109	function showOnly(filter) {
   110	  for (const button of filters.querySelectorAll('[data-filter]')) {
   111	    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
   112	  }
   113	  for (const row of list.children) {
   114	    row.hidden = filter !== 'all' && row.dataset.result !== filter;
   115	  }
   116	}
   117	
   118	// Downloads every result, whatever the filter, as a CSV file for Excel (rule 20).
   119	function download() {
   120	  const file = new Blob([toCsv(results)], { type: 'text/csv;charset=utf-8' });
   121	  const link = document.createElement('a');
   122	  link.href = URL.createObjectURL(file);
   123	  link.download = 'cin-check-results.csv';
   124	  link.click();
   125	  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
   126	}
   127	
   128	async function copy(button) {
   129	  try {
   130	    await navigator.clipboard.writeText(button.dataset.copy);
   131	    button.textContent = 'Copied';
   132	    status.textContent = `Copied ${button.dataset.copy}`; // for screen readers
   133	  } catch {
   134	    button.textContent = 'Couldn\u2019t copy';
   135	  }
   136	  setTimeout(() => { button.textContent = 'Copy'; }, 2000);
   137	}
   138	
   139	// ---------------------------------------------------------------------------
   140	// Drawing (each function returns HTML; anything from the user goes through esc)
   141	// ---------------------------------------------------------------------------
   142	
   143	// Before any check: what a result looks like.
   144	function renderSample() {
   145	  const sample = checkList('L17110MH1973PLC019786')[0];
   146	  return `
   147	    <p class="eyebrow">What you'll see</p>
   148	    ${renderSplit(sample)}
   149	    <p class="note">Each part of the number gets its own box. If a part is wrong, its box turns red.</p>`;
   150	}
   151	
   152	function renderCounts(counts) {
   153	  const total = counts.valid + counts.warning + counts.invalid;
   154	  const line = (result) => `
   155	    <li class="count"><span class="dot dot-${result}"></span>
   156	      <span class="count-number">${number(counts[result])}</span>${RESULT_NAMES[result]}</li>`;
   157	  return `
   158	    <p class="eyebrow">${number(total)} checked</p>
   159	    <ul class="counts">${line('valid')}${line('warning')}${line('invalid')}</ul>`;
   160	}
   161	
   162	// Filter buttons, problems first. A result nobody has gets no button.
   163	function renderFilters(counts) {
   164	  const total = counts.valid + counts.warning + counts.invalid;
   165	  const button = (filter, label, count) => `
   166	    <button type="button" class="button small secondary" data-filter="${filter}"
   167	      aria-pressed="${filter === 'all'}">${label} ${number(count)}</button>`;
   168	  return `
   169	    <span class="filters-total">${number(total)} checked</span>
   170	    <span class="filters-label">Show:</span>
   171	    ${button('all', 'All', total)}
   172	    ${counts.invalid ? button('invalid', 'Invalid', counts.invalid) : ''}
   173	    ${counts.warning ? button('warning', 'Warning', counts.warning) : ''}
   174	    ${counts.valid ? button('valid', 'Valid', counts.valid) : ''}`;
   175	}
   176	
   177	// One row of the list. Rows that need attention start open, unless there are more
   178	// than 20 (rule 19); valid ones start closed. A closed row that needs attention shows
   179	// its reason in one line. A single result is always open and has nothing to click.
   180	function renderRow(r, index) {
   181	  const single = results.length === 1;
   182	  const open = single || (r.result !== 'valid' && openProblems);
   183	  const reason = !open && r.result !== 'valid' ? reasonOf(r) : '';
   184	  const headInside = `
   185	    <span class="row-line">${r.line}</span>
   186	    <span class="row-main">
   187	      <span class="row-number" translate="no">${esc(r.value || shorten(r.input.trim()))}</span>
   188	      ${summaryOf(r) ? `<span class="row-summary">${esc(summaryOf(r))}</span>` : ''}
   189	      ${reason ? `<span class="row-reason">${esc(reason)}</span>` : ''}
   190	      ${notesOf(r) ? `<span class="row-notes">${esc(notesOf(r))}</span>` : ''}
   191	    </span>
   192	    <span class="pill pill-${r.result}"><span class="dot"></span>${RESULT_NAMES[r.result]}</span>`;
   193	
   194	  const head = single
   195	    ? `<div class="row-head">${headInside}</div>`
   196	    : `<button type="button" class="row-head" aria-expanded="${open}" aria-controls="body-${index}">
   197	         ${headInside}<span class="chevron" aria-hidden="true"></span></button>`;
   198	
   199	  return `
   200	    <li class="row" data-index="${index}" data-result="${r.result}">
   201	      ${head}
   202	      <div class="row-body" id="body-${index}" ${open ? '' : 'hidden'}>${open ? renderBody(r) : ''}</div>
   203	    </li>`;
   204	}
   205	
   206	// What's inside an open row: the boxes, then what's wrong and how to fix it.
   207	function renderBody(r) {
   208	  const parts = [];
   209	  if (r.value) parts.push(renderSplit(r));
   210	  if (r.message) parts.push(`<p class="message">${esc(r.message)}</p>`);
   211	
   212	  if (r.problems.length) {
   213	    const showHints = r.suggestions.length === 0; // a full fix replaces the per-problem hints (rule 16)
   214	    parts.push(`<ul class="problems">${r.problems.map((p) => renderProblem(r, p, showHints)).join('')}</ul>`);
   215	  }
   216	  for (const suggestion of r.suggestions) {
   217	    parts.push(`
   218	      <p class="suggestion"><span>Did you mean <span class="mono" translate="no">${esc(suggestion)}</span>?</span>
   219	        <button type="button" class="button small secondary" data-copy="${esc(suggestion)}">Copy</button></p>`);
   220	  }
   221	  if (r.warnings.length) {
   222	    parts.push(`<ul class="warnings">${r.warnings.map((w) =>
   223	      `<li><span class="icon" aria-hidden="true">!</span>${esc(w)}</li>`).join('')}</ul>`);
   224	  }
   225	
   226	  const type = r.kind === 'CIN' && r.value ? r.value.slice(12, 15) : '';
   227	  if (COMPANY_TYPES[type]?.startsWith('Sources differ')) {
   228	    parts.push(`<p class="note">Sources differ on what ${type} means: ${esc(COMPANY_TYPES[type].replace('Sources differ: ', ''))}.</p>`);
   229	  }
   230	  if (r.details?.note) parts.push(`<p class="note">${esc(r.details.note)}</p>`);
   231	  return parts.join('');
   232	}
   233	
   234	// The number in boxes, one per part, with a label under each.
   235	// A part with a problem is red, and the exact wrong characters are marked.
   236	function renderSplit(r) {
   237	  const parts = r.kind === 'CIN' ? CIN_PARTS : LLPIN_PARTS;
   238	  return `<ol class="split" aria-label="Parts of the ${r.kind}">${parts.map((part) => {
   239	    const text = r.value.slice(part.start, part.end);
   240	    const problem = r.problems.find((p) => p.start >= part.start && p.end <= part.end);
   241	    const chars = [...text].map((char, i) => {
   242	      const position = part.start + i;
   243	      const wrong = problem && position >= problem.start && position < problem.end;
   244	      return wrong ? `<mark>${esc(char)}</mark>` : esc(char);
   245	    }).join('');
   246	    const meaning = problem ? 'Not valid' : part.meaning?.(text);
   247	    return `
   248	      <li class="part${problem ? ' bad' : ''}">
   249	        <span class="box" translate="no">${chars}</span>
   250	        <span class="part-name">${part.name}</span>
   251	        ${meaning ? `<span class="part-meaning">${esc(meaning)}</span>` : ''}
   252	      </li>`;
   253	  }).join('')}</ol>`;
   254	}
   255	
   256	// One problem: which part, what was found, what was expected, and any hint.
   257	function renderProblem(r, p, showHints) {
   258	  let text = problemText(r, p);
   259	  if (showHints && p.hints.length) text += ` Did you mean ${p.hints.map((h) => `\u201C${h}\u201D`).join(' or ')}?`;
   260	  return `<li><span class="icon" aria-hidden="true">\u00D7</span>${esc(text)}</li>`;
   261	}
   262	
   263	// The short line under a valid number, e.g. "Listed · Maharashtra · 1973 · Public limited company".
   264	function summaryOf(r) {
   265	  if (r.result === 'invalid') return '';
   266	  if (r.kind === 'LLPIN') return 'LLP';
   267	  const d = r.details;
   268	  return [d.listing, d.state, d.year, typeName(r.value.slice(12, 15), `${r.value.slice(12, 15)} (sources differ)`)].join(' \u00B7 ');
   269	}
   270	
   271	function esc(text) {
   272	  return String(text).replace(/[&<>"']/g, (c) =>
   273	    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
   274	}
   275	
   276	// Indian digit grouping: 1,000 and 1,00,000.
   277	function number(n) {
   278	  return n.toLocaleString('en-IN');
   279	}
Bash Read results.js and the start of checker.js
IN
cat -n src/results.js && sed -n 1,140p src/checker.js

OUT
     1	// The words the page shows for each result. They're kept apart from the page itself
     2	// (app.js) so they can be tested without a browser. All checking happens in checker.js.
     3	// Rule numbers refer to docs/test-cases.md, section "Rules".
     4	
     5	import { STATE_CODES, COMPANY_TYPES } from './checker.js';
     6	
     7	// "Try an example": FileSure's own CIN first, then one of each kind of result.
     8	export const EXAMPLE = [
     9	  'U62013MH2023PTC411571',
    10	  'L17110MH1973PLC019786',
    11	  'U72900CG2015PTC123456',
    12	  'AAA-1234',
    13	  'CIN \u2013 U62099ME2026PTC474086',
    14	  'L72900KA2015PTC123456',
    15	  'u72900ka2o15ptc123456',
    16	  '27ABCDE1234F1Z5',
    17	  'L17110MH1973PLC01978',
    18	].join('\n');
    19	
    20	// The three results (rule 1), as shown on the page and in the CSV.
    21	export const RESULT_NAMES = {
    22	  valid: 'Valid format',
    23	  warning: 'Valid format + warning',
    24	  invalid: 'Invalid',
    25	};
    26	
    27	// The boxes a number is split into. start/end are positions in the cleaned
    28	// number (0-based, end not included). meaning() gives the label under the box.
    29	export const CIN_PARTS = [
    30	  { name: 'Listing', start: 0, end: 1, meaning: (code) => (code === 'L' ? 'Listed' : 'Unlisted') },
    31	  { name: 'Industry code', start: 1, end: 6 },
    32	  { name: 'State', start: 6, end: 8, meaning: (code) => STATE_CODES[code] },
    33	  { name: 'Year', start: 8, end: 12 },
    34	  { name: 'Type', start: 12, end: 15, meaning: (code) => typeName(code, 'Sources differ, see below') },
    35	  { name: 'Reg. no.', start: 15, end: 21 },
    36	];
    37	export const LLPIN_PARTS = [ // position 4 is the hyphen
    38	  { name: 'Letters', start: 0, end: 3 },
    39	  { name: 'Digits', start: 4, end: 8 },
    40	];
    41	
    42	// A company type's name; for the three disputed codes, a short stand-in.
    43	export function typeName(code, ifDisputed) {
    44	  const name = COMPANY_TYPES[code];
    45	  return name.startsWith('Sources differ') ? ifDisputed : name;
    46	}
    47	
    48	// One problem in words: which part, what was found, what was expected (rule 14).
    49	export function problemText(r, p) {
    50	  const parts = r.kind === 'CIN' ? CIN_PARTS : LLPIN_PARTS;
    51	  const part = p.start === null ? null : parts.find((x) => p.start >= x.start && p.end <= x.end);
    52	  const text = part
    53	    ? `${part.name} (position${p.position.includes('\u2013') ? 's' : ''} ${p.position}): found \u201C${p.found}\u201D, expected ${p.expected}.`
    54	    : `Found ${p.found}, expected ${p.expected}.`;
    55	  return p.note ? `${text} ${p.note}` : text;
    56	}
    57	
    58	// Rows that need fixing start open, so their problems show at once. With more
    59	// than 20 of them, they start closed instead, each with its reason in one line (rule 19).
    60	export const OPEN_LIMIT = 20;
    61	
    62	export function openRowsAtStart(results) {
    63	  return results.filter((r) => r.result !== 'valid').length <= OPEN_LIMIT;
    64	}
    65	
    66	// Why a row needs fixing, for the one line under its number when it starts closed.
    67	export function reasonOf(r) {
    68	  if (r.message) return r.message;
    69	  if (r.problems.length > 1) return `${r.problems.length} problems. ${problemText(r, r.problems[0])}`;
    70	  if (r.problems.length === 1) return problemText(r, r.problems[0]);
    71	  if (r.warnings.length > 1) return `${r.warnings.length} warnings. ${r.warnings[0]}`;
    72	  return r.warnings[0] || '';
    73	}
    74	
    75	// Text from the user is cut to this many characters in the results, so one very
    76	// long line doesn't fill the screen (rule 18).
    77	export const SHOWN_LENGTH = 60;
    78	
    79	export function shorten(text, max = SHOWN_LENGTH) {
    80	  const chars = [...text]; // by character, so an emoji isn't cut in half
    81	  return chars.length > max ? chars.slice(0, max).join('') + '\u2026' : text;
    82	}
    83	
    84	// What was cleaned or ignored (rule 5), and repeats (rule 6). Shown even when the row is closed.
    85	export function notesOf(r) {
    86	  const notes = [];
    87	  if (r.ignored.length) notes.push(`Ignored: ${r.ignored.map((text) => `\u201C${shorten(text)}\u201D`).join(', ')}`);
    88	  if (r.cleaned.length) notes.push(`Cleaned: ${r.cleaned.join(', ')}`);
    89	  return [...notes, ...r.notes].join(' \u00B7 ');
    90	}
    91	
    92	// The CSV download (rule 20): one row per checked line, for Excel. Industry code and
    93	// registration number aren't columns of their own, because Excel drops leading zeros.
    94	const CSV_COLUMNS = ['Line', 'As pasted', 'Number', 'Result', 'Listing', 'State', 'Year',
    95	  'Company type', 'Problems or warnings', 'Suggested fix', 'Notes'];
    96	
    97	export function toCsv(results) {
    98	  const rows = results.map((r) => [
    99	    r.line,
   100	    r.input,
   101	    r.value || '',
   102	    RESULT_NAMES[r.result],
   103	    r.details?.listing || '',
   104	    r.details?.state || '',
   105	    r.details?.year || '',
   106	    r.kind === 'LLPIN' && r.details ? 'LLP' : r.details?.companyType || '',
   107	    [r.message, ...r.problems.map((p) => problemText(r, p)), ...r.warnings].filter(Boolean).join(' '),
   108	    r.suggestions.join(' or '),
   109	    notesOf(r),
   110	  ]);
   111	  // The BOM tells Excel the file is UTF-8, so "–" and "·" show correctly.
   112	  return '\uFEFF' + [CSV_COLUMNS, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n') + '\r\n';
   113	}
   114	
   115	// One cell, in double quotes. Text that starts like a formula (= + - @, or a space
   116	// or tab) gets a ' in front, so a spreadsheet shows it as text and never runs it.
   117	export function csvCell(value) {
   118	  let text = String(value);
   119	  if (/^[\s=+\-@\uFF1D\uFF0B\uFF0D\uFF20]/.test(text)) text = "'" + text;
   120	  return `"${text.replace(/"/g, '""')}"`;
   121	}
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
Bash Read the rest of the checker's line pipeline
IN
sed -n 140,330p src/checker.js

OUT
// What we take out between the parts of a number: spaces, dots, hyphens and dashes.
const SEPARATORS = /[\s.\-\u2010-\u2015\u2212]/g;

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
  // A CIN: its six parts (1, 5, 2, 4, 3 and 6 letters/digits), with at most one space, dot,
  // hyphen or dash between parts, as in "L17110-MH-1973-PLC-019786". Not touching other
  // letters or digits, and with at least one digit.
  const part = (n) => String.raw`[\p{L}\p{Nd}]{${n}}`;
  const cin = new RegExp(String.raw`(?<![\p{L}\p{Nd}])` +
    [1, 5, 2, 4, 3, 6].map(part).join(SEPARATORS.source + '?') +
    String.raw`(?![\p{L}\p{Nd}])`, 'gu');
  for (const match of text.matchAll(cin)) {
    if (/\p{Nd}/u.test(match[0])) found.push({ kind: 'CIN', raw: match[0], index: match.index });
  }
  // An LLPIN: 3 letters, an optional hyphen (or dash), 4 digits, not touching other letters or digits.
  const llpin = /(?<![\p{L}\p{Nd}])\p{L}{3}[-\u2010-\u2015\u2212]?\p{Nd}{4}(?![\p{L}\p{Nd}])/gu;
  for (const match of text.matchAll(llpin)) {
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
```

I've read the page and the checker. Next, the rules doc and the existing tests, so the new rules and case numbers fit in.

```text

Bash Outline the rules doc and its later cases
IN
grep -n "^#\|^[0-9]*\. \*\*\|^| 5[4-9]\|^| [6-7][0-9]" docs/test-cases.md | head -80; echo ---; sed -n 1,12p docs/test-cases.md

OUT
1:# Test cases for the CIN / LLPIN checker
5:## How to read the tables
15:## Rules
17:### Results and wording
```

19:1. \*\*Three results:\*\* Valid format, Valid format + warning, Invalid.

20:2. \*\*"Valid" means the format is right, nothing more.\*\* Each result shows details plainly ("Listed", "Maharashtra", …). This line appears once, under the results:

```text
22:3. **Warnings, and only these:**
28:### Reading a line
30:4. **How a line is read:**
```

38:5. \*\*Every cleaning step is reported:\*\* capitals, spaces, hyphens/dots/dashes inside a CIN, invisible characters, full-width characters, dashes (– —) in place of the LLPIN hyphen, a missing LLPIN hyphen, and ignored text. Only the number itself is cleaned: ignored text is shown exactly as pasted, dashes included.

39:6. \*\*Blank lines are skipped.\*\* A line that repeats an earlier one is checked normally and gets the note "Same as line N".

```text
41:### CIN checks
```

43:7. \*\*Length:\*\* 21 characters. If the length is wrong, report one problem ("found 20 characters; a CIN has 21") plus a guess at what it is. Don't run the position checks, because a missing character shifts everything after it.

44:8. \*\*Position 1:\*\* \`L\` (shown as "Listed") or \`U\` (shown as "Unlisted").

45:9. \*\*Positions 2–6:\*\* 5 digits, shown as digits with no industry name. \`99999\` is fine.

46:10. \*\*Positions 7–8:\*\* any of the 47 codes in \[cin-format.md section 2\](cin-format.md\#2-state-and-roc-codes), including old and alternate ones. Shown as the state name, with no "older code" label. \`TG\` and \`TS\` both show "Telangana". ROC codes show the state first:

58:11. \*\*Positions 9–12:\*\* 4 digits, from \*\*1850\*\* (the Joint Stock Companies Act) up to \*\*the current year\*\*. The current year comes from today's date \*\*in India time (IST)\*\*, read when the check runs. It is never a fixed number. \`9999\` is invalid, with the message "looks like a placeholder year that appears in some old records". No warning when the year and state code don't seem to match.

59:12. \*\*Positions 13–15:\*\* one of the 12 codes, shown as:

76:13. \*\*Positions 16–21:\*\* 6 digits. \`000000\` gets a warning.

77:14. \*\*Every problem is listed\*\*, each with its position, what was found and what was expected. Each part gets at most one problem: if position 15 isn't a letter, we don't also say "unknown type code". If the year isn't a number, its range isn't checked.

```text
79:### LLPIN
```

81:15. \*\*Format:\*\* 3 letters, a hyphen, 4 digits. Shown as "LLP", with the line "An LLPIN doesn't show the state, year, industry or type." Foreign LLPINs (FLLPINs) aren't told apart from LLPINs.

```text
83:### Typos
85:16. **Hints are given for:** O instead of 0, I or L instead of 1 (and the reverse for O and I, by position: 0 → O, 1 → I); lookalike letters from other alphabets; and these known wrong codes: `CG` → `CT`, `UK` → `UT` or `UR`, `LA` → `LH` (Ladakh), `PVT` → `PTC`, `LTD` in the type position (a note naming PLC and PTC, no suggested number), and `LLP` in the type position ("LLPs have an LLPIN, not a CIN"). A complete corrected number is offered only if it passes every check; otherwise only per-problem hints are shown. **Nothing is ever changed silently.**
87:### Other identifiers
```

89:17. \*\*GSTIN, PAN or FCRN\*\* → Invalid, and say what it is. For a PAN, also say who it belongs to, based on its 4th letter (\`C\` company, \`F\` firm, \`P\` individual, …). The GSTIN check character isn't verified.

```text
91:### The page
```

93:18. \*\*Long text is cut short.\*\* Text from the user shown in the results (a line with no number in it, or ignored text) is cut to 60 characters, ending with "…". A "two numbers" message names at most three numbers, then "and N more".

94:19. \*\*Big lists.\*\* Rows that need fixing (invalid, or valid with a warning) start open, and valid rows start closed. If more than 20 rows need fixing, they start closed too, each with its reason in one line under the number: the message, or the first problem or warning, with the count when there's more than one.

95:20. \*\*Download CSV.\*\* One row per checked line, in the order pasted, whatever the filter. Columns: Line, As pasted (the whole line, not cut short), Number, Result, Listing, State, Year, Company type, Problems or warnings, Suggested fix, Notes. Industry code and registration number aren't columns of their own, because Excel would drop their leading zeros. The file is UTF-8 with a byte-order mark, so Excel shows "–" and "·" correctly. \*\*Pasted text can't run as a formula:\*\* every cell is in double quotes, and a cell that starts with \`=\`, \`+\`, \`-\`, \`@\`, a space or a tab (or a full-width \`＝ ＋ － ＠\`) gets a \`'\` in front, so the spreadsheet shows it as text.

```text
99:## 1. Valid CINs and LLPINs
118:## 2. Year limits and today's date
129:## 3. Accepted after cleaning or ignoring text
148:## 4. Valid, with a warning
156:## 5. Invalid, with a suggested fix
170:## 6. Invalid
179:## 7. Other identifiers
187:## 8. Whole-line problems
194:## 9. Added after the first build
198:| 54 | `CIN – L17110MH1973PLC019786` (en dash after the label) | Valid format | Ignored: "CIN –". Nothing cleaned. Then the same as case 1. | Common on letterheads. The dash is in the ignored text, so it's shown exactly as pasted and not reported as cleaned. |
199:| 55 | `CIN: L17110MH1973PLC019786 Companies Act 2013` | Valid format | Ignored: "CIN:" and "Companies Act 2013". | "Act 2013" has a space in it, so it isn't read as the LLPIN ACT-2013, and there's no "two numbers" error. |
200:| 56 | `CIN: L17110MH1973PLC019786 Companies Act-2013` | Valid format | Ignored: "CIN:" and "Companies Act-2013". | "Act" mixes capitals and small letters and there's a CIN on the line, so "Act-2013" is ignored (rule 4.3). |
201:| 57 | `CIN: L17110MH1973PLC019786 LLPIN: ACP-2287` | Invalid | This line has two numbers (L17110MH1973PLC019786 and ACP-2287). Put each one on its own line. | Real LLPIN (Flip Store LLP). A real LLPIN next to a CIN is still two numbers. |
202:| 58 | `cin: l17110mh1973plc019786, llpin: acp-2287` | Invalid | This line has two numbers (l17110mh1973plc019786 and acp-2287). Put each one on its own line. | All small letters still count as an LLPIN. Only mixed letters, like "Act", are ignored next to another number. |
203:| 59 | `CIN: L17110MH1973PLC019786 COMPANIES ACT-2013` | Invalid | This line has two numbers (L17110MH1973PLC019786 and ACT-2013). Put each one on its own line. | **Known limit.** In capitals, ACT-2013 can't be told apart from a real LLPIN: real ones from 2025–26 run from ACP to ACX ([cin-format.md section 5](cin-format.md#5-llpin-llp-identification-number)). |
204:| 60 | `CIN: L17110-MH-1973-PLC-019786` | Valid format | Ignored: "CIN:". Cleaned: removed 4 hyphens. Then the same as case 1. | Case 23 with a label. A CIN inside a longer line may have a separator between its parts (rule 4.3). |
205:| 61 | `CIN: L17110 MH 1973 PLC 019786` | Valid format | Ignored: "CIN:". Cleaned: removed 4 spaces. Then the same as case 1. | Case 22 with a label. |
206:| 62 | `L17110 MH 1973 PLC 019786 U72900 PN 2012 FTC 145395` | Invalid | This line has two numbers (L17110 MH 1973 PLC 019786 and U72900 PN 2012 FTC 145395). Put each one on its own line. | Two real CINs split by spaces are still two numbers, not one long run. |
207:| 63 | `L17110-MH-1973-PLC-019786, AAA-1234` | Invalid | This line has two numbers (L17110-MH-1973-PLC-019786 and AAA-1234). Put each one on its own line. | Case 52 with hyphens in the CIN. |
208:| 64 | `CIN: L17110-MH-1973-PLC-0197866` | Invalid | This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234). | The last part has 7 digits. A separator is only allowed between parts, so no CIN is cut out of it (rule 4.3). The message could be more specific: compare case 46. |
209:| 65 | `LLPIN: Aaa-1234` | Valid format | LLP, `AAA-1234`. Ignored: "LLPIN:". Cleaned: changed to capital letters. | Mixed letters count as an LLPIN when there's no other number on the line (rule 4.3). Stopped working after case 56 was added. |
210:| 66 | `L17110MH1973PLC019786, AAA-1234, AAB-1234, AAC-1234, AAD-1234` | Invalid | This line has 5 numbers (L17110MH1973PLC019786, AAA-1234, AAB-1234 and 2 more). Put each one on its own line. | Made up. At most three numbers are named (rule 18). |
211:| 76 | `U15490LA2022PTC011306` | Invalid | Positions 7–8: found "LA", which isn't a state or ROC code. LA isn't an MCA code. For Ladakh, MCA uses LH. Suggested: `U15490LH2022PTC011306` | The real company has LH ([cin-format.md section 2](cin-format.md#2-state-and-roc-codes)). A 2026 Leh company has JK instead, but only LH is suggested. |
212:| 77 | `L17110MH1973LTD019786` | Invalid | Positions 13–15: found "LTD", which isn't a company type code. A limited company's code is PLC (public) or PTC (private). No suggestion. | Research: `PVT`, `LTD` and `LLP` aren't in any code list ([cin-format.md section 4](cin-format.md#4-company-type-codes-positions-1315)). Which one was meant isn't known, so no number is suggested. |
213:| 78 | `L17110MH1973PLC0L9786` | Invalid | Position 17: found "L", expected a digit. Did you mean "1"? Suggested: `L17110MH1973PLC019786` | L typed instead of 1, like case 36's O for 0. A small l works the same way, because the number is changed to capitals first. |
214:| 79 | `U62013MH2023PTC411571` | Valid format | Unlisted · Maharashtra · 2023 · Private limited company · industry 62013 · reg. no. 411571 | FileSure's own CIN. It's the first line of "Try an example". |
216:## 10. The page
222:| 67 | A line of 100 `x` characters | The row shows the first 60, then "…". | Rule 18. |
223:| 68 | `CIN: L17110MH1973PLC019786`, then a space and a 76-character address | Ignored: "CIN:" and the first 60 characters of the address, then "…". | Rule 18. |
224:| 69 | 20 invalid numbers, then 21 invalid numbers (plus any number of valid ones) | 20: they start open. 21: they start closed, each with a one-line reason. | Rule 19. Valid rows don't count towards the 20. |
225:| 70 | `U72900CG2015PTC123456` in a big list | State (positions 7–8): found "CG", expected an MCA state or ROC code, such as MH or DL. CG is the ISO code for Chhattisgarh; MCA uses CT. | The same words as in the open row, kept to one line. |
226:| 71 | `L1711OMH1973PLCO19786` in a big list | 2 problems. Industry code (position 6): found "O", expected a digit. | |
227:| 72 | `27ABCCD1234E1Z5` and `L72900KA2015PTC123456` in a big list | The GSTIN message; the "Listed (L) but a private company (PTC)…" warning. | A message or a warning is the reason when there's no problem. |
228:| 73 | `CIN: L17110MH1973PLC019786`, then Download CSV | A header row, then `"1","CIN: L17110MH1973PLC019786","L17110MH1973PLC019786","Valid format","Listed","Maharashtra","1973","Public limited company","","","Ignored: “CIN:”"` | Rule 20. |
229:| 74 | `=HYPERLINK("http://example.com","Click")` and lines starting with `+`, `-`, `@`, a tab, a space or `＝` | Each "As pasted" cell starts with `'`, and the quotes inside are doubled, so nothing runs as a formula. | Rule 20. CSV injection. |
230:| 75 | Any list | The file starts with a byte-order mark, lines end with CR LF, and a comma inside a cell doesn't start a new column. | Rule 20. What Excel expects. |
---
# Test cases for the CIN / LLPIN checker

```

This file has two parts: the agreed rules for the checker, and 79 test inputs with expected results worked out from those rules. All open questions were decided on 24 December 2026. Cases 54–79 were added after the first build. The research behind the rules is in \[cin-format.md\](cin-format.md).

```text

## How to read the tables

- **Result** is one of three values: **Valid format**, **Valid format + warning**, **Invalid**. Blank lines are skipped and get no result.
- **Positions** are counted from 1 in the cleaned number. In an LLPIN, positions 1–3 are letters, position 4 is the hyphen, and positions 5–8 are digits.
- **Real** means a CIN or LLPIN found during research (sources in [cin-format.md](cin-format.md)). **Made up** means invented for the test. A made-up number may or may not belong to a real company. That doesn't matter, because the checker only checks format.
- **`{Y}` means the current year** in India time when the test runs. `{Y+1}` is the year after. The example values in brackets assume today, 24 December 2026, so `{Y}` = 2026. **No test hard-codes a year as "the future".**
- For a valid CIN, "what the user sees" lists: listing · state · year · company type · industry code · registration number.
Bash Read rule 4, the page section and the tests
IN
sed -n 28,37p docs/test-cases.md; sed -n 194,197p docs/test-cases.md; sed -n 214,222p docs/test-cases.md; echo ---; grep -n "EXAMPLE\|#79\|9 lines\|test(" tests/results.test.js | head -40; echo ---; tail -40 tests/checker.test.js; grep -n "AAA 1234\|Act 2013\|ACT 2013" tests/*.js

OUT
### Reading a line

4. **How a line is read:**
   1. Normalise it: convert full-width characters to normal ones, remove invisible characters, trim the ends. Capitals and dashes are left alone here, so ignored text is shown exactly as pasted (rule 5).
   2. If the whole line, ignoring spaces, dots, hyphens and dashes (– —), is one CIN (21 letters/digits) or one LLPIN (3 letters + 4 digits), change it to capitals and check it.
   3. Otherwise, look for a CIN or LLPIN that stands on its own in the line, not touching other letters or digits. Here a CIN may have one space, dot, hyphen or dash between its six parts, as in "L17110-MH-1973-PLC-019786", but not inside a part. An LLPIN may have a hyphen, a dash or nothing between its letters and digits. Three letters that mix capitals and small letters, like "Act" in "Companies Act-2013", are ignored when there's another number on the line. Otherwise they count as an LLPIN, as in "LLPIN: Aaa-1234". If there is exactly one number, clean just that number as in step 2, check it and tell the user which text was ignored. **A run of 22 letters/digits is not a CIN, and no CIN is cut out of it.**
   4. If there are two or more CINs/LLPINs on the line, it's invalid ("two numbers on one line"). Other numbers on the line, such as a GSTIN on a letterhead, are just ignored text.
   5. If there are none, check whether the line is a GSTIN, PAN or FCRN (rule 17). Otherwise, report on the part that looks closest to a CIN or LLPIN (rule 7).

   Letters from other alphabets count as letters in steps 2–3. That way a Cyrillic "М" gets reported (rule 16) instead of splitting the number in two.
## 9. Added after the first build

| # | Input | Result | What the user sees | Notes |
|---|---|---|---|---|
| 79 | `U62013MH2023PTC411571` | Valid format | Unlisted · Maharashtra · 2023 · Private limited company · industry 62013 · reg. no. 411571 | FileSure's own CIN. It's the first line of "Try an example". |

## 10. The page

```

These are checked in \`tests/results.test.js\`, without a browser.

```text

| # | Input | What the user sees | Notes |
|---|---|---|---|
| 67 | A line of 100 `x` characters | The row shows the first 60, then "…". | Rule 18. |
---
8:  shorten, notesOf, SHOWN_LENGTH, openRowsAtStart, reasonOf, OPEN_LIMIT, toCsv, csvCell, EXAMPLE,
14:test('#67 a very long line is cut to 60 characters, then "…"', () => {
21:test('#67 cutting never splits an emoji in half', () => {
26:test('#68 long ignored text is cut in the notes', () => {
34:test('#69 rows that need fixing start open up to 20, closed from 21; valid rows don\'t count', () => {
44:test('#70 one problem: the reason is the same words as in the open row', () => {
50:test('#71 two problems: the count, then the first one', () => {
55:test('#72 no problems: the message, or the warning', () => {
65:test('#73 CSV: a header row, then one row per checked line', () => {
75:test('#74 CSV: pasted text can\'t run as a formula', () => {
88:test('#75 CSV: byte-order mark, CR LF line ends, commas stay inside their cell', () => {
96:test('#79 "Try an example" starts with FileSure\'s own CIN, and shows every kind of result', () => {
97:  const results = checkList(EXAMPLE);
---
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
tests/checker.test.js:510:test('#55 "Companies Act 2013" after the CIN is not a second number', () => {
tests/checker.test.js:511:  const r = checkLine('CIN: L17110MH1973PLC019786 Companies Act 2013');
tests/checker.test.js:513:  assert.deepEqual(r.ignored, ['CIN:', 'Companies Act 2013']);
Bash Read the example test and button styles
IN
sed -n 1,13p tests/results.test.js; sed -n 96,115p tests/results.test.js; grep -n "disabled\|\.button\b\|\.button {\|\.list {\|\.valid-note\|\.stale\|\.error\|\.hint" src/style.css

OUT
// Tests for src/results.js: the words the page shows for each result.
// Case numbers are from docs/test-cases.md, section 10.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkLine, checkList } from '../src/checker.js';
import {
  shorten, notesOf, SHOWN_LENGTH, openRowsAtStart, reasonOf, OPEN_LIMIT, toCsv, csvCell, EXAMPLE,
} from '../src/results.js';

// A pasted list of n copies of one line.
const repeated = (line, n) => Array(n).fill(line).join('\n');

test('#79 "Try an example" starts with FileSure\'s own CIN, and shows every kind of result', () => {
  const results = checkList(EXAMPLE);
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
126:.hint {
131:.hint.error { color: var(--invalid-text); }
135:.button {
147:.button.primary {
152:.button.primary:hover { background: var(--button-hover); }
153:.button.secondary {
159:.button.secondary:hover { background: var(--tint-hover); }
160:.button.small {
164:.button[aria-pressed="true"] {
268:.stale {
285:.list {
451:.valid-note {
467:  .paste-actions .button { flex: 1; }
Bash Read the button, list and note styles
IN
sed -n 120,175p src/style.css; sed -n 262,300p src/style.css; sed -n 445,470p src/style.css

OUT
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

/* ---- Results list -------------------------------------------------------- */

.results { margin-top: 32px; }

/* Shown when the list is edited after a check. */
.stale {
  margin: 0 0 12px;
  font: 500 12px/18px var(--sans);
  color: var(--warning-text);
}

.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}
.filters-total { display: none; } /* phones only: the card with the counts is hidden there */
.filters-label { color: var(--text-muted); }
.filters .download { margin-left: auto; } /* at the right end of the row */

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
```

I have what I need. Before writing anything, I'll check how the tests are run and whether the docs already describe the "list has changed" line.

```text

Bash Check the test script and docs mentions of the stale line
IN
cat package.json; grep -n "changed\|stale" docs/test-cases.md | head; ls tests

OUT
{
  "name": "cin-checker",
  "version": "0.1.0",
  "description": "Checks Indian CINs and LLPINs: format, decoded details and typo hints.",
  "type": "module",
  "private": true,
  "scripts": {
    "test": "node --test",
    "start": "node scripts/serve.js"
  }
}
85:16. **Hints are given for:** O instead of 0, I or L instead of 1 (and the reverse for O and I, by position: 0 → O, 1 → I); lookalike letters from other alphabets; and these known wrong codes: `CG` → `CT`, `UK` → `UT` or `UR`, `LA` → `LH` (Ladakh), `PVT` → `PTC`, `LTD` in the type position (a note naming PLC and PTC, no suggested number), and `LLP` in the type position ("LLPs have an LLPIN, not a CIN"). A complete corrected number is offered only if it passes every check; otherwise only per-problem hints are shown. **Nothing is ever changed silently.**
135:| 21 | `␣␣l17110mh1973plc019786␣␣` (␣ = a space) | Valid format | Cleaned: removed spaces at the start and end, changed to capital letters. Then the same as case 1. | |
140:| 26 | `aaa1234` | Valid format | LLP, `AAA-1234`. Cleaned: changed to capital letters, added the hyphen. | |
209:| 65 | `LLPIN: Aaa-1234` | Valid format | LLP, `AAA-1234`. Ignored: "LLPIN:". Cleaned: changed to capital letters. | Mixed letters count as an LLPIN when there's no other number on the line (rule 4.3). Stopped working after case 56 was added. |
213:| 78 | `L17110MH1973PLC0L9786` | Invalid | Position 17: found "L", expected a digit. Did you mean "1"? Suggested: `L17110MH1973PLC019786` | L typed instead of 1, like case 36's O for 0. A small l works the same way, because the number is changed to capitals first. |
checker.test.js
results.test.js
```

Starting fix 1. The box loses its name, so the browser has nothing to put in the address bar. A small inline check then shows the message and disables the buttons if the script didn't start.

```text

Edit index.html
Added 11 lines
Edit index.html
Modified
Edit app.js
Added 4 lines
```

The disabled buttons need a disabled look. I'll add one small rule next to the other button styles:

```text

Edit style.css
Added 4 lines
Write page.test.js
20 lines
Now rule 21 and case 80 in the docs:

Bash Add rule 21 and case 80 to the rules doc
IN
python - <<'EOF'
import pathlib
p = pathlib.Path("docs/test-cases.md")
s = p.read_text(encoding="utf-8")
def rep(old, new):
    global s
    assert s.count(old) == 1, old
    s = s.replace(old, new)
rep("and 79 test inputs", "and 80 test inputs")
rep("Cases 54–79 were added", "Cases 54–80 were added")
rule20_end = "so the spreadsheet shows it as text.\n"
rep(rule20_end, rule20_end + "21. **If the page can't run its script** (an old browser, or a file that didn't download), it says \"This page couldn’t load. Reload it, or try an up-to-date browser.\" under the box, and its buttons are turned off. The pasted list never goes into the address bar: the box has no name, so the browser has nothing to send.\n")
rep("These are checked in `tests/results.test.js`, without a browser.",
    "These are checked in `tests/results.test.js` and `tests/page.test.js`, without a browser. What can only be seen in a browser was checked by hand in Chrome and WebKit (the engine behind Safari).")
case75 = "| 75 | Any list | The file starts with a byte-order mark, lines end with CR LF, and a comma inside a cell doesn't start a new column. | Rule 20. What Excel expects. |\n"
rep(case75, case75 + "| 80 | The page's script fails to load (for example, an older iPhone that can't read it), then Check | The message under the box, and both buttons are off. The address bar stays the same, and the list stays in the box. | Rule 21. In a browser: checked by making app.js fail. With JavaScript turned off there's no message, but Check only adds \"?\" to the address. |\n")
p.write_text(s, encoding="utf-8")
EOF
git diff --stat

OUT
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
 docs/test-cases.md |  6 ++++--
 index.html         | 13 ++++++++++++-
 src/app.js         |  4 ++++
 src/style.css      |  4 ++++
 4 files changed, 24 insertions(+), 3 deletions(-)
```

Python on Windows may have written CRLF line ends, so I'll check the doc's line endings before going further:

```text

Bash Compare line endings of the doc on disk and in git
IN
file docs/test-cases.md; git show HEAD:docs/test-cases.md | file -; git config core.autocrlf; cat .gitattributes 2>/dev/null

OUT
Exit code 1
docs/test-cases.md: Unicode text, UTF-8 text, with very long lines (717), with CRLF line terminators
/dev/stdin: Unicode text, UTF-8 text, with very long lines (717)
true
```

The repo stores LF and git would convert on commit anyway, but I'll put the file back to LF so the working copy stays as it was:

```text

Bash Restore LF endings and run the tests
IN
sed -i 's/\r$//' docs/test-cases.md && file docs/test-cases.md && git diff --stat docs/test-cases.md && npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)"

OUT
docs/test-cases.md: Unicode text, UTF-8 text, with very long lines (717)
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
 docs/test-cases.md | 6 ++++--
 1 file changed, 4 insertions(+), 2 deletions(-)
ℹ tests 83
ℹ pass 83
ℹ fail 0
```

83 tests pass. Next I'll check fix 1 in Chrome and WebKit on a copy of the server on port 8001 (yours on 8000 stays as it is).

```text

Bash Run a copy of the preview server on port 8001
IN
node "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs"

OUT
Command running in background with ID: bx03ad3k2. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\bx03ad3k2.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Write check_fix1.py
97 lines
Bash Check fix 1 in Chrome and WebKit
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 check_fix1.py

OUT
Chrome laptop
  normal: 'One per line. Spaces, dashes and lowercase are fine.' disabled=[False, False] | Check -> 2 rows, url=http://localhost:8001/, errors=[]
  app.js won't parse: 'This page couldn’t load. Reload it, or try an up-to-date browser.' error=True disabled=[True, True] | after Check: url=http://localhost:8001/ box kept=True
  checker.js missing: 'This page couldn’t load. Reload it, or try an up-to-date browser.' error=True disabled=[True, True] | after Check: url=http://localhost:8001/ box kept=True
  app.js throws at start: 'This page couldn’t load. Reload it, or try an up-to-date browser.' error=True disabled=[True, True] | after Check: url=http://localhost:8001/ box kept=True
  slow app.js: while loading 'One per line. Spaces, dashes and lowercase are fine.' | loaded 'One per line. Spaces, dashes and lowercase are fine.' disabled=[False, False]
  JavaScript off: Check -> url=http://localhost:8001/?
WebKit iPhone 15
  normal: 'One per line. Spaces, dashes and lowercase are fine.' disabled=[False, False] | Check -> 2 rows, url=http://localhost:8001/, errors=[]
  app.js won't parse: 'This page couldn’t load. Reload it, or try an up-to-date browser.' error=True disabled=[True, True] | after Check: url=http://localhost:8001/ box kept=True
  checker.js missing: 'This page couldn’t load. Reload it, or try an up-to-date browser.' error=True disabled=[True, True] | after Check: url=http://localhost:8001/ box kept=True
  app.js throws at start: 'This page couldn’t load. Reload it, or try an up-to-date browser.' error=True disabled=[True, True] | after Check: url=http://localhost:8001/ box kept=True
  slow app.js: while loading 'One per line. Spaces, dashes and lowercase are fine.' | loaded 'One per line. Spaces, dashes and lowercase are fine.' disabled=[False, False]
  JavaScript off: Check -> url=http://localhost:8001/
Shell cwd was reset to d:\cin-checker
```

Fix 1 works in both browsers: the message shows, the buttons go off, the address bar stays the same, and nothing flashes while a slow script loads. Next, a screenshot to check how the message looks:

```text

Bash Screenshot the broken-script state on iPhone size
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 - <<'EOF'
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.webkit.launch()
    ctx = b.new_context(**p.devices["iPhone 15"])
    page = ctx.new_page()
    page.route("**/src/app.js", lambda r: r.fulfill(status=200, content_type="text/javascript", body="let x = ("))
    page.goto("http://localhost:8001/")
    page.fill("#numbers", "L17110MH1973PLC019786")
    page.screenshot(path="tester/fix1-iphone.png")
    b.close()
EOF

OUT
Shell cwd was reset to d:\cin-checker
Read fix1-iphone.png
```

The message sits under the box, in the same red as the "paste at least one" error. I'll commit fix 1 (no Co-Authored-By line, as you asked):

```text

Bash Commit fix 1
IN
git add index.html src/app.js src/style.css tests/page.test.js docs/test-cases.md && git commit -q -m "Keep the list out of the address bar when the script can't run

The box has no name, so a form sent without the script has nothing to put
in the URL. If app.js didn't start, the page says it couldn't load and turns
its buttons off. Rule 21, case 80." && git log -1 --format='%h %an <%ae>%n%B'

OUT
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/page.test.js', LF will be replaced by CRLF the next time Git touches it
1269309 sarvesh-raam <sarveshraam5@gmail.com>
Keep the list out of the address bar when the script can't run

The box has no name, so a form sent without the script has nothing to put
in the URL. If app.js didn't start, the page says it couldn't load and turns
its buttons off. Rule 21, case 80.
```

Fix 2 is next: CIN gaps will allow spaces plus at most one dot or dash, while LLPIN spacing only counts right after the word LLPIN.

```text
Edit checker.js
Added 4 lines
Edit checker.js
Added 4 lines
```

Now a quick run of the inputs you named, the near-misses, and long runs of spaces (to make sure the new patterns can't get slow):

```text

Bash Try fix 2 inputs, near-misses and long space runs
IN
node --input-type=module -e "
import { checkLine } from './src/checker.js';
const show = (line) => { const r = checkLine(line); console.log(JSON.stringify(line.slice(0, 50)).padEnd(52), r.result.padEnd(8), String(r.value).padEnd(22), (r.message || '').slice(0, 70), JSON.stringify(r.ignored), JSON.stringify(r.cleaned)); };
show('LLPIN: AAA 1234');
show('LLPIN AAA 1234');
show('llpin: aaa  1234');
show('LLPIN: AAA - 1234');
show('LLPIN: Aaa 1234');
show('CIN: L17110  MH  1973  PLC  019786');
show('CIN: L17110 - MH - 1973 - PLC - 019786');
show('CIN: L17110 -- MH 1973 PLC 019786');
show('COMPANIES ACT 2013');
show('Registered under the Companies Act 2013');
show('CIN: L17110MH1973PLC019786 Companies Act 2013');
show('Companies Act 2013, LLPIN: AAA 1234');
show('CIN: L17110 MH 1973 PLC 019786, LLPIN: AAA 1234');
show('Ref.2023 dated today');
show('Firm AAA 1234 registered');
show('CIN: L17110-MH-1973-PLC-0197866');
for (const [label, line] of [
  ['letter + 200k spaces', 'A' + ' '.repeat(200000) + 'x'],
  ['3 letters + 200k spaces', 'ABC' + ' '.repeat(200000) + '1'],
  ['LLPIN + spaces + AAA + spaces + 1234', 'LLPIN' + ' '.repeat(100000) + 'AAA' + ' '.repeat(100000) + '1234'],
  ['many short gaps', 'A 1 B 2 C 3 - '.repeat(20000)],
  ['spaced parts, 2k times', 'L 17110 - MH - 1973 - PLC - 01978 '.repeat(2000)],
]) { const t = performance.now(); const r = checkLine(line); console.log(label.padEnd(40), Math.round(performance.now() - t) + ' ms', r.result, (r.message || r.value || '').slice(0, 50)); }
"

OUT
"LLPIN: AAA 1234"                                    valid    AAA-1234                ["LLPIN:"] ["removed 1 space","added the hyphen"]
"LLPIN AAA 1234"                                     valid    AAA-1234                ["LLPIN"] ["removed 1 space","added the hyphen"]
"llpin: aaa  1234"                                   valid    AAA-1234                ["llpin:"] ["changed to capital letters","removed 2 spaces","added the hyphen"]
"LLPIN: AAA - 1234"                                  valid    AAA-1234                ["LLPIN:"] ["removed 2 spaces"]
"LLPIN: Aaa 1234"                                    valid    AAA-1234                ["LLPIN:"] ["changed to capital letters","removed 1 space","added the hyphen"]
"CIN: L17110  MH  1973  PLC  019786"                 valid    L17110MH1973PLC019786   ["CIN:"] ["removed 8 spaces"]
"CIN: L17110 - MH - 1973 - PLC - 019786"             valid    L17110MH1973PLC019786   ["CIN:"] ["removed 8 spaces","removed 4 hyphens"]
"CIN: L17110 -- MH 1973 PLC 019786"                  invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC01978 [] []
"COMPANIES ACT 2013"                                 invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC01978 [] []
"Registered under the Companies Act 2013"            invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC01978 [] []
"CIN: L17110MH1973PLC019786 Companies Act 2013"      valid    L17110MH1973PLC019786   ["CIN:","Companies Act 2013"] []
"Companies Act 2013, LLPIN: AAA 1234"                valid    AAA-1234                ["Companies Act 2013, LLPIN:"] ["removed 1 space","added the hyphen"]
"CIN: L17110 MH 1973 PLC 019786, LLPIN: AAA 1234"    invalid  null                   This line has two numbers (L17110 MH 1973 PLC 019786 and AAA 1234). Pu [] []
"Ref.2023 dated today"                               invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC01978 [] []
"Firm AAA 1234 registered"                           invalid  FIRMAAA1234REGISTERED   [] ["changed to capital letters","removed 3 spaces"]
"CIN: L17110-MH-1973-PLC-0197866"                    invalid  null                   This doesn't look like a CIN (21 characters, like L17110MH1973PLC01978 [] []
letter + 200k spaces                     8 ms invalid This doesn't look like a CIN (21 characters, like 
3 letters + 200k spaces                  6 ms invalid This doesn't look like a CIN (21 characters, like 
LLPIN + spaces + AAA + spaces + 1234     9 ms valid AAA-1234
many short gaps                          52 ms invalid This doesn't look like a CIN (21 characters, like 
spaced parts, 2k times                   4 ms invalid This doesn't look like a CIN (21 characters, like
```

All the edge cases behave correctly, and 200,000 spaces in a row still check in under 10 ms. The 21-character CIN count for "Firm AAA 1234 registered" predates this change, so I'll raise it at the end; next I'm looking at the existing test helpers.

```text
Bash Read the test helpers and case 55's test
IN
sed -n 1,40p tests/checker.test.js; sed -n 505,530p tests/checker.test.js

OUT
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
Bash Add tests for cases 81 to 85 and run them
IN
cat >> tests/checker.test.js <<'EOF'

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
EOF
npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)|^not ok|✖" | head -20

OUT
ℹ tests 88
ℹ pass 88
ℹ fail 0
```

88 tests pass. Now rule 4.3 and cases 81–85 in the doc, keeping LF line ends this time:

```text

Bash Update rule 4.3 and add cases 81 to 85
IN
python - <<'EOF'
p = "docs/test-cases.md"
s = open(p, encoding="utf-8", newline="").read()
def rep(old, new):
    global s
    assert s.count(old) == 1, old
    s = s.replace(old, new)
rep("and 80 test inputs", "and 85 test inputs")
rep("Cases 54–80 were added", "Cases 54–85 were added")
rep('Here a CIN may have one space, dot, hyphen or dash between its six parts, as in "L17110-MH-1973-PLC-019786", but not inside a part. An LLPIN may have a hyphen, a dash or nothing between its letters and digits.',
    'Here a CIN may have spaces between its six parts, with at most one dot, hyphen or dash among them, as in "L17110-MH-1973-PLC-019786" or "L17110 - MH - 1973 - PLC - 019786", but nothing inside a part. An LLPIN may have a hyphen, a dash or nothing between its letters and digits. Spaces count there only right after the word LLPIN, as in "LLPIN: AAA 1234", so that "Companies Act 2013" isn\'t read as an LLPIN.')
case79 = "| 79 | `U62013MH2023PTC411571` | Valid format | Unlisted · Maharashtra · 2023 · Private limited company · industry 62013 · reg. no. 411571 | FileSure's own CIN. It's the first line of \"Try an example\". |\n"
rep(case79, case79 +
"| 81 | `LLPIN: AAA 1234` | Valid format | LLP, `AAA-1234`. Ignored: \"LLPIN:\". Cleaned: removed 1 space, added the hyphen. | Case 26 with a label and a space. A space counts right after the word LLPIN (rule 4.3), also later in the line: `Registered under the Companies Act 2013, LLPIN: AAA 1234` gives the same. |\n"
"| 82 | `COMPANIES ACT 2013` | Invalid | This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234). | Not right after the word LLPIN, so the space doesn't count and there's no number in the line. The same for `Registered under the Companies Act 2013`. |\n"
"| 83 | `CIN: L17110␣␣MH␣␣1973␣␣PLC␣␣019786` (␣ = a space) | Valid format | Ignored: \"CIN:\". Cleaned: removed 8 spaces. Then the same as case 1. | Case 61 with two spaces between parts. Worked without the label, not with it. |\n"
"| 84 | `CIN: L17110 - MH - 1973 - PLC - 019786` | Valid format | Ignored: \"CIN:\". Cleaned: removed 8 spaces, removed 4 hyphens. Then the same as case 1. | Spaces and one hyphen between each part. |\n"
"| 85 | `CIN: L17110 - MH - 1973 - PLC - 019786, LLPIN: ACP 2287` | Invalid | This line has two numbers (L17110 - MH - 1973 - PLC - 019786 and ACP 2287). Put each one on its own line. | Real CIN and LLPIN, as in case 57. Written with spaces, they're still two numbers. |\n")
open(p, "w", encoding="utf-8", newline="").write(s)
EOF
file docs/test-cases.md; git diff --stat

OUT
docs/test-cases.md: Unicode text, UTF-8 text, with very long lines (915)
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
 docs/test-cases.md    |  9 +++++++--
 src/checker.js        | 20 ++++++++++++++------
 tests/checker.test.js | 42 ++++++++++++++++++++++++++++++++++++++++++
 3 files changed, 63 insertions(+), 8 deletions(-)
```

The test for case 82 also checks Firm ABC 1234, so I'll add that to the doc entry to keep the two matching:

```text

Bash Fix the doc note, rerun the tests and commit fix 2
IN
sed -i 's/The same for `Registered under the Companies Act 2013`. |/The same for `Registered under the Companies Act 2013` and `Firm ABC 1234`. |/' docs/test-cases.md && grep -c "Firm ABC 1234" docs/test-cases.md && npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)" && git add src/checker.js tests/checker.test.js docs/test-cases.md && git commit -q -m "Read spaced numbers after a label

A CIN inside a longer line may now have spaces between its parts, with at
most one dot, hyphen or dash among them: \"CIN: L17110 - MH - 1973 - PLC -
019786\" and double spaces both work, as they did without the label. An
LLPIN may have a space instead of the hyphen, but only right after the word
LLPIN, so \"Companies Act 2013\" is still not a number. Rule 4.3, cases
81-85." && git log -1 --format='%h %an <%ae>'

OUT
1
ℹ tests 88
ℹ pass 88
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/checker.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/checker.test.js', LF will be replaced by CRLF the next time Git touches it
4e1ae16 sarvesh-raam <sarveshraam5@gmail.com>
```

Fix 3: the CSV button turns off when the box no longer matches the checked list, and back on after the next check (the button is redrawn then).

```text

Edit app.js
Added 3 lines
Bash Add the CSV-off rule and case 86 to the doc
IN
python - <<'EOF'
p = "docs/test-cases.md"
s = open(p, encoding="utf-8", newline="").read()
def rep(old, new):
    global s
    assert s.count(old) == 1, old
    s = s.replace(old, new)
rep("and 85 test inputs", "and 86 test inputs")
rep("Cases 54–85 were added", "Cases 54–86 were added")
rep("so the spreadsheet shows it as text.\n21.", "so the spreadsheet shows it as text. **The file always matches the checked list:** when the list is edited after a check, the button is off until the next check.\n21.")
case80_start = "| 80 | The page's script fails to load"
i = s.index(case80_start); j = s.index("\n", i) + 1
s = s[:j] + "| 86 | Check a list, then edit it | The line \"The list has changed. Check again to update these results.\" shows, and Download CSV is off. Undo the edit, or check again: it's on again. | Rule 20. In a browser. |\n" + s[j:]
open(p, "w", encoding="utf-8", newline="").write(s)
EOF
grep -n "^| 8[06]" docs/test-cases.md | cut -c1-90

OUT
237:| 80 | The page's script fails to load (for example, an older iPhone that can't read i
238:| 86 | Check a list, then edit it | The line "The list has changed. Check again to upd
```

Checking fix 3 in Chrome and WebKit: check, edit, undo the edit, edit again, check again, then download.

```text

Write check_fix3.py
47 lines
Bash Check fix 3 in Chrome and WebKit
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 check_fix3.py

OUT
Exit code 1
Chrome laptop
  after Check                        CSV off=False 'list has changed' shown=False
  after adding a line                CSV off=True  'list has changed' shown=True
  clicking it anyway: 0 download(s)
  after deleting the line again      CSV off=True  'list has changed' shown=True
  after Check again                  CSV off=False 'list has changed' shown=False
  CSV: 3 rows for 3 lines; last: "3","U62013MH2023PTC411571","U62013MH202
WebKit iPhone 15
  after Check                        CSV off=False 'list has changed' shown=False
  after adding a line                CSV off=True  'list has changed' shown=True
  clicking it anyway: 0 download(s)
Traceback (most recent call last):
  File "C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\check_fix3.py", line 34, in <module>
    report(page, "after deleting the line again")
  File "C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\check_fix3.py", line 8, in report
    off = page.locator("[data-download]").is_disabled()
          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\sync_api\_generated.py", line 12525, in is_disabled
    self._sync(self._impl_obj.is_disabled(timeout=to_milliseconds(timeout)))
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_sync_base.py", line 111, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_locator.py", line 538, in is_disabled
    return await self._frame.is_disabled(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_frame.py", line 410, in is_disabled
    return await self._channel.send(
           ^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raa…
```

Both failures were caused by my script: the forced click on the disabled button pulled focus out of the box, so the Backspaces never landed. I'm putting focus back in the box and rerunning it.

```text
Bash Refocus the box in the script and rerun fix 3 checks
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python - <<'EOF'
import pathlib
f = pathlib.Path("check_fix3.py")
s = f.read_text(encoding="utf-8")
s = s.replace('''        for _ in range(len("\\nU62013MH2023PTC411571")):''', '''        page.focus("#numbers")
        page.keyboard.press("Control+End")
        for _ in range(len("\\nU62013MH2023PTC411571")):''')
s = s.replace('''        page.keyboard.type("x") if False else None\n''', "")
f.write_text(s, encoding="utf-8")
EOF
python -I -X utf8 check_fix3.py

OUT
Chrome laptop
  after Check                        CSV off=False 'list has changed' shown=False
  after adding a line                CSV off=True  'list has changed' shown=True
  clicking it anyway: 0 download(s)
  after deleting the line again      CSV off=False 'list has changed' shown=False
  after Check again                  CSV off=False 'list has changed' shown=False
  CSV: 3 rows for 3 lines; last: "3","U62013MH2023PTC411571","U62013MH202
WebKit iPhone 15
  after Check                        CSV off=False 'list has changed' shown=False
  after adding a line                CSV off=True  'list has changed' shown=True
  clicking it anyway: 0 download(s)
  after deleting the line again      CSV off=False 'list has changed' shown=False
  after Check again                  CSV off=False 'list has changed' shown=False
  CSV: 3 rows for 3 lines; last: "3","U62013MH2023PTC411571","U62013MH202
Shell cwd was reset to d:\cin-checker
Read fix3-off-webkit.png
```

The turned-off button looks faded, as intended. The pink tint is iPhone "sticky hover" from the tap just before, the same as on any button. I'll commit fix 3:

```text

Bash Run tests and commit fix 3
IN
npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)" && git add src/app.js docs/test-cases.md && git commit -q -m "Turn Download CSV off while the list has changed

```

The file would have the old results, so the button waits for the next check.

```text
Undoing the edit turns it back on. Rule 20, case 86." && git log -1 --format='%h %an <%ae>'

OUT
ℹ tests 88
ℹ pass 88
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
060e2a1 sarvesh-raam <sarveshraam5@gmail.com>
```

The rows will now be drawn in chunks of 500 with a "Show more" button, with filters applied to the full list first and row lookup switched to line numbers. I'm checking how hidden interacts with the button styles next.

```text
Bash Check how hidden elements are styled
IN
grep -n "hidden\]" src/style.css; grep -n "row-body" src/style.css | head -5

OUT
361:.row-body {
483:  .row-body { padding: 4px 4px 20px; }
```

Nothing hides elements globally, and .button sets display, so a plain hidden attribute wouldn't hide the button. I'll add one rule for that next to the button's own style. Now the code:

```text

Edit results.js
Added 9 lines
Edit index.html
Added 1 line
Edit style.css
Added 8 lines
```

Now app.js: the imports, the new state, check(), toggle() and showOnly(), plus the new showMore():

```text

Bash Draw the list 500 rows at a time in app.js
IN
python - <<'EOF'
p = "src/app.js"
s = open(p, encoding="utf-8", newline="").read()
def rep(old, new):
    global s
    assert s.count(old) == 1, old
    s = s.replace(old, new)

rep("""  openRowsAtStart, reasonOf, toCsv, EXAMPLE,
} from './results.js';""", """  openRowsAtStart, reasonOf, toCsv, EXAMPLE, ROWS_AT_A_TIME, resultsFor,
} from './results.js';""")

rep("""const stale = document.querySelector('#stale');
""", """const stale = document.querySelector('#stale');
const more = document.querySelector('#more');
""")

rep("""let results = []; // the latest results, so a row's details can be drawn when it's opened
""", """let results = []; // the latest results, so a row's details can be drawn when it's opened
let shown = []; // the results the filter shows; the list draws them 500 at a time (rule 22)
""")

rep("""  if (event.target.closest('[data-download]')) download();
});
""", """  if (event.target.closest('[data-download]')) download();
});

more.addEventListener('click', showMore);
""")

rep("""  openProblems = openRowsAtStart(results);
  list.innerHTML = results.map((r, index) => renderRow(r, index)).join('');
  resultsSection.hidden = false;""", """  openProblems = openRowsAtStart(results);
  showOnly('all');
  resultsSection.hidden = false;""")

rep("""function toggle(row) {
  const head = row.querySelector('.row-head');
  const body = row.querySelector('.row-body');
  const open = head.getAttribute('aria-expanded') !== 'true';
  if (open && body.innerHTML === '') body.innerHTML = renderBody(results[row.dataset.index]);""",
"""function toggle(row) {
  const head = row.querySelector('.row-head');
  const body = row.querySelector('.row-body');
  const open = head.getAttribute('aria-expanded') !== 'true';
  const r = results.find((x) => x.line === Number(row.dataset.line));
  if (open && body.innerHTML === '') body.innerHTML = renderBody(r);""")

rep("""// Shows only the rows with one result ('valid', 'warning', 'invalid'), or 'all'.
function showOnly(filter) {
  for (const button of filters.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  for (const row of list.children) {
    row.hidden = filter !== 'all' && row.dataset.result !== filter;
  }
}
```

""", """// Shows only the rows with one result ('valid', 'warning', 'invalid'), or 'all'.

```text
// The filter covers the whole list; then the first 500 of its rows are drawn (rule 22).
function showOnly(filter) {
  for (const button of filters.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  shown = resultsFor(results, filter);
  list.innerHTML = '';
  showMore();
}

// Draws the next 500 rows. The button under the list says how many are left.
function showMore() {
  const drawn = list.children.length;
  const next = shown.slice(drawn, drawn + ROWS_AT_A_TIME);
  list.insertAdjacentHTML('beforeend', next.map((r) => renderRow(r)).join(''));
  const left = shown.length - list.children.length;
  more.hidden = left === 0;
  more.textContent = `Show more (${number(left)} left)`;
  // After a click, keyboard users go on from the first new row, not from the button.
  if (drawn > 0) list.children[drawn].querySelector('.row-head').focus();
}
""")

rep("""function renderRow(r, index) {""", """function renderRow(r) {""")
rep("""    : `<button type="button" class="row-head" aria-expanded="${open}" aria-controls="body-${index}">""",
    """    : `<button type="button" class="row-head" aria-expanded="${open}" aria-controls="body-${r.line}">""")
rep("""    <li class="row" data-index="${index}" data-result="${r.result}">""", """    <li class="row" data-line="${r.line}" data-result="${r.result}">""")
rep("""      <div class="row-body" id="body-${index}" ${open ? '' : 'hidden'}>""", """      <div class="row-body" id="body-${r.line}" ${open ? '' : 'hidden'}>""")
open(p, "w", encoding="utf-8", newline="").write(s)
EOF
grep -n "index" src/app.js

OUT
69:// Without this, index.html says "This page couldn't load" (rule 21). Kept last, so an
```

I'll read the edited top of app.js to check the order (the pageReady line must stay last), and whether anything still uses data-result:

```text

Bash Check the setup order and data-result uses
IN
sed -n 56,75p src/app.js; grep -rn "data-result\|dataset.result" src/ tests/ scripts/ 2>/dev/null

OUT
  if (copyButton) copy(copyButton);
  const head = event.target.closest('button.row-head');
  if (head) toggle(head.closest('.row'));
});

filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) showOnly(button.dataset.filter);
  if (event.target.closest('[data-download]')) download();
});

more.addEventListener('click', showMore);

// Without this, index.html says "This page couldn't load" (rule 21). Kept last, so an
// error anywhere above also counts as not loaded.
window.pageReady = true;

// Checks the pasted list and shows the results.
function check() {
  checkedText = textarea.value;
src/app.js:225:    <li class="row" data-line="${r.line}" data-result="${r.result}">
data-result was only used by the old filter, so I'll remove it, then add the tests:

Bash Remove the unused attribute, add case 87's test, run tests
IN
sed -i 's/    <li class="row" data-line="${r.line}" data-result="${r.result}">/    <li class="row" data-line="${r.line}">/' src/app.js && grep -n 'class="row" data' src/app.js && python - <<'EOF'
p = "tests/results.test.js"
s = open(p, encoding="utf-8", newline="").read()
old = "  shorten, notesOf, SHOWN_LENGTH, openRowsAtStart, reasonOf, OPEN_LIMIT, toCsv, csvCell, EXAMPLE,\n"
assert s.count(old) == 1
s = s.replace(old, "  shorten, notesOf, SHOWN_LENGTH, openRowsAtStart, reasonOf, OPEN_LIMIT, toCsv, csvCell, EXAMPLE,\n  ROWS_AT_A_TIME, resultsFor,\n")
s += """
test('#87 a big list: 500 rows at a time; counts, filters and the CSV cover the whole list', () => {
  assert.equal(ROWS_AT_A_TIME, 500);
  // 1,200 lines: every third one invalid (CG), the rest valid.
  const lines = Array.from({ length: 1200 }, (_, i) =>
    `U62013${i % 3 === 0 ? 'CG' : 'MH'}2023PTC${String(i).padStart(6, '0')}`);
  const results = checkList(lines.join('\\n'));

  assert.equal(resultsFor(results, 'all').length, 1200);
  const invalid = resultsFor(results, 'invalid');
  assert.equal(invalid.length, 400);
  assert.ok(invalid.every((r) => r.result === 'invalid'));
  assert.equal(invalid.at(-1).line, 1198); // the filter reaches past the first 500 lines
  assert.equal(resultsFor(results, 'valid').length, 800);
  assert.equal(resultsFor(results, 'warning').length, 0);

  const csvRows = toCsv(results).trimEnd().split('\\r\\n');
  assert.equal(csvRows.length, 1 + 1200); // a header, then every line
});
"""
open(p, "w", encoding="utf-8", newline="").write(s)
EOF
npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)|✖" | head

OUT
225:    <li class="row" data-line="${r.line}">
ℹ tests 89
ℹ pass 89
ℹ fail 0
[This command modified 1 file you've previously read: src\app.js. Call Read before editing.]
```

89 tests pass. Now rule 22 and case 87 in the doc:

```text

Bash Add rule 22 and case 87 to the doc
IN
python - <<'EOF'
p = "docs/test-cases.md"
s = open(p, encoding="utf-8", newline="").read()
def rep(old, new):
    global s
    assert s.count(old) == 1, old
    s = s.replace(old, new)
rep("and 86 test inputs", "and 87 test inputs")
rep("Cases 54–86 were added", "Cases 54–87 were added")
i = s.index("21. **If the page can't run its script**"); j = s.index("\n", i) + 1
s = s[:j] + "22. **Very big lists are drawn 500 rows at a time.** Under the list, \"Show more (N left)\" draws the next 500. The counts, the filters and the CSV always cover the whole list: a filter picks its rows from the whole list, then shows the first 500 of them. Changing the filter puts the rows back as they started, open or closed.\n" + s[j:]
i = s.index("| 86 | Check a list, then edit it"); j = s.index("\n", i) + 1
s = s[:j] + "| 87 | 1,200 lines, every third one invalid | 500 rows, then \"Show more (700 left)\". The counts say 1,200 checked, 400 invalid. The Invalid filter shows all 400, from the whole list, with no Show more. The CSV has all 1,200 rows. | Rule 22. The drawing was checked in a browser, also with 10,000 lines in WebKit. |\n" + s[j:]
open(p, "w", encoding="utf-8", newline="").write(s)
EOF
grep -n "^22\. \|^| 87" docs/test-cases.md | cut -c1-80

OUT
97:22. **Very big lists are drawn 500 rows at a time.** Under the list, "Show mo
240:| 87 | 1,200 lines, every third one invalid | 500 rows, then "Show more (700
```

Next I'm running the browser check for fix 4 in Chrome and WebKit at 1,200 and 10,000 lines, covering timing, Show more, focus, filters, CSV, and opening rows past 500.

```text
Write check_fix4.py
97 lines
Bash Check fix 4 with 1,200 and 10,000 lines
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 check_fix4.py

OUT
Chrome laptop, 1,200 lines
  Check: 0.39 s, rows drawn {'count': 500, 'first': '1', 'last': '500'}, button 'Show more (700 left)' shown=True
  filters: ['All 1,200', 'Invalid 400', 'Warning 114', 'Valid 686']
  read aloud: '1,200 checked: 686 valid format, 114 with a warning, 400 invalid.'
  Show more: 0.08 s, rows {'count': 1000, 'first': '1', 'last': '1000'}, focus on row line 501, button 'Show more (200 left)'
  opened row 601: body mentions CG=True, expected CG=True
  Invalid filter: 0.08 s, rows {'count': 400, 'first': '1', 'last': '1198'}, all invalid=True, button 'Show more (0 left)' shown=False
  Warning filter: 0.05 s, rows {'count': 114, 'first': '8', 'last': '1191'}, shown=False
  all warnings drawn: 114 rows, button shown=False, focus line None
  CSV with the Warning filter on: 1,200 rows
  back to All: 0.04 s, rows {'count': 500, 'first': '1', 'last': '500'}, button 'Show more (700 left)', errors=[]
Chrome laptop, 10,000 lines
  Check: 0.25 s, rows drawn {'count': 500, 'first': '1', 'last': '500'}, button 'Show more (9,500 left)' shown=True
  filters: ['All 10,000', 'Invalid 3,334', 'Warning 952', 'Valid 5,714']
  read aloud: '10,000 checked: 5,714 valid format, 952 with a warning, 3,334 invalid.'
  Show more: 0.08 s, rows {'count': 1000, 'first': '1', 'last': '1000'}, focus on row line 501, button 'Show more (9,000 left)'
  opened row 601: body mentions CG=True, expected CG=True
  Invalid filter: 0.10 s, rows {'count': 500, 'first': '1', 'last': '1498'}, all invalid=True, button 'Show more (2,834 left)' shown=True
  Warning filter: 0.07 s, rows {'count': 500, 'first': '8', 'last': '5244'}, shown=True
  all warnings drawn: 952 rows, button shown=False, focus line 5258
  CSV with the Warning filter on: 10,000 rows
  back to All: 0.08 s, rows {'count': 500, 'first': '1', 'last': '500'}, button 'Show more (9,500 left)', errors=[]
WebKit iPhone 15, 1,200 lines
  Check: 0.29 s, rows drawn {'count': 500, 'first': '1', 'last': '500'}, button 'Show more (700 left)' shown=True
  filters: ['All 1,200', 'Invalid 400', 'Warning 114', 'Valid 686']
  read aloud: '1,200 checked: 686 valid format, 114 with a warning, 400 invalid.'
  Show more: 0.00 s, rows {'count': 1000, 'first': '1', 'last': '1000'}, focus on row line 501, button 'Show more (200 left)'
  opened row 601: body mentions CG=True, expected CG=True
  Invalid filter: 0.20 s, rows {'count': 400, 'first': '1', 'last': '1198'}, all invalid=True, button 'Show more (0 left)' shown=False
  Warning filter: 0.18 s, rows {'count': 114, 'first': '8', 'last': '1191'}, shown=False
  all warnings drawn: 114 rows, button shown=False, focus line None
  CSV with the Warning filter on: 1,200 rows
  back to All: 0.22 s, rows {'count': 500, 'first': '1', 'last': '500'}, button 'Show more (700 left)', errors=[]
WebKit iPhone 15, 10,000 lines
  Check: 0.38 s, rows drawn {'count': 500, 'first': '1', 'last': '500'}, button 'Show more (9,500 left)' shown=True
  filters: ['All 10,000', 'Invalid 3,334', 'Warning 952', 'Valid 5,714']
  read aloud: '10,000 checked: 5,714 valid format, 952 with a warning, 3,334 invalid.'
  Show more: 0.00 s, rows {'count': 1000, 'first': '1', 'last': '1000'}, focus on row line 501, button 'Show more (9,000 left)'
  opened row 601: body mentions CG=False, expected CG=True
  Invalid filter: 0.21 s, rows {'count': 500, 'first': '1', 'last': '1498'}, all invalid=True, button 'Show more (2,834 left)' shown=True
  Warning filter: 0.24 s, rows {'count': 500, 'first': '8', 'last': '5244'}, shown=True
  all warnings drawn: 952 rows, button shown=False, focus line 5258
  CSV with the Warning filter on: 10,000 rows
  back to All: 0.24 s, rows {'count': 500, 'first': '1', 'last': '500'}, button 'Show more (9,500 left)', errors=[]
Shell cwd was reset to d:\cin-checker
```

Checking 10,000 lines in WebKit now takes 0.38 s, down from 2.9 s, with filters and CSV covering the full list. Row 601 came back with empty details in WebKit, so I'm checking whether the page or my script is at fault.

```text
Bash Find out which row the WebKit click opened
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 - <<'EOF'
import importlib.util, sys
spec = importlib.util.spec_from_file_location("c4", "check_fix4.py")
src = open("check_fix4.py", encoding="utf-8").read().split("with sync_playwright() as p:")[0]
exec(src)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    for n in (1200, 10000):
        b = p.webkit.launch()
        page = b.new_context(**p.devices["iPhone 15"]).new_page()
        page.goto(URL)
        page.evaluate("t => { document.querySelector('#numbers').value = t; }", big(n))
        page.click("button[type=submit]")
        page.locator("#more").tap()
        settle(page)
        row = page.locator("#list > li").nth(600)
        row.locator(".row-head").click()
        settle(page)
        state = page.evaluate("""() => [...document.querySelectorAll('#list > li')]
            .filter(li => li.querySelector('.row-head')?.getAttribute('aria-expanded') === 'true')
            .map(li => li.dataset.line)""")
        print(n, "row 601 expanded:", row.locator(".row-head").get_attribute("aria-expanded"),
              "| open rows:", state[:10], "| row 601 body:", (row.locator(".row-body").text_content() or "")[:60])
        b.close()
EOF

OUT
1200 row 601 expanded: true | open rows: ['601'] | row 601 body: 
      
        U
        Listing
        Unlisted
      
  
10000 row 601 expanded: true | open rows: ['601'] | row 601 body: 
      
        U
        Listing
        Unlisted
Shell cwd was reset to d:\cin-checker
```

The right row opened (601, and only that one). My check for "CG" probably read the details before they were drawn. One more look, after waiting:

```text

Bash Read row 601's details in WebKit after they draw
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 - <<'EOF'
src = open("check_fix4.py", encoding="utf-8").read().split("with sync_playwright() as p:")[0]
exec(src)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.webkit.launch()
    page = b.new_context(**p.devices["iPhone 15"]).new_page()
    page.goto(URL)
    page.evaluate("t => { document.querySelector('#numbers').value = t; }", big(10000))
    page.click("button[type=submit]")
    page.locator("#more").tap()
    settle(page)
    row = page.locator("#list > li").nth(600)
    row.locator(".row-head").click()
    settle(page)
    body = " ".join(row.locator(".row-body").text_content().split())
    print("line", row.get_attribute("data-line"), "| state box text:", row.locator(".part").nth(2).locator(".box").text_content(), "|", body[-160:])
    b.close()
EOF

OUT
line 601 | state box text: CG | –8): found “CG”, expected an MCA state or ROC code, such as MH or DL. CG is the ISO code for Chhattisgarh; MCA uses CT. Did you mean U62013CT2023PTC000600? Copy
Shell cwd was reset to d:\cin-checker
```

Row 601 shows its own details (line 601 is U62013CG2023PTC000600, and the suggestion matches). The earlier miss was my script reading too early. Next, how the button looks on the phone:

```text

Read fix4-webkit.png
```

The button ended up just below the screenshot: rows that come into view get their real height and push it down. I'll scroll to it again after they settle:

```text

Bash Screenshot the Show more button on laptop and phone
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 - <<'EOF'
src = open("check_fix4.py", encoding="utf-8").read().split("with sync_playwright() as p:")[0]
exec(src)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    for name, launch, opts in [("chrome", lambda: p.chromium.launch(channel="chrome"), dict(viewport={"width": 1366, "height": 768})),
                               ("webkit", lambda: p.webkit.launch(), p.devices["iPhone 15"])]:
        b = launch()
        page = b.new_context(**opts).new_page()
        page.goto(URL)
        page.evaluate("t => { document.querySelector('#numbers').value = t; }", big(10000))
        page.click("button[type=submit]")
        for _ in range(3):
            page.evaluate("document.querySelector('#more').scrollIntoView({ block: 'center' })")
            page.wait_for_timeout(300)
        page.screenshot(path=rf"{SHOTS}\fix4-button-{name}.png")
        b.close()
EOF

OUT
Shell cwd was reset to d:\cin-checker
Read fix4-button-webkit.png
Read fix4-button-chrome.png
```

Both look right: the button is centred under row 500 in the existing button style, above the note. (The pink on the phone is again the emulator's leftover hover, not the page.) I'll commit fix 4:

```text

Bash Run tests and commit fix 4
IN
npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)" && git add index.html src/app.js src/results.js src/style.css tests/results.test.js docs/test-cases.md && git status --short && git commit -q -m "Draw big lists 500 rows at a time, with Show more

A filter picks its rows from the whole list, then the first 500 of them are
drawn; Show more draws the next 500 and moves focus to the first new row.
The counts and the CSV still cover every line. Rows are now known by their
line number. Rule 22, case 87." && git log -1 --format='%h %an <%ae>'

OUT
ℹ tests 89
ℹ pass 89
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/app.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/results.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/results.test.js', LF will be replaced by CRLF the next time Git touches it
M  docs/test-cases.md
M  index.html
M  src/app.js
M  src/results.js
M  src/style.css
M  tests/results.test.js
485347c sarvesh-raam <sarveshraam5@gmail.com>
```

Last, the example. First, what each of the 9 lines gives now, to pick the one to remove:

```text

Bash List the result of each example line
IN
node --input-type=module -e "
import { checkList } from './src/checker.js';
import { EXAMPLE } from './src/results.js';
for (const r of checkList(EXAMPLE)) console.log(r.line, r.input.padEnd(30), r.result.padEnd(8), (r.message || r.problems.map((p) => p.found).join(',') || r.warnings[0] || '').slice(0, 60));
"

OUT
1 U62013MH2023PTC411571          valid    
2 L17110MH1973PLC019786          valid    
3 U72900CG2015PTC123456          invalid  CG
4 AAA-1234                       valid    
5 CIN – U62099ME2026PTC474086    valid    
6 L72900KA2015PTC123456          warning  Listed (L) but a private company (PTC). Private companies ca
7 u72900ka2o15ptc123456          invalid  O
8 27ABCDE1234F1Z5                invalid  This looks like a GSTIN (GST registration number), not a CIN
9 L17110MH1973PLC01978           invalid  20 characters
```

Four lines are valid, so I'm removing line 2 (L17110MH1973PLC019786) since FileSure's CIN check already covers a plain valid CIN.

```text
Bash Make the example 8 lines and update its test and doc
IN
python - <<'EOF'
def edit(p, pairs):
    s = open(p, encoding="utf-8", newline="").read()
    for old, new in pairs:
        assert s.count(old) == 1, (p, old)
        s = s.replace(old, new)
    open(p, "w", encoding="utf-8", newline="").write(s)

edit("src/results.js", [
    ("""// "Try an example": FileSure's own CIN first, then one of each kind of result.
export const EXAMPLE = [
  'U62013MH2023PTC411571',
  'L17110MH1973PLC019786',
```

""", """// "Try an example": FileSure's own CIN first, then one of each kind of result.

```text
// 8 lines, so it fits the box without scrolling.
export const EXAMPLE = [
  'U62013MH2023PTC411571',
"""),
])
edit("tests/results.test.js", [
    ("""test('#79 "Try an example" starts with FileSure\\'s own CIN, and shows every kind of result', () => {
  const results = checkList(EXAMPLE);
""", """test('#79 #88 "Try an example": 8 lines, FileSure\\'s own CIN first, and every kind of result', () => {
  const results = checkList(EXAMPLE);
  assert.equal(results.length, 8); // the box shows 8 lines
"""),
])
edit("docs/test-cases.md", [
    ("and 87 test inputs", "and 88 test inputs"),
    ("Cases 54–87 were added", "Cases 54–88 were added"),
])
p = "docs/test-cases.md"
s = open(p, encoding="utf-8", newline="").read()
i = s.index("| 87 | 1,200 lines"); j = s.index("\n", i) + 1
s = s[:j] + "| 88 | Try an example | 8 lines, which fit the 8-line box with no scrolling. FileSure's CIN first (case 79), and at least one Valid format, one Valid format + warning and one Invalid. | Was 9 lines, so the last one was hidden. |\n" + s[j:]
open(p, "w", encoding="utf-8", newline="").write(s)
EOF
npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)|✖"; git diff --stat

OUT
ℹ tests 89
ℹ pass 89
ℹ fail 0
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/results.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/results.test.js', LF will be replaced by CRLF the next time Git touches it
 docs/test-cases.md    | 3 ++-
 src/results.js        | 2 +-
 tests/results.test.js | 3 ++-
 3 files changed, 5 insertions(+), 3 deletions(-)
```

89 tests pass. Now in the browser: does the example fit the box on laptop and phone? And a final sanity run, since fix 4 changed how rows are drawn: 1 number, 20 to fix, 21 to fix, and opening a row.

```text

Write check_final.py
41 lines
Bash Check the example fit and small-list behaviour on four devices
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 check_final.py

OUT
Chrome laptop: example box scroll/visible 224/224 -> fits=True; 8 rows; results ['Invalid', 'Valid format', 'Valid format + warning']; Show more shown=False
  1 number: rows 1, open 1, row head is a button: False
  20 to fix (+5 valid): open 20, one-line reasons 0
  21 to fix (+5 valid): open 0, one-line reasons 21
  open row 4: expanded=true, details drawn=True; filter Valid -> 5 rows; errors=[]
Chrome Pixel 7: example box scroll/visible 224/224 -> fits=True; 8 rows; results ['Invalid', 'Valid format', 'Valid format + warning']; Show more shown=False
  1 number: rows 1, open 1, row head is a button: False
  20 to fix (+5 valid): open 20, one-line reasons 0
  21 to fix (+5 valid): open 0, one-line reasons 21
  open row 4: expanded=true, details drawn=True; filter Valid -> 5 rows; errors=[]
WebKit iPhone 15: example box scroll/visible 224/224 -> fits=True; 8 rows; results ['Invalid', 'Valid format', 'Valid format + warning']; Show more shown=False
  1 number: rows 1, open 1, row head is a button: False
  20 to fix (+5 valid): open 20, one-line reasons 0
  21 to fix (+5 valid): open 0, one-line reasons 21
  open row 4: expanded=true, details drawn=True; filter Valid -> 5 rows; errors=[]
WebKit iPhone SE: example box scroll/visible 248/224 -> fits=False; 8 rows; results ['Invalid', 'Valid format', 'Valid format + warning']; Show more shown=False
  1 number: rows 1, open 1, row head is a button: False
  20 to fix (+5 valid): open 20, one-line reasons 0
  21 to fix (+5 valid): open 0, one-line reasons 21
  open row 4: expanded=true, details drawn=True; filter Valid -> 5 rows; errors=[]
Shell cwd was reset to d:\cin-checker
```

The example renders fine on laptop, Pixel 7 and iPhone 15, but one line wraps on "iPhone SE" and needs scrolling. I'll check whether Playwright's "iPhone SE" is the 320 px first-gen model, and test the current SE's 375 px width too.

```text
Bash Check the example on 320 and 375 px wide iPhones
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 - <<'EOF'
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    print("Playwright 'iPhone SE':", p.devices["iPhone SE"]["viewport"], "| SE 3rd gen listed:", [k for k in p.devices if k.startswith("iPhone SE")])
    b = p.webkit.launch()
    for name in [k for k in p.devices if k.startswith("iPhone SE")] + ["iPhone 12 Mini"]:
        if name not in p.devices: continue
        page = b.new_context(**p.devices[name]).new_page()
        page.goto("http://localhost:8001/")
        page.click("#example")
        box = page.evaluate("(() => { const t = document.querySelector('#numbers'); return [t.scrollHeight, t.clientHeight, t.clientWidth]; })()")
        print(f"  {name} {p.devices[name]['viewport']}: scroll/visible {box[0]}/{box[1]}, box {box[2]} px wide -> fits={box[0] <= box[1]}")
        page.context.close()
    b.close()
EOF

OUT
Playwright 'iPhone SE': {'width': 320, 'height': 568} | SE 3rd gen listed: ['iPhone SE', 'iPhone SE landscape', 'iPhone SE (3rd gen)', 'iPhone SE (3rd gen) landscape']
  iPhone SE {'width': 320, 'height': 568}: scroll/visible 248/224, box 286 px wide -> fits=False
  iPhone SE landscape {'width': 568, 'height': 320}: scroll/visible 224/224, box 534 px wide -> fits=True
  iPhone SE (3rd gen) {'width': 375, 'height': 667}: scroll/visible 224/224, box 341 px wide -> fits=True
  iPhone SE (3rd gen) landscape {'width': 667, 'height': 375}: scroll/visible 392/224, box 189 px wide -> fits=False
  iPhone 12 Mini {'width': 375, 'height': 629}: scroll/visible 224/224, box 341 px wide -> fits=True
Shell cwd was reset to d:\cin-checker
```

The 375 px SE and the 12 mini both fit fine, and only the 320 px SE wraps a line, though that model can't run the page anyway. The sideways SE (667×375) shows a box only 189 px wide, so I'm looking into that next.

```text
Bash Screenshot the sideways SE and check the layout breakpoint
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 - <<'EOF'
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.webkit.launch()
    page = b.new_context(**p.devices["iPhone SE (3rd gen) landscape"]).new_page()
    page.goto("http://localhost:8001/")
    page.click("#example")
    page.evaluate("scrollTo(0, 0)")
    page.screenshot(path="tester/se-landscape.png")
    b.close()
EOF
cd /d/cin-checker && git stash list | head -2; git show 36f1020:src/style.css | grep -n "max-width: 640px\|grid-template-columns" | head

OUT
71:  max-width: 640px;
79:  grid-template-columns: minmax(0, 1fr) minmax(0, 364px);
299:  grid-template-columns: 40px minmax(0, 1fr) auto 16px;
433:  grid-template-columns: 16px minmax(0, 1fr);
460:@media (max-width: 640px) {
472:    grid-template-columns: 28px minmax(0, 1fr) 16px;
483:    grid-template-columns: repeat(3, minmax(0, 1fr));
Read se-landscape.png
```

A layout problem from before this round makes the paste box too narrow on screens 641–900 px wide, so I'm reporting it rather than changing it, and I'll commit the example change next.

```text
Bash Commit the example change and check the new commits
IN
git add src/results.js tests/results.test.js docs/test-cases.md && git commit -q -m "Make the example 8 lines, so it fits the box

L17110MH1973PLC019786 is left out: FileSure's CIN is already the plain valid
CIN. Valid, warning and invalid results are all still there. Case 88." && git status --short && git log -6 --format='%h %an <%ae> %s' && git log -6 --format=%B | grep -ci "co-authored"

OUT
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/results.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/results.test.js', LF will be replaced by CRLF the next time Git touches it
12a6fed sarvesh-raam <sarveshraam5@gmail.com> Make the example 8 lines, so it fits the box
485347c sarvesh-raam <sarveshraam5@gmail.com> Draw big lists 500 rows at a time, with Show more
060e2a1 sarvesh-raam <sarveshraam5@gmail.com> Turn Download CSV off while the list has changed
4e1ae16 sarvesh-raam <sarveshraam5@gmail.com> Read spaced numbers after a label
1269309 sarvesh-raam <sarveshraam5@gmail.com> Keep the list out of the address bar when the script can't run
36f1020 sarvesh-raam <sarveshraam5@gmail.com> Put FileSure's CIN first in "Try an example"
0
```

All five are committed under your name, with no Co-Authored-By lines. I'll stop my port-8001 server (yours on 8000 stays) and update the project note:

```text

TaskStop
IN
{
  "task_id": "bx03ad3k2"
}
OUT
{"message":"Successfully stopped task: bx03ad3k2 (node \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\")","task_id":"bx03ad3k2","task_type":"local_bash","command":"node \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\""}
Edit cin-checker-project.md
Added 6 lines
Edit cin-checker-project.md
Modified
```

I've fixed 1 to 4 and cut the example to 8 lines, with one commit each. I checked the big list with 10,000 lines in WebKit at iPhone size: Check takes 0.38 s, down from 2.9 s. All 89 tests pass. Nothing is pushed or deployed, and there are no Co-Authored-By lines.

```text

Commit	What changed
```

1269309	Script fails: the box no longer has a name, so the browser has nothing to put in the address bar. If the script doesn't start, a few lines in index.html show "This page couldn't load. Reload it, or try an up-to-date browser." under the box and turn both buttons off.

4e1ae16	Spaced numbers after a label: CIN: L17110 MH 1973… and CIN: L17110 - MH - 1973 - PLC - 019786 are valid now. Between CIN parts the page now allows spaces with at most one dot or dash. LLPIN: AAA 1234 works, but a space only counts right after the word LLPIN, so COMPANIES ACT 2013 is still not a number. Two real numbers on one line, written with spaces, are still two numbers.

060e2a1	CSV off when the list changes: the button turns off as soon as you edit the list, and back on when you check again or undo the edit.

485347c	Big lists: the first 500 rows show, then "Show more (9,500 left)". The counts and the CSV cover every line. A filter picks from the whole list: "Invalid" shows the first 500 invalid rows, wherever they are. After Show more, keyboard focus moves to the first new row.

12a6fed	Example is 8 lines: I removed L17110MH1973PLC019786, because FileSure's CIN already covers "a plain valid CIN". Valid, warning and invalid are all still there, and it fits the box.

Rules 21 and 22 and cases 80–88 are in docs/test-cases.md.

```text

How each fix was checked:

Fix 2 and the example: proper tests.
```

Fix 4: a test covers the filters and the CSV; I checked the drawing in the browser.

Fix 1: the tests only check index.html's text (the box has no name, the message is there). I checked the real behaviour in Chrome and WebKit by making the script fail three ways: it won't parse, a file is missing, it errors at start. Each time the message showed, the buttons went off, the address bar stayed the same and the list stayed in the box. A slow script doesn't flash the message.

Fix 3: no automated test, because the tests run without a browser. I checked it by hand in Chrome and WebKit.

```text
10,000 lines:

Check	Show more	Changing the filter
WebKit (iPhone 15)	0.38 s	instant	about 0.2 s
Chrome (laptop)	0.25 s	0.08 s	0.1 s
```

Opening row 601 showed its own details. The 1-number, 20-to-fix and 21-to-fix lists behave as before on laptop, Pixel 7 and iPhone.

```text

Two changes you'll notice:

```

Changing the filter puts the rows back the way they started, so any row you opened by hand closes again.

With JavaScript turned off completely, no message shows. Check just reloads the page, and the list still doesn't go into the address bar.

Found while testing, not fixed (these were already there before this round):

Phone turned sideways: between 641 and about 900 px wide, the two-column layout leaves the paste box about 190 px wide, so even a plain CIN wraps.

Smallest iPhone: on the first iPhone SE (320 px wide), one example line wraps. That phone stops at iOS 15, so it can't run the page anyway.

Words read as a CIN: Firm AAA 1234 registered comes out as a 21-character CIN, because the whole-line step removes every space.

If the server you started with npm start was running before the tab icon was added, restart it so the icon shows.

---

## My prompt 5

```text
tested it, everything works. one last fix: when the phone is turned sideways
the paste box gets squeezed. put everything in one column there, but keep the
counts visible. commit it. leave the other two.

now write a short README for the filesure team. keep it simple, one page max:
what it does, leave a place for the live link
how to run it and the tests
where the rules and sources are
why plain js and no backend. the numbers never leave the browser
i left out filesure's header and footer on purpose, their site would add its own
known limits: COMPANIES ACT-2013 in capitals counts as a number, and valid only means the format is right

built with claude code, chats are in the ai-chats folder

show me before you commit the readme.
```

---

**Claude:**

I'll start with the layout fix. First, how the top section is laid out now, and whether docs/style.md records the breakpoints (the CSS says every value comes from there):

```text

Bash Read the top layout styles and the style note's breakpoints
IN
sed -n 60,100p src/style.css; grep -n "640\|breakpoint\|phone\|Phone" docs/style.md | head -20; sed -n 468,500p src/style.css

OUT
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
```

40:- \*\*Title:\*\* 32px, weight 600, line height 1.1, letter spacing −1.2px (−0.8px on phones), \`\#192839\`, with the last words in \`\#a860b9\` ("…status, free.").

41:- \*\*Intro:\*\* 16px, line height 1.55, \`\#545454\`, max 640px wide.

49:- \*\*Content:\*\* max 1200px wide. Padding is 48px top and 32px sides; on phones (≤ 640px), 24px and 16px.

55:- \*\*Primary:\*\* \`\#864d94\` background, white text, 14px weight 600, 40px tall, 24px side padding (16px on phones), 6px corners. Hover \`\#72417e\` \*\*\[ours\]\*\*; disabled at 70% opacity.

62:- \*\*Search box:\*\* a white card with a 1px \`\#d1d5db\` border, 14px corners and the card shadow. On focus, the border turns \`\#a860b9\` with a 3px \`\#fbebff\` ring. The field is 56px tall (48px on phones), with 16px text and a \`\#6b6e78\` placeholder. The Search button sits inside it on the right.

71:- \*\*Phones:\*\* their tables rearrange into stacked rows instead of scrolling sideways. \*\*\[unsure\]\*\* of the exact width for each table.

```text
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

The base layout places the box and card side by side, with phones switching to one column at 640 px and hiding the card. I'm checking the style note so the new width gets recorded there too.

```text
Bash Read the style note's layout lines and the card style
IN
sed -n 44,52p docs/style.md; grep -n "\.side\b\|\.side {" src/style.css; grep -n "^\.side" -A6 src/style.css | head -12

OUT
- **Case:** headings are in sentence case. FileSure's buttons are mixed ("Book a demo", "Get Started"); we use sentence case. **[ours]**

## Spacing and shape

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 40, 48px.
- **Content:** max 1200px wide. Padding is 48px top and 32px sides; on phones (≤ 640px), 24px and 16px.
- **Corners:** buttons 6px, fields 10px, cards 14px, pills fully round.
- **Cards:** white, 1px `#e5e7eb` border, 14px corners, 16px padding, shadow `0 2px 20px rgba(0,0,0,.04)`.

426:.side .split { margin-top: 12px; }
476:  .side { display: none; }
426:.side .split { margin-top: 12px; }
427-
428-/* ---- Problems, fixes, warnings ------------------------------------------- */
429-
430-.message { margin: 0 0 8px; color: var(--text-primary); overflow-wrap: anywhere; }
431-
432-.problems,
```

Now the change: one media query for widths up to 900 px, placed before the phone block so phones still hide the card.

```text

Edit style.css
Added 9 lines
Edit style.md
Added 1 line
```

Now checking it on sideways phones, a small tablet, and the sizes that shouldn't change (laptop, portrait phones), on my port-8001 server again:

```text

Bash Run a copy of the preview server on port 8001
IN
node "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs"

OUT
Command running in background with ID: b3ot735pc. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\b3ot735pc.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Write check_sideways.py
56 lines
Bash Check the one-column layout on sideways phones and other sizes
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 check_sideways.py

OUT
WebKit iPhone SE (3rd gen) landscape (667x375)
  before check: box 601px, card shown=True under box=True, sideways scroll=False
  after example: fits=True, card shown=True ('8 checked 3Valid format 1Valid format + warning 4Invalid'), filters 'Show: All 8 Invalid 4 Warning 1 Valid 3 Download CSV', errors=[]
WebKit iPhone 15 landscape (734x343)
  before check: box 668px, card shown=True under box=True, sideways scroll=False
  after example: fits=True, card shown=True ('8 checked 3Valid format 1Valid format + warning 4Invalid'), filters 'Show: All 8 Invalid 4 Warning 1 Valid 3 Download CSV', errors=[]
WebKit iPhone 15 Pro Max landscape (814x380)
  before check: box 748px, card shown=True under box=True, sideways scroll=False
  after example: fits=True, card shown=True ('8 checked 3Valid format 1Valid format + warning 4Invalid'), filters 'Show: All 8 Invalid 4 Warning 1 Valid 3 Download CSV', errors=[]
Chrome Pixel 7 landscape (863x360)
  before check: box 797px, card shown=True under box=True, sideways scroll=False
  after example: fits=True, card shown=True ('8 checked 3Valid format 1Valid format + warning 4Invalid'), filters 'Show: All 8 Invalid 4 Warning 1 Valid 3 Download CSV', errors=[]
WebKit iPad Mini (768x1024)
  before check: box 702px, card shown=True under box=True, sideways scroll=False
  after example: fits=True, card shown=True ('8 checked 3Valid format 1Valid format + warning 4Invalid'), filters 'Show: All 8 Invalid 4 Warning 1 Valid 3 Download CSV', errors=[]
Chrome 901px window (901x768)
  before check: box 423px, card shown=True under box=False, sideways scroll=False
  after example: fits=True, card shown=True ('8 checked 3Valid format 1Valid format + warning 4Invalid'), filters 'Show: All 8 Invalid 4 Warning 1 Valid 3 Download CSV', errors=[]
Chrome 1366px window (1366x768)
  before check: box 786px, card shown=True under box=False, sideways scroll=False
  after example: fits=True, card shown=True ('8 checked 3Valid format 1Valid format + warning 4Invalid'), filters 'Show: All 8 Invalid 4 Warning 1 Valid 3 Download CSV', errors=[]
WebKit iPhone 15 (393x659)
  before check: box 359px, card shown=False under box=False, sideways scroll=False
  after example: fits=True, card shown=False ('8 checked 3Valid format 1Valid format + warning 4Invalid'), filters '8 checked All 8 Invalid 4 Warning 1 Valid 3 Download CSV', errors=[]
WebKit iPhone SE (3rd gen) (375x667)
  before check: box 341px, card shown=False under box=False, sideways scroll=False
  after example: fits=True, card shown=False ('8 checked 3Valid format 1Valid format + warning 4Invalid'), filters '8 checked All 8 Invalid 4 Warning 1 Valid 3 Download CSV', errors=[]
Shell cwd was reset to d:\cin-checker
```

Every sideways phone and the iPad Mini now get a single column with the counts card under the box, so the example fits without scrolling. Laptops and portrait phones are unchanged, and I'm moving on to the screenshots next.

```text
Read sideways-iPhone15-start.png
Read sideways-iPhone15-counts.png
```

The box now spans the full width and the card sits under it. Next, what a sideways phone shows right after Check:

```text

Read sideways-iPhone15-checked.png
```

After Check the page scrolls to the results, as before. The filter buttons carry the counts there, and the counts card sits just above. I'll commit the layout fix:

```text

Bash Commit the layout fix and look for the ai-chats folder
IN
npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)" && git add src/style.css docs/style.md && git commit -q -m "Use one column up to 900px wide

On a phone turned sideways the paste box was squeezed next to the card,
so a CIN wrapped. Up to 900px the card now goes under the box, so the
counts stay visible. Phones (640px and below) are unchanged." && git log -1 --format='%h %an <%ae> %s'; ls; ls ai-chats 2>/dev/null | head; node --version

OUT
ℹ tests 89
ℹ pass 89
ℹ fail 0
warning: in the working copy of 'docs/style.md', LF will be replaced by CRLF the next time Git touches it
cd8b78a sarvesh-raam <sarveshraam5@gmail.com> Use one column up to 900px wide
docs
fonts
icon.svg
index.html
package.json
scripts
src
tests
v24.14.1
```

The layout fix is committed as cd8b78a, and I'm now checking the README's facts: the missing ai-chats folder, the docs, the server port, and the Node version (v24).

```text
Bash Check the docs, server port and case counts
IN
ls docs scripts fonts; grep -n "8000\|listen" scripts/serve.js | head -5; head -5 docs/cin-format.md; grep -c "^| [0-9]" docs/test-cases.md; grep -c "^[0-9]*\. \*\*" docs/test-cases.md

OUT
docs:
cin-format.md
style.md
test-cases.md

fonts:
Geist-Variable.woff2
GeistMono-Variable.woff2
OFL.txt

scripts:
serve.js
```

1:// Local preview only: \`npm start\`, then open http://localhost:8000.

```text
28:}).listen(8000, 'localhost', () => console.log('Preview at http://localhost:8000'));
# CIN and LLPIN format: research notes

```

Research for the CIN / LLPIN checker, done on 24 December 2026. This file has no code. It is the input for writing the validation rules.

```text

**Terms used below**
88
22
```

There's no ai-chats folder yet, so I'll point to it in the README and remind you to add it. Next I'm checking what happens if someone double-clicks index.html instead of running the server.

```text
Bash Check what opening index.html from disk shows
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 - <<'EOF'
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    for name, b in [("Chrome", p.chromium.launch(channel="chrome")), ("Firefox", None), ("WebKit", p.webkit.launch())]:
        if b is None:
            try:
                b = p.firefox.launch()
            except Exception as e:
                print("Firefox: not installed"); continue
        page = b.new_page()
        page.goto("file:///D:/cin-checker/index.html")
        page.wait_for_timeout(500)
        print(f"{name}: {page.text_content('#hint')!r}")
        b.close()
EOF

OUT
Chrome: 'This page couldn’t load. Reload it, or try an up-to-date browser.'
Firefox: not installed
WebKit: 'This page couldn’t load. Reload it, or try an up-to-date browser.'
Shell cwd was reset to d:\cin-checker
```

Confirmed: opening index.html straight from disk shows "This page couldn't load" in Chrome and WebKit, because browsers won't load the scripts from a file. The README needs to say so. Writing it now:

```text

Write README.md
40 lines
```

Before showing it, one claim to check: whether docs/cin-format.md really gives a source for every claim, or marks some as unverified.

```text

Bash Check how the research doc marks its claims
IN
grep -o "\*\*\[[a-z ]*\]\*\*\|\[unverified\]\|\[confirmed\]\|\[conflict\]\|\[unsure\]" docs/cin-format.md | sort | uniq -c; sed -n 5,14p docs/cin-format.md

OUT
      1 **[confirmed]**
      1 **[conflict]**
      1 **[unverified]**
     27 [confirmed]
     10 [conflict]
     15 [unverified]
**Terms used below**

- **MCA**: Ministry of Corporate Affairs, the government body that registers companies and LLPs.
- **ROC**: Registrar of Companies, MCA's regional offices. The ROC issues the CIN.
- **NIC**: National Industrial Classification, India's list of industry codes.
- **LLP**: limited liability partnership.

## How to read this

Every claim has one of these tags:
```

15 claims are marked unverified and 10 conflicting, so "a source for each claim" overstates it. I'll correct that line:

```text

Edit README.md
Modified
Bash Count the README's length and confirm it is uncommitted
IN
wc -l -w README.md && git status --short

OUT
  40  387 README.md
?? README.md
TaskStop
IN
{
  "task_id": "b3ot735pc"
}
OUT
{"message":"Successfully stopped task: b3ot735pc (node \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\")","task_id":"b3ot735pc","task_type":"local_bash","command":"node \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\""}
```

Written for: the FileSure team opening the repo for the first time.

The sideways-phone fix is committed as cd8b78a. The README is written but not committed, so you can read it first.

```text

Sideways phone fix
```

Up to 900 px wide, the page now uses one column, with the counts card under the paste box. That covers every sideways phone I tried, from the iPhone SE to the Pixel 7, and the iPad Mini. In all of them the box is now 600–800 px wide (it was about 190), and the example fits without scrolling. After Check, the filter buttons show the counts, and the card sits just above them. Laptops and portrait phones are unchanged. The new width is recorded in docs/style.md. All 89 tests pass.

```text

README for review
It's 40 lines, so it fits on one page:


# CIN and LLPIN checker

```

A take-home project for FileSure. Paste CINs or LLPINs, one per line, and see which are valid and exactly which part is wrong. Common typos get a suggested fix, and the results can be filtered and downloaded as a CSV for Excel.

```text

**Live page:** _link to come_

## Run it

```

You need Node.js (tested with v24). There is nothing to install.

````text

```
npm start    # preview at http://localhost:8000
npm test     # runs the tests in tests/
```

````

Open the page through a server, as above. Opening \`index.html\` straight from disk shows "This page couldn't load", because browsers don't load the page's scripts from a file. Any static host works, with no build step.

```text

## Where things are

- [`docs/test-cases.md`](docs/test-cases.md): the 22 rules the checker follows, and 88 test cases with their expected results. Every behaviour traces back to a numbered rule.
- [`docs/cin-format.md`](docs/cin-format.md): the research behind the rules, with sources. Each claim is marked confirmed, conflicting or unverified.
- [`docs/style.md`](docs/style.md): how the page matches filesure.in's look.
- `src/checker.js` holds the checking logic, with no page code. `src/results.js` holds the words shown for each result and the CSV. `src/app.js` draws the page.

## Why plain JavaScript and no backend

```

A CIN check only reads the number's format, so all of it can run in the browser. \*\*The numbers never leave the browser:\*\* nothing is sent to a server or stored. With no framework, build step or dependencies, the page runs on any static host, and the code can be read from top to bottom.

```text

## FileSure's header and footer

```

I left them out on purpose. The page is meant to sit inside filesure.in, which would add its own. The one footer line only says that this is a take-home project, not an official FileSure page.

```text

## Known limits

- **"Valid format" only means the format is right.** It doesn't confirm that the company exists or that this is still its CIN. MCA's master data is the place to check that.
- **"COMPANIES ACT-2013" in capitals counts as a number.** ACT-2013 looks exactly like a real LLPIN, so a line with a CIN and "COMPANIES ACT-2013" is reported as having two numbers. Written as "Companies Act-2013", it's ignored.

## How it was built

```

Built with Claude Code. The chats are in the \[\`ai-chats\`\](ai-chats) folder.

```text
Two things I added that you didn't list:

```

Opening index.html from disk shows the error. I tried it in Chrome and WebKit: double-clicking index.html shows "This page couldn't load". Reviewers are likely to try that, so the README tells them to use npm start.

Not every research claim has a source. My first draft said each claim had one, but 15 are marked unverified and 10 conflicting, so the README says that instead.

```text
Before you commit it
```

There's no ai-chats folder yet. The README links to it, so the link won't work until you add your chats.

One mistake of mine from the last round: the turned-off buttons are at 50% opacity, but docs/style.md says disabled buttons are at 70%. It's a one-number change in src/style.css.

Should I change the turned-off buttons to 70% opacity, and commit that and the README as separate commits?

---

## My prompt 6

```text
yes to both, separate commits.



then put it on my github as a public repo called cin-checker and host it on
github pages. before you push, check there's nothing private in the files or
old commits. ask me if you need me to sign in.

when it's live, open the real link and check the fonts, icon, checker and csv
work there too, also on phone size. then add the link to the readme.

i'll add the ai-chats folder at the end.
```

---

**Claude:**

I'll do the two commits first, then check the files and history before anything is pushed.

```text

Bash Show repo state, opacity lines and tracked files
IN
git status --short && git log --oneline | head -5 && grep -n "opacity" src/style.css && grep -n "70%" docs/style.md && git ls-files | head -100

OUT
?? README.md
cd8b78a Use one column up to 900px wide
12a6fed Make the example 8 lines, so it fits the box
485347c Draw big lists 500 rows at a time, with Show more
060e2a1 Turn Download CSV off while the list has changed
4e1ae16 Read spaced numbers after a label
165:  opacity: 0.5;
```

56:- \*\*Primary:\*\* \`\#864d94\` background, white text, 14px weight 600, 40px tall, 24px side padding (16px on phones), 6px corners. Hover \`\#72417e\` \*\*\[ours\]\*\*; disabled at 70% opacity.

```text
.claude/skills/web-design-guidelines/SKILL.md
.claude/skills/web-design-guidelines/references/LICENSE
.claude/skills/web-design-guidelines/references/command.md
.gitignore
docs/cin-format.md
docs/style.md
docs/test-cases.md
fonts/Geist-Variable.woff2
fonts/GeistMono-Variable.woff2
fonts/OFL.txt
icon.svg
index.html
package.json
scripts/serve.js
src/app.js
src/checker.js
src/results.js
src/style.css
tests/checker.test.js
tests/page.test.js
tests/results.test.js
Bash Check GitHub CLI and sign-in state
IN
gh --version; gh auth status 2>&1; git config --get remote.origin.url; git remote -v

OUT
gh version 2.105.0 (2026-11-17)
https://github.com/cli/cli/releases/tag/v2.105.0
github.com
  ✓ Logged in to github.com account sarvesh-raam (keyring)
  - Active account: true
  - Git operations protocol: https
  - Token: gho_************************************
  - Token scopes: 'gist', 'read:org', 'repo', 'workflow'
gh is already signed in as sarvesh-raam, so you won't need to sign in. Making the opacity change now:

Bash Set disabled buttons to 70% opacity and run tests
IN
sed -n 160,168p src/style.css && sed -i '165s/opacity: 0.5;/opacity: 0.7;/' src/style.css && git diff && npm test 2>&1 | tail -8

OUT
.button.small {
  height: 32px;
  padding: 0 12px;
}
.button:disabled {
  opacity: 0.5;
  pointer-events: none; /* no hover colour, so it doesn't look clickable */
}
.button[aria-pressed="true"] {
warning: in the working copy of 'src/style.css', LF will be replaced by CRLF the next time Git touches it
diff --git a/src/style.css b/src/style.css
index 8893bb5..a517a8d 100644
--- a/src/style.css
+++ b/src/style.css
@@ -162,7 +162,7 @@ body {
   padding: 0 12px;
 }
 .button:disabled {
-  opacity: 0.5;
+  opacity: 0.7;
   pointer-events: none; /* no hover colour, so it doesn't look clickable */
 }
 .button[aria-pressed="true"] {
ℹ tests 89
ℹ suites 0
ℹ pass 89
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 372.9876
Bash Commit the opacity change
IN
git add src/style.css && git commit -q -m "Show turned-off buttons at 70% opacity, as docs/style.md says" && git log -1 --format='%h %an <%ae>%n%B'

OUT
warning: in the working copy of 'src/style.css', LF will be replaced by CRLF the next time Git touches it
79a397f sarvesh-raam <sarveshraam5@gmail.com>
Show turned-off buttons at 70% opacity, as docs/style.md says


Edit README.md
Modified
Bash Commit the README
IN
file README.md && grep -c $'\r' README.md; git add README.md && git commit -q -m "Add a README for the FileSure team" && git log -1 --format='%h %an <%ae>%n%B' && git status --short

OUT
README.md: ASCII text
0
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
e98677f sarvesh-raam <sarveshraam5@gmail.com>
Add a README for the FileSure team
```

Both commits are done. Now the privacy check, before anything leaves this machine. First, every file that has ever been in any commit, plus all refs:

```text

Bash List refs and every path ever committed
IN
git for-each-ref && echo "--- stash:" && git stash list && echo "--- commits on main:" && git rev-list --count main && echo "--- every path ever committed (main):" && git log main --name-only --format= | sort -u

OUT
e98677fe3344fb1c8c6635ec57a85f3cc1851db0 commit	refs/heads/main
--- stash:
--- commits on main:
25
--- every path ever committed (main):
.claude/skills/web-design-guidelines/SKILL.md
.claude/skills/web-design-guidelines/references/LICENSE
.claude/skills/web-design-guidelines/references/command.md
.gitignore
README.md
docs/cin-format.md
docs/style.md
docs/test-cases.md
fonts/Geist-Variable.woff2
fonts/GeistMono-Variable.woff2
fonts/OFL.txt
icon.svg
index.html
package.json
scripts/serve.js
src/app.js
src/checker.js
src/results.js
src/style.css
tests/checker.test.js
tests/page.test.js
tests/results.test.js
```

Only main exists, and no extra file ever slipped into history. Next, the names and emails on every commit, and every commit message:

```text

Bash Show commit identities, time zones and messages
IN
echo "--- authors/committers:" && git log main --format='%an <%ae> | %cn <%ce>' | sort | uniq -c && echo "--- dates:" && git log main --format='%ad' --date=iso | sed 's/.* //' | sort | uniq -c && echo "--- messages:" && git log main --format='=== %h%n%B'

OUT
--- authors/committers:
     25 sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com>
--- dates:
     25 +0530
--- messages:
=== e98677f
Add a README for the FileSure team

=== 79a397f
Show turned-off buttons at 70% opacity, as docs/style.md says

=== cd8b78a
Use one column up to 900px wide

On a phone turned sideways the paste box was squeezed next to the card,
so a CIN wrapped. Up to 900px the card now goes under the box, so the
counts stay visible. Phones (640px and below) are unchanged.

=== 12a6fed
Make the example 8 lines, so it fits the box

L17110MH1973PLC019786 is left out: FileSure's CIN is already the plain valid
```

CIN. Valid, warning and invalid results are all still there. Case 88.

```text

=== 485347c
Draw big lists 500 rows at a time, with Show more

A filter picks its rows from the whole list, then the first 500 of them are
drawn; Show more draws the next 500 and moves focus to the first new row.
The counts and the CSV still cover every line. Rows are now known by their
line number. Rule 22, case 87.

=== 060e2a1
Turn Download CSV off while the list has changed

```

The file would have the old results, so the button waits for the next check.

Undoing the edit turns it back on. Rule 20, case 86.

```text

=== 4e1ae16
Read spaced numbers after a label

A CIN inside a longer line may now have spaces between its parts, with at
most one dot, hyphen or dash among them: "CIN: L17110 - MH - 1973 - PLC -
019786" and double spaces both work, as they did without the label. An
LLPIN may have a space instead of the hyphen, but only right after the word
LLPIN, so "Companies Act 2013" is still not a number. Rule 4.3, cases
81-85.

=== 1269309
Keep the list out of the address bar when the script can't run

The box has no name, so a form sent without the script has nothing to put
in the URL. If app.js didn't start, the page says it couldn't load and turns
its buttons off. Rule 21, case 80.

=== 36f1020
Put FileSure's CIN first in "Try an example"

U62013MH2023PTC411571 is now the first line of the example, before
the other one-of-each-result lines. The example list moved to
src/results.js so a test can check that it starts with FileSure's
CIN, that the CIN is valid, and that the example still shows every
kind of result. Adds case 79.

=== 9d1052d
Suggest 1 for an L in a digit position

An L where a digit should be now gets the hint "1" and a suggested
number, the same way O gets "0". A small l works too, because the
number is changed to capitals before it's checked. The reverse (1 in
a letter position) still suggests I only. Adds case 78.

=== b320e88
Suggest LH for LA, and explain LTD in the type position

"LA" in positions 7-8 now suggests LH, like CG suggests CT. LA isn't in
the research notes; it was added on request. The research shows real
Ladakh CINs with LH (2020-22) and one 2026 Leh company with JK; only LH
is suggested.

Of the wrong codes the research names (CG, UK, PVT, LTD, LLP), only LTD
had no hint. It now gets a note that a limited company's code is PLC
(public) or PTC (private). The research doesn't say which was meant,
so no number is suggested, as with LLP. Adds cases 76-77.

=== 17403af
Add a Download CSV button

Downloads every checked line, whatever the filter, as
cin-check-results.csv for Excel: line, as pasted, number, result,
listing, state, year, company type, problems or warnings, suggested
fix and notes. Industry code and registration number have no columns
of their own, because Excel would drop their leading zeros.

Pasted text can't run as a formula: every cell is in double quotes,
and a cell that starts with = + - @, a space or a tab (or a full-width
＝ ＋ － ＠) gets a ' in front. The file is UTF-8 with a byte-order
mark so Excel shows "–" and "·". toCsv() and csvCell() are in
src/results.js; RESULT_NAMES moved there too. Adds rule 20 and cases
73-75.

=== 30530bd
Start rows closed when more than 20 need fixing

Rows that need fixing start open so their problems show at once. In a
big list that meant endless scrolling, so with more than 20 of them
they now start closed, each with its reason in one line under the
number: the message, or the first problem or warning, with the count
when there's more than one. Valid rows always start closed.

The reason uses the same words as the open row: problemText() and the
part names it needs moved from app.js to src/results.js, so the page,
the reason line and the tests share them. Adds rule 19 and cases
69-72.

=== cc486a7
Cut very long lines short in the results

A line with no number in it, and ignored text, are now cut to 60
characters with "…" (cut by character, so an emoji isn't split). A
"two numbers" message names at most three numbers, then "and N more",
so a line of 1,000 CINs doesn't make a 1,000-name message.

shorten() and notesOf() live in the new src/results.js, so they can be
tested without a browser; app.js imports them. Adds rule 18, case 66
(checker) and cases 67-68 (tests/results.test.js).

=== 563e5ca
Add a tab icon

The page had an empty icon, so browsers showed a cached one from an
old project on the same address. icon.svg is a white check mark on our
button purple (#864d94), not FileSure's logo. The preview server now
sends .svg files with the right type.

=== f75af8a
Count "Aaa-1234" as an LLPIN when it's the only number

The "Act-2013" fix made "LLPIN: Aaa-1234" invalid, because three
letters that mix capitals and small letters were always taken as a
word. They're now ignored only when there's another number on the
line. On their own they count as an LLPIN, as before.

Adds case 65.

=== 5c683d1
Find a CIN with separators between its parts after a label

"CIN: L17110-MH-1973-PLC-019786" and "CIN: L17110 MH 1973 PLC 019786"
said "doesn't look like a CIN", though both work without the label.
Inside a longer line, a CIN may now have one space, dot, hyphen or
dash between its six parts, but not inside a part, so no CIN is cut
out of a longer run.

The number found in a longer line is now cleaned by the same function
as a whole line (readWholeLine, renamed readNumber), which reports the
removed hyphens or spaces and fixes the LLPIN hyphen. That replaces the
separate LLPIN dash code in step 3.

```

Adds cases 60-64, including two real numbers on one line (62, 63).

```text

=== 13d5c21
Say when the results are for an older version of the list

Editing the list after a check left the old results looking as if they
were for the new list. They now stay on screen with a small line above
them: "The list has changed. Check again to update these results." It
goes away on the next check, or when the edit is undone. While it's
hidden the page is unchanged, pixel for pixel, on laptop and phone.

=== 5d1eeff
Don't read "Act-2013" as a second number

"CIN: L17110MH1973PLC019786 Companies Act-2013" said "two numbers",
because Act-2013 has the shape of an LLPIN. Inside a longer line, three
letters that mix capitals and small letters are now a word, not an
LLPIN. A real LLPIN next to a CIN, in capitals or in small letters, is
still two numbers.

Adds cases 56-59. Case 59 is a known limit: "COMPANIES ACT-2013" in
capitals is still two numbers, because real LLPINs from 2025-26 run
from ACP to ACX, so ACT-2013 could be one.

=== 3090f4a
Make rule 4 and the step 2 comment match the code

Rule 4 said the whole line is changed to capitals in step 1, and that
step 2 ignores only spaces, hyphens and dots. The code changes only the
number to capitals, so ignored text stays as pasted, and step 2 also
ignores dashes (– —). Rule 4.3 now also says that inside a longer line
a CIN must be one unbroken run, while an LLPIN may use a hyphen, a dash
or nothing. No change to what the checker does.

=== 7ea7a26
Add the web-design-guidelines review skill

Vercel's Web Interface Guidelines checklist, copied by hand into
.claude/skills/web-design-guidelines with its MIT licence. Pinned to
upstream commit 434b7f9, for reviewing the page against the checklist.

=== fd601b6
Add the checker page

index.html, src/app.js and src/style.css: paste CINs or LLPINs, one
per line, and see each result with the number split into its parts.
Rows that need attention start open. All checking stays in
src/checker.js; app.js only displays. Styles follow docs/style.md.

Geist and Geist Mono are self-hosted in fonts/ (SIL Open Font License,
fonts/OFL.txt). npm start runs scripts/serve.js, a localhost-only
preview, because browsers won't run modules from a file:// address.

=== 411c817
Add style note for the checker page

docs/style.md records FileSure's colours, fonts, spacing, buttons,
inputs and tables, read from their CSS on 24 Dec 2026. Buttons use the
darker #864d94 so white text passes 4.5:1; FileSure's #a860b9 is kept
for small accents. No FileSure logo; a footer line says it's a
take-home project, not an official FileSure page.

=== 96279aa
Only clean dashes that are part of the number

"CIN – L17110…" used to report the dash as cleaned and show the
ignored text as "CIN -". Dashes are now handled only inside the
number (between CIN parts, or as the LLPIN hyphen), so ignored text
stays exactly as pasted.

Adds test cases 54 ("CIN –" label) and 55 ("Companies Act 2013" after
the CIN is not a second number) to the docs and the test suite.

=== 56012ea
Add CIN/LLPIN checker logic with tests

Plain-JS checker in src/checker.js that follows the 17 rules in
docs/test-cases.md: cleaning and ignored text, per-position problems,
typo suggestions, warnings, and GSTIN/PAN/FCRN detection. The year
limit uses today's date in India time, never a fixed year.

tests/checker.test.js has one node:test test per documented case
(53 cases plus a data-table check). No dependencies: run npm test.

```

Also adds the research notes and test cases in docs/.

Commit messages are clean. Now I'll scan the contents of every version of every file in history (not just today's files) for emails, local paths, keys, phone numbers and the like:

```text

Bash Scan all historical file contents for private data
IN
revs=$(git rev-list main) && scan() { echo "=== $1"; git grep -I -h -o -i -E "$2" $revs -- 2>/dev/null | sort | uniq -c | sort -rn | head -30; }
scan "emails" '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}'
scan "windows/unix home paths" '([A-Za-z]:[\\/][^ "'"'"')]*|/Users/[^ ]*|/home/[^ ]*|AppData[^ ]*|scratchpad[^ ]*)'
scan "user name" '.{0,30}(sarvesh|raam).{0,30}'
scan "token/key shapes" '(gh[opsu]_[A-Za-z0-9]{10,}|github_pat_[A-Za-z0-9_]+|sk-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{20,}|xox[bp]-[A-Za-z0-9-]+|-----BEGIN [A-Z ]*PRIVATE KEY)'
scan "secret words" '.{0,40}(password|passwd|secret|api[_-]?key|token|bearer|credential).{0,40}'
scan "phone-like" '(\+91[ -]?[0-9]{5}[ -]?[0-9]{5}|(^|[^0-9A-Za-z])[6-9][0-9]{9}([^0-9]|$))'
scan "ip addresses" '([0-9]{1,3}\.){3}[0-9]{1,3}'
scan "urls" 'https?://[^ )"'"'"'>`]+'

OUT
=== emails
=== windows/unix home paths
     48 p://example.com
     25 s://www.zaubacorp.com/company/U90009CT2012PTC000237
     25 s://www.zaubacorp.com/company/U87200TS2023PTC174498
     25 s://www.zaubacorp.com/company/U73100TS2026PTC212896
     25 s://www.zaubacorp.com/company/U72900OR2016OPC025547
     25 s://www.zaubacorp.com/company/U62013OD2023PTC043881
     25 s://www.zaubacorp.com/company/U55101WR2026PTC292277
     25 s://www.zaubacorp.com/company/U51909UT2010PTC017857
     25 s://www.zaubacorp.com/company/U45202OR2022PTC039800
     25 s://www.zaubacorp.com/company/U40108TG2014SGC095183
     25 s://www.zaubacorp.com/company/U35105MP2026PTC083634
     25 s://www.zaubacorp.com/company/U13209OR2016SGC025960
     25 s://www.zaubacorp.com/company/U01409UP2018PTC109911
     25 s://www.zaubacorp.com/UNIVERSAL-BUSINESS-CHAMBER-OF-COMMERCE-U91990TZ2016NPL028000
     25 s://www.zaubacorp.com/ULTO-LLP-ACX-6806
     25 s://www.zaubacorp.com/STARTUP-ODISHA-U91990OR2021NPL036045
     25 s://www.zaubacorp.com/SOLERA-NETWORKS-INDIA-PRIVATE-LIMITED-U72900PN2012FTC145395
     25 s://www.zaubacorp.com/NATEMS-RENEWABLE-ENERGY-PRIVATE-LIMITED-U40300TG2014PTC094049
     25 s://www.zaubacorp.com/MYSTICALLAND-PRIVATE-LIMITED-U47739JK2026PTC019275
     25 s://www.zaubacorp.com/M-R-MANAGEMENT-PRIVATE-LIMITED-U73100DC2026PTC471938
     25 s://www.zaubacorp.com/LEVIAT-INDIA-PRIVATE-LIMITED-U29248MH2010PTC335448
     25 s://www.zaubacorp.com/LEHAL-ENTERPRISES-PRIVATE-LIMITED-U86201PB2025PTC064502
     25 s://www.zaubacorp.com/LEH-DOWNTOWN-LLP-AAZ-4872
     25 s://www.zaubacorp.com/LEAF-SPRAYTECH-PRIVATE-LIMITED-U36900DN2020PTC005613
     25 s://www.zaubacorp.com/GTPL-DCPL-PRIVATE-LIMITED-U64202BR2013PTC020873
     25 s://www.zaubacorp.com/GAP-LOGIX-INDIA-PRIVATE-LIMITED-U74999HR2017PTC066943
     25 s://www.zaubacorp.com/FTPLART1-LLP-ABB-8119
     25 s://www.zaubacorp.com/FLIP-STORE-LLP-ACP-2287
     25 s://www.zaubacorp.com/EZAKI-GLICO-CO-LTD-F03773
     25 s://www.zaubacorp.com/EXHAP-PRIVATE-LIMITED-U85410GA2025PTC017194
=== user name
=== token/key shapes
=== secret words
     23 d from FileSure's own CSS (their design tokens), read on 24 December 2026 from the co
     21 lete="off"` on non-auth fields to avoid password manager triggers
     21 - Brand names, code tokens, identifiers: wrap with `translate="no
=== phone-like
=== ip addresses
=== urls
     48 http://example.com
     25 https://www.zaubacorp.com/company/U90009CT2012PTC000237
     25 https://www.zaubacorp.com/company/U87200TS2023PTC174498
     25 https://www.zaubacorp.com/company/U73100TS2026PTC212896
     25 https://www.zaubacorp.com/company/U72900OR2016OPC025547
     25 https://www.zaubacorp.com/company/U62013OD2023PTC043881
     25 https://www.zaubacorp.com/company/U55101WR2026PTC292277
     25 https://www.zaubacorp.com/company/U51909UT2010PTC017857
     25 https://www.zaubacorp.com/company/U45202OR2022PTC039800
     25 https://www.zaubacorp.com/company/U40108TG2014SGC095183
     25 https://www.zaubacorp.com/company/U35105MP2026PTC083634
     25 https://www.zaubacorp.com/company/U13209OR2016SGC025960
     25 https://www.zaubacorp.com/company/U01409UP2018PTC109911
     25 https://www.zaubacorp.com/UNIVERSAL-BUSINESS-CHAMBER-OF-COMMERCE-U91990TZ2016NPL028000
     25 https://www.zaubacorp.com/ULTO-LLP-ACX-6806
     25 https://www.zaubacorp.com/STARTUP-ODISHA-U91990OR2021NPL036045
     25 https://www.zaubacorp.com/SOLERA-NETWORKS-INDIA-PRIVATE-LIMITED-U72900PN2012FTC145395
     25 https://www.zaubacorp.com/NATEMS-RENEWABLE-ENERGY-PRIVATE-LIMITED-U40300TG2014PTC094049
     25 https://www.zaubacorp.com/MYSTICALLAND-PRIVATE-LIMITED-U47739JK2026PTC019275
     25 https://www.zaubacorp.com/M-R-MANAGEMENT-PRIVATE-LIMITED-U73100DC2026PTC471938
     25 https://www.zaubacorp.com/LEVIAT-INDIA-PRIVATE-LIMITED-U29248MH2010PTC335448
     25 https://www.zaubacorp.com/LEHAL-ENTERPRISES-PRIVATE-LIMITED-U86201PB2025PTC064502
     25 https://www.zaubacorp.com/LEH-DOWNTOWN-LLP-AAZ-4872
     25 https://www.zaubacorp.com/LEAF-SPRAYTECH-PRIVATE-LIMITED-U36900DN2020PTC005613
     25 https://www.zaubacorp.com/GTPL-DCPL-PRIVATE-LIMITED-U64202BR2013PTC020873
     25 https://www.zaubacorp.com/GAP-LOGIX-INDIA-PRIVATE-LIMITED-U74999HR2017PTC066943
     25 https://www.zaubacorp.com/FTPLART1-LLP-ABB-8119
     25 https://www.zaubacorp.com/FLIP-STORE-LLP-ACP-2287
     25 https://www.zaubacorp.com/EZAKI-GLICO-CO-LTD-F03773
     25 https://www.zaubacorp.com/EXHAP-PRIVATE-LIMITED-U85410GA2025PTC017194
```

No emails, local paths, keys or phone numbers showed up in any version of any file; the "path" hits were just example.com links. Next I'm checking the binary files, the linked websites and any people mentioned.

```text
Bash List linked sites, people mentions and binary files
IN
revs=$(git rev-list main); echo "=== link domains"; git grep -I -h -o -E 'https?://[^/ )"'"'"'>`]+' $revs -- | sort | uniq -c | sort -rn; echo "=== localhost/ports"; git grep -I -h -o -i -E '.{0,30}(localhost|127\.0\.0\.1|:8000|:8001).{0,30}' $revs -- | sort -u; echo "=== people words"; git grep -I -h -o -i -E '.{0,40}(director|\bMr\.?\b|\bMrs\b|\bMs\.?\b|shri|smt|\bDIN\b|aadhaar|mobile|phone).{0,40}' $revs -- | sort -u | head -30; echo "=== binaries"; git log main --numstat --format= | awk '$1=="-"{print $3}' | sort -u; echo "=== icon.svg"; cat icon.svg

OUT
=== link domains
    775 https://www.zaubacorp.com
    100 https://www.mca.gov.in
    100 https://taxguru.in
    100 https://qorpiq.com
     75 https://www.credhive.in
     75 https://companies-india.onrender.com
     50 https://www.registerkaro.in
     50 https://www.kanakkupillai.com
     50 https://www.investywise.com
     50 https://www.indiafilings.com
     50 https://www.incorpx.io
     50 https://www.falconebiz.com
     50 https://razorpay.com
     50 https://paperli.ai
     50 https://en.wikipedia.org
     48 http://example.com
     25 https://www.whalesbook.com
     25 https://www.vivriticapital.com
     25 https://www.tofler.in
     25 https://www.tatacapital.com
     25 https://www.ril.com
     25 https://www.registrationwala.com
     25 https://www.psuconnect.in
     25 https://www.instafinancials.com
     25 https://www.infyner.com
     25 https://www.incometaxindia.gov.in
     25 https://www.icsi.edu
     25 https://www.corpintel.io
     25 https://www.casahuja.com
     25 https://www.bajajfinserv.in
     25 https://tracxn.com
     25 https://taxscan.in
     25 https://taxconcept.net
     25 https://sources.debian.org
     25 https://scanx.trade
     25 https://pib.gov.in
     25 https://ibclaw.in
     25 https://groups.google.com
     25 https://godigit.com
     25 https://entrackr.com
     25 https://corpintel.io
     25 https://corpbiz.io
     25 https://business.bofa.com
     25 https://bond.bseindia.com
     25 https://blog.ipleaders.in
     25 http://mca.gov.in
     23 https://www.filesure.in
     23 http://localhost:8000
     22 http://scripts.sil.org
     22 http://localhost:8000.
     22 http://localhost
     21 https://raw.githubusercontent.com
     21 https://github.com
     15 http://www.w3.org
=== localhost/ports
 start    # preview at http://localhost:8000
(new URL(request.url, 'http://localhost').pathname);
`npm start`, then open http://localhost:8000.
at http://localhost:8000'));
nswers only on this computer (localhost), not to others on the networ
}).listen(8000, 'localhost', () => console.log('Preview 
=== people words
    | MR | Maharashtra (ROC Mumbai-II) |
  - `MR` and `ME` numbers fall between 473,000 
  // On a phone the results start below the paste box, 
  MR: 'Maharashtra (ROC Mumbai-II)',
  flex-shrink: 0;
 January, and the first `WR`, `ME` and `MR` examples are from 17, 18 and 23 Februa
 Padding is 48px top and 32px sides; on phones (≤ 640px), 24px and 16px.
, 40px tall, 24px side padding (16px on phones), 6px corners. Hover `#72417e` **[ours
- **New CIN codes: `DC`, `MR`, `ME`, `WR`, `UW`.** The notification 
- **Phones:** their tables rearrange into stacked
- **Up to 900px wide** (a phone turned sideways, small tablets): one co
.filters-total { display: none; } /* phones only: the card with the counts is hidd
/* ---- Phones --------------------------------------
/* ---- Phones turned sideways, small tablets -------
1, letter spacing −1.2px (−0.8px on phones), `#192839`, with the last words in `#
` ring. The field is 56px tall (48px on phones), with 16px text and a `#6b6e78` place
he counts after a check) under the box. Phones hide the card. */
n issued since 16 February 2026: `DC`, `MR`, `ME`, `WR`, `UW`.
nd focus. FileSure cuts all motion to 1 ms under `prefers-reduced-motion`; we do t
op only, single primary input; avoid on mobile
ren't state codes:** `PN`, `TZ`, `DC`, `MR`, `ME`, `WR`, `UW`.
t fails to load (for example, an older iPhone that can't read it), then Check | The m
| **MR** | Maharashtra, **ROC Mumbai-II** (Nav
=== binaries
fonts/Geist-Variable.woff2
fonts/GeistMono-Variable.woff2
=== icon.svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="#864d94"/>
  <path d="M9.5 16.5l4.5 4.5 8.5-9" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

The source files check out, with every link pointing to a public registry. Before I ask anything, I'm checking whether any page paths would break under /cin-checker/ on GitHub Pages and whether your email is already public on GitHub.

```text
Bash Check paths, Jekyll syntax, profile email, repo name
IN
echo "=== root-absolute paths"; grep -n -E '(href|src)="/|url\(/|from '"'"'/|import\(.?/' index.html src/*.js src/style.css; echo "(none above means all relative)"; grep -n -E '(href|src)=|url\(|^import' index.html src/style.css src/app.js | head -20; echo "=== liquid syntax in md"; grep -n -E '\{\{|\{%' README.md docs/*.md; echo "=== .gitignore"; cat .gitignore; echo "=== github profile"; gh api user --jq '{login, id, name, email, blog}'; gh repo view sarvesh-raam/cin-checker 2>&1 | head -2

OUT
=== root-absolute paths
(none above means all relative)
index.html:9:  <link rel="icon" href="icon.svg" type="image/svg+xml">
index.html:10:  <link rel="preload" href="fonts/Geist-Variable.woff2" as="font" type="font/woff2" crossorigin>
index.html:11:  <link rel="preload" href="fonts/GeistMono-Variable.woff2" as="font" type="font/woff2" crossorigin>
index.html:12:  <link rel="stylesheet" href="src/style.css">
index.html:13:  <script type="module" src="src/app.js"></script>
src/style.css:5:  src: url("../fonts/Geist-Variable.woff2") format("woff2");
src/style.css:11:  src: url("../fonts/GeistMono-Variable.woff2") format("woff2");
src/app.js:5:import { checkList, COMPANY_TYPES } from './checker.js';
src/app.js:6:import {
=== liquid syntax in md
=== .gitignore
node_modules/
=== github profile
{"blog":"sarvesh-raam.github.io/portfolio","email":"sarveshraam5@gmail.com","id":160316469,"login":"sarvesh-raam","name":"Sarvesh Raam T K"}
GraphQL: Could not resolve to a Repository with the name 'sarvesh-raam/cin-checker'. (repository)
```

Nothing private turned up and the paths are relative, so the page will work under /cin-checker/; I'm adding an empty .nojekyll file so GitHub Pages serves exactly the tested files.

```text
Bash Add and commit an empty .nojekyll
IN
: > .nojekyll && git add .nojekyll && git commit -q -m "Serve the files as they are on GitHub Pages

An empty .nojekyll turns off GitHub Pages' Jekyll build, so the live
site is exactly the files in the repo." && git log -1 --format='%h %an <%ae> %s' && git status --short

OUT
a0b2b6b sarvesh-raam <sarveshraam5@gmail.com> Serve the files as they are on GitHub Pages
Creating the public repo and pushing main:

Bash Create public GitHub repo and push main
IN
gh repo create cin-checker --public --source=. --remote=origin --description "Paste CINs or LLPINs and see which are valid and exactly which part is wrong. A take-home for FileSure." --push 2>&1; git remote -v; git status -sb | head -1

OUT
https://github.com/sarvesh-raam/cin-checker
To https://github.com/sarvesh-raam/cin-checker.git
 * [new branch]      HEAD -> main
branch 'main' set up to track 'origin/main'.
origin	https://github.com/sarvesh-raam/cin-checker.git (fetch)
origin	https://github.com/sarvesh-raam/cin-checker.git (push)
## main...origin/main
Bash Turn on GitHub Pages from main branch root
IN
gh api -X POST repos/sarvesh-raam/cin-checker/pages -f "source[branch]=main" -f "source[path]=/" --jq '{html_url, status, source, https_enforced}' 2>&1

OUT
{"html_url":"https://sarvesh-raam.github.io/cin-checker/","https_enforced":true,"source":{"branch":"main","path":"/"},"status":null}
```

Pages is on at https://sarvesh-raam.github.io/cin-checker/. Waiting for the first build:

```text

Bash Wait for the Pages build and check the URL responds
IN
for i in $(seq 1 40); do s=$(gh api repos/sarvesh-raam/cin-checker/pages/builds/latest --jq '.status + " " + (.error.message // "")' 2>/dev/null); echo "$(date +%T) $s"; case "$s" in built*|errored*) break;; esac; sleep 10; done; code=$(curl -s -o /dev/null -w '%{http_code}' https://sarvesh-raam.github.io/cin-checker/); echo "page HTTP $code"

OUT
18:03:56 building 
18:04:07 building 
18:04:20 building 
18:04:31 built 
page HTTP 200
```

It's live. Before the browser test, I'll check that every file the page needs is served byte-for-byte from the repo, with the right content type:

```text

Bash Compare live files to the repo and check content types
IN
base=https://sarvesh-raam.github.io/cin-checker; for f in index.html icon.svg src/style.css src/app.js src/checker.js src/results.js fonts/Geist-Variable.woff2 fonts/GeistMono-Variable.woff2; do h=$(curl -s -D - -o /tmp/live.bin "$base/$f" | tr -d '\r' | awk 'tolower($1)=="content-type:"{print $2} /^HTTP/{c=$2} END{print c}' | tr '\n' ' '); same=$(git show HEAD:$f | cmp -s - /tmp/live.bin && echo same || echo DIFFERENT); printf '%-32s %-40s %s\n' "$f" "$h" "$same"; done; echo "--- 404 page for a missing file:"; curl -s -o /dev/null -w '%{http_code}\n' $base/nope.js

OUT
index.html                       text/html; 200                           same
icon.svg                         image/svg+xml 200                        same
src/style.css                    text/css; 200                            same
src/app.js                       application/javascript; 200              same
src/checker.js                   application/javascript; 200              same
src/results.js                   application/javascript; 200              same
fonts/Geist-Variable.woff2       font/woff2 200                           same
fonts/GeistMono-Variable.woff2   font/woff2 200                           same
--- 404 page for a missing file:
404
```

All eight files match the repo exactly and have the right types. Now the real browser test. I'll reuse the selectors from my earlier check scripts:

```text

Bash List scratchpad scripts and read the last check script
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && ls && sed -n 1,80p check_final.py

OUT
__pycache__
blank
blank_rows.py
check_csv.py
check_final.py
check_fix1.py
check_fix3.py
check_fix4.py
check_icon.py
check_sideways.py
check_stale.py
checker-new.mjs
checker-old.mjs
fix1
fix1-versions.mjs
matrix
matrix.py
serve-8001.mjs
shot_rows.py
shots
smoke.py
strip-trailer.sh
tester
tester_checker.mjs
tester_page.py
tester_page_a.py
tester_page_b.py
# The example fits the box; and 1 / 20 / 21 lists still behave after the Show more change.
from playwright.sync_api import sync_playwright

URL = "http://localhost:8001/"
SHOTS = r"C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\tester"

with sync_playwright() as p:
    for name, launch, opts in [("Chrome laptop", lambda: p.chromium.launch(channel="chrome"), dict(viewport={"width": 1366, "height": 768})),
                               ("Chrome Pixel 7", lambda: p.chromium.launch(channel="chrome"), p.devices["Pixel 7"]),
                               ("WebKit iPhone 15", lambda: p.webkit.launch(), p.devices["iPhone 15"]),
                               ("WebKit iPhone SE", lambda: p.webkit.launch(), p.devices["iPhone SE"])]:
        browser = launch()
        page = browser.new_context(**opts).new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(URL)
        page.click("#example")
        box = page.evaluate("(() => { const t = document.querySelector('#numbers'); return [t.scrollHeight, t.clientHeight]; })()")
        pills = page.locator("#list .pill").all_text_contents()
        print(f"{name}: example box scroll/visible {box[0]}/{box[1]} -> fits={box[0] <= box[1]}; "
              f"{len(pills)} rows; results {sorted(set(pills))}; Show more shown={page.locator('#more').is_visible()}")
        if name.startswith("WebKit iPhone 15"):
            page.evaluate("scrollTo(0, 0)")
            page.screenshot(path=rf"{SHOTS}\example-iphone15.png")

        page.fill("#numbers", "U72900CG2015PTC123456")
        page.click("button[type=submit]")
        single = page.locator("#list .row-body:not([hidden])").count()
        print(f"  1 number: rows {page.locator('#list > li').count()}, open {single}, row head is a button: {page.locator('#list button.row-head').count() == 1}")

        for n in (20, 21):
            page.fill("#numbers", "\n".join(["U72900CG2015PTC123456"] * n + ["L17110MH1973PLC019786"] * 5))
            page.click("button[type=submit]")
            print(f"  {n} to fix (+5 valid): open {page.locator('#list .row-body:not([hidden])').count()}, "
                  f"one-line reasons {page.locator('#list .row-reason').count()}")
        head = page.locator("#list > li").nth(3).locator(".row-head")
        head.click()
        body = page.locator("#list > li").nth(3).locator(".row-body")
        print(f"  open row 4: expanded={head.get_attribute('aria-expanded')}, details drawn={'CG' in body.text_content()}; "
              f"filter Valid -> {page.click('[data-filter=valid]') or page.locator('#list > li').count()} rows; errors={errors}")
        browser.close()
Shell cwd was reset to d:\cin-checker
Bash Read icon and CSV check scripts and page ids
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && cat check_icon.py; echo ======; cat check_csv.py | head -60; cd /d/cin-checker && grep -n "id=\"\|data-download\|data-filter" index.html src/app.js | head -30

OUT
# Checks the tab icon in installed Chrome: the page links it, it loads as SVG,
# and how it looks at tab size on light and dark tab bars.
import pathlib

from playwright.sync_api import sync_playwright

OUT = pathlib.Path(r"C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\shots")
OUT.mkdir(exist_ok=True)
URL = "http://localhost:8001/"

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    page = browser.new_page()
    errors = []
    page.on("console", lambda m: m.type == "error" and errors.append(m.text))
    page.goto(URL)
    href = page.eval_on_selector("link[rel=icon]", "el => el.href")
    response = page.request.get(href)
    print("icon link:", href)
    print("served as:", response.status, response.headers.get("content-type"))
    size = page.evaluate("""href => new Promise((ok, fail) => {
        const img = new Image(); img.onload = () => ok([img.naturalWidth, img.naturalHeight]);
        img.onerror = () => fail('did not load'); img.src = href; })""", href)
    print("loads as an image:", size)
    print("console errors:", errors or "none")

    # How it looks at 16 px and 32 px (tab sizes) on light and dark tab bars, plus large.
    page.set_content(f"""
      <body style="margin:0;font:12px sans-serif">
        <div style="display:flex;gap:16px;align-items:center;padding:12px;background:#dee1e6">
          <img src="{href}" width="16"><img src="{href}" width="32"><span>light tab bar</span></div>
        <div style="display:flex;gap:16px;align-items:center;padding:12px;background:#202124;color:#fff">
          <img src="{href}" width="16"><img src="{href}" width="32"><span>dark tab bar</span></div>
        <div style="padding:12px"><img src="{href}" width="128"></div>
      </body>""")
    page.wait_for_load_state("networkidle")
    page.set_viewport_size({"width": 240, "height": 260})
    page.screenshot(path=OUT / "icon.png")
    browser.close()
======
# Clicks Download CSV in Chrome, reads the downloaded file, and screenshots the button.
import pathlib

from playwright.sync_api import sync_playwright

OUT = pathlib.Path(r"C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\shots")
LIST = '\n'.join(['CIN: L17110MH1973PLC019786', '=HYPERLINK("http://example.com","Click")',
                  'U72900CG2015PTC123456', 'AAA-1234'])

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    for name, opts in {"desktop": dict(viewport={"width": 1280, "height": 900}),
                       "phone": dict(viewport={"width": 390, "height": 844}, is_mobile=True,
                                     has_touch=True, device_scale_factor=2)}.items():
        ctx = browser.new_context(accept_downloads=True, **opts)
        page = ctx.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto("http://localhost:8001/")
        page.fill("#numbers", LIST)
        page.click("button[type=submit]")
        with page.expect_download() as info:
            page.click("[data-download]")
        download = info.value
        path = OUT / f"{name}-{download.suggested_filename}"
        download.save_as(path)
        raw = path.read_bytes()
        print(name, "file:", download.suggested_filename, len(raw), "bytes, BOM:", raw[:3] == b"\xef\xbb\xbf")
        for line in raw.decode("utf-8-sig").split("\r\n")[:3]:
            print("   ", line[:140])
        page.evaluate("document.querySelector('#filters').scrollIntoView()")
        page.screenshot(path=OUT / f"{name}-csv-button.png", clip={"x": 0, "y": 0, "width": opts["viewport"]["width"], "height": 260})
        print("   errors:", errors or "none")
        ctx.close()
    browser.close()
index.html:32:      <form id="form" class="paste">
index.html:35:          <textarea id="numbers" rows="8" spellcheck="false" autocomplete="off"
index.html:39:            <button type="button" id="example" class="button secondary">Try an example</button>
index.html:43:        <p id="hint" class="hint">One per line. Spaces, dashes and lowercase are fine.</p>
index.html:47:      <aside id="side" class="card side"></aside>
index.html:50:    <section id="results" class="results" aria-label="Results" hidden>
index.html:51:      <p id="stale" class="stale" hidden>The list has changed. Check again to update these results.</p>
index.html:52:      <div id="filters" class="filters"></div>
index.html:53:      <ol id="list" class="list"></ol>
index.html:54:      <button type="button" id="more" class="button secondary more" hidden>Show more</button>
index.html:58:    <p id="status" class="visually-hidden" aria-live="polite"></p>
src/app.js:43:  const csvButton = filters.querySelector('[data-download]');
src/app.js:62:  const button = event.target.closest('[data-filter]');
src/app.js:64:  if (event.target.closest('[data-download]')) download();
src/app.js:97:    '<button type="button" class="button small secondary download" data-download>Download CSV</button>';
src/app.js:123:  for (const button of filters.querySelectorAll('[data-filter]')) {
src/app.js:191:    <button type="button" class="button small secondary" data-filter="${filter}"
src/app.js:227:      <div class="row-body" id="body-${r.line}" ${open ? '' : 'hidden'}>${open ? renderBody(r) : ''}</div>
Bash List exports and the download function
IN
grep -n "^export" src/results.js src/checker.js && sed -n '/^function download/,/^}/p' src/app.js && grep -n "example" src/app.js | head

OUT
src/results.js:9:export const EXAMPLE = [
src/results.js:21:export const RESULT_NAMES = {
src/results.js:29:export const CIN_PARTS = [
src/results.js:37:export const LLPIN_PARTS = [ // position 4 is the hyphen
src/results.js:43:export function typeName(code, ifDisputed) {
src/results.js:49:export function problemText(r, p) {
src/results.js:60:export const OPEN_LIMIT = 20;
src/results.js:62:export function openRowsAtStart(results) {
src/results.js:68:export const ROWS_AT_A_TIME = 500;
src/results.js:71:export function resultsFor(results, filter) {
src/results.js:76:export function reasonOf(r) {
src/results.js:86:export const SHOWN_LENGTH = 60;
src/results.js:88:export function shorten(text, max = SHOWN_LENGTH) {
src/results.js:94:export function notesOf(r) {
src/results.js:106:export function toCsv(results) {
src/results.js:126:export function csvCell(value) {
src/checker.js:26:export const STATE_CODES = {
src/checker.js:77:export const COMPANY_TYPES = {
src/checker.js:94:export const PRIVATE_TYPES = ['PTC', 'OPC', 'FTC', 'ULT'];
src/checker.js:97:export const FIRST_YEAR = 1850;
src/checker.js:153:export function checkList(text, options = {}) {
src/checker.js:175:export function checkLine(line, options = {}) {
src/checker.js:225:export function currentYearInIndia(today = new Date()) {
function download() {
  const file = new Blob([toCsv(results)], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'cin-check-results.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
47:document.querySelector('#example').addEventListener('click', () => {
49:  if (ownList && !confirm('Replace your list with the example?')) return;
```

I'll work out the expected results and CSV files with the local code first, so the live page can be compared against them byte for byte:

```text

Bash Compute expected results and CSVs from local code
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && mkdir -p live && cat > expected_live.mjs <<'EOF'
// Expected results and CSV bytes from the local code, to compare with the live page.
import { writeFileSync } from 'node:fs';
import { checkList } from 'file:///d:/cin-checker/src/checker.js';
import { EXAMPLE, toCsv } from 'file:///d:/cin-checker/src/results.js';

const out = process.argv[2];
const lists = {
  example: EXAMPLE.join('\n'),
  formula: ['=HYPERLINK("http://example.com","Click")', '+CIN U62013MH2023PTC411571', '@SUM(A1)', 'AAA-1234'].join('\n'),
};
const summary = {};
for (const [name, text] of Object.entries(lists)) {
  const results = checkList(text);
  writeFileSync(`${out}/expected-${name}.csv`, toCsv(results), 'utf8');
  writeFileSync(`${out}/list-${name}.txt`, text, 'utf8');
  summary[name] = results.map((r) => r.result);
}
console.log(JSON.stringify(summary));
EOF
node expected_live.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/live" && ls -la live && head -c 300 live/expected-formula.csv | od -c | head -5

OUT
Exit code 1
file:///C:/Users/sarvesh%20raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/expected_live.mjs:8
  example: EXAMPLE.join('\n'),
                   ^

TypeError: EXAMPLE.join is not a function
    at file:///C:/Users/sarvesh%20raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/expected_live.mjs:8:20
    at ModuleJob.run (node:internal/modules/esm/module_job:430:25)
    at async onImport.tracePromise.__proto__ (node:internal/modules/esm/loader:661:26)
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:101:5)

Node.js v24.14.1
Bash Read the EXAMPLE definition
IN
sed -n 5,20p src/results.js

OUT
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
It's already a string. Fixing my script:

Bash Fix the script and compute expected CSVs
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && sed -i "s/example: EXAMPLE.join('\\\\n'),/example: EXAMPLE,/" expected_live.mjs && grep -n "example:" expected_live.mjs && node expected_live.mjs "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/live" && ls -la live && head -c 3 live/expected-formula.csv | od -An -tx1 && cat live/expected-formula.csv

OUT
8:  example: EXAMPLE,
{"example":["valid","invalid","valid","valid","warning","invalid","invalid","invalid"],"formula":["invalid","valid","invalid","valid"]}
total 22
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 18:05 .
drwxr-xr-x 1 sarvesh raam 197609    0 Dec 24 18:05 ..
-rw-r--r-- 1 sarvesh raam 197609 1513 Dec 24 18:05 expected-example.csv
-rw-r--r-- 1 sarvesh raam 197609  694 Dec 24 18:05 expected-formula.csv
-rw-r--r-- 1 sarvesh raam 197609  163 Dec 24 18:05 list-example.txt
-rw-r--r-- 1 sarvesh raam 197609   85 Dec 24 18:05 list-formula.txt
 ef bb bf
"Line","As pasted","Number","Result","Listing","State","Year","Company type","Problems or warnings","Suggested fix","Notes"
"1","'=HYPERLINK(""http://example.com"",""Click"")","","Invalid","","","","","This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).","",""
"2","'+CIN U62013MH2023PTC411571","U62013MH2023PTC411571","Valid format","Unlisted","Maharashtra","2023","Private limited company","","","Ignored: “+CIN”"
"3","'@SUM(A1)","","Invalid","","","","","This doesn't look like a CIN (21 characters, like L17110MH1973PLC019786) or an LLPIN (like AAA-1234).","",""
"4","AAA-1234","AAA-1234","Valid format","","","","LLP","","",""
Shell cwd was reset to d:\cin-checker
Bash Read result names and pill markup
IN
sed -n 21,28p src/results.js && grep -n "pill" src/app.js | head -5

OUT
export const RESULT_NAMES = {
  valid: 'Valid format',
  warning: 'Valid format + warning',
  invalid: 'Invalid',
};

// The boxes a number is split into. start/end are positions in the cleaned
// number (0-based, end not included). meaning() gives the label under the box.
217:    <span class="pill pill-${r.result}"><span class="dot"></span>${RESULT_NAMES[r.result]}</span>`;
```

Now the live browser check: Chrome on a laptop and on a Pixel 7, and WebKit (Safari's engine) on an iPhone 15 upright and sideways and on a small iPhone SE.

```text

Write check_live.py
99 lines
Bash Run the live-site check in Chrome and WebKit
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 check_live.py 2>&1

OUT
== chrome-laptop (1366x768)
  files loaded: , fonts/Geist-Variable.woff2, fonts/GeistMono-Variable.woff2, src/style.css, src/app.js, src/checker.js, src/results.js, icon.svg
  page ready: True | hint: One per line. Spaces, dashes and lowercase are fine.
  icon: icon.svg -> loads, 150x150
  example fills the box: True
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  body font: Geist, system-ui, -apple-system, sans-serif | number boxes: "Geist Mono", ui-monospace, monospace
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none

== chrome-pixel7 (412x839)
  files loaded: , fonts/Geist-Variable.woff2, fonts/GeistMono-Variable.woff2, src/style.css, src/app.js, src/checker.js, src/results.js, icon.svg
  page ready: True | hint: One per line. Spaces, dashes and lowercase are fine.
  icon: icon.svg -> loads, 150x150
  example fills the box: True
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  body font: Geist, system-ui, -apple-system, sans-serif | number boxes: "Geist Mono", ui-monospace, monospace
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none

== webkit-iphone15 (393x659)
  files loaded: , fonts/Geist-Variable.woff2, fonts/GeistMono-Variable.woff2, src/style.css, src/app.js, src/checker.js, src/results.js
  page ready: True | hint: One per line. Spaces, dashes and lowercase are fine.
  icon: icon.svg -> loads, 150x150
  example fills the box: True
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  body font: Geist, system-ui, -apple-system, sans-serif | number boxes: Geist Mono, ui-monospace, monospace
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none

== webkit-iphone15-sideways (734x343)
  files loaded: , fonts/Geist-Variable.woff2, fonts/GeistMono-Variable.woff2, src/style.css, src/app.js, src/checker.js, src/results.js
  page ready: True | hint: One per line. Spaces, dashes and lowercase are fine.
  icon: icon.svg -> loads, 150x150
  example fills the box: True
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  body font: Geist, system-ui, -apple-system, sans-serif | number boxes: Geist Mono, ui-monospace, monospace
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none

== webkit-iphoneSE (320x568)
  files loaded: , fonts/Geist-Variable.woff2, fonts/GeistMono-Variable.woff2, src/style.css, src/app.js, src/checker.js, src/results.js
  page ready: True | hint: One per line. Spaces, dashes and lowercase are fine.
  icon: icon.svg -> loads, 150x150
  example fills the box: True
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  body font: Geist, system-ui, -apple-system, sans-serif | number boxes: Geist Mono, ui-monospace, monospace
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
Shell cwd was reset to d:\cin-checker
```

All five checks passed, and the results and both CSV files match the local code byte for byte with no network traffic. Next I'm reviewing the screenshots, since a passing script doesn't confirm the page looks right.

```text
Read chrome-laptop-top.png
Read webkit-iphone15-results.png
Read webkit-iphone15-sideways-top.png
Read webkit-iphoneSE-top.png
```

The laptop, sideways, and SE screenshots look right, but in the upright iPhone 15 shot rows 2–8 are blank. I'll verify on the live site that this is just an off-screen screenshot-timing issue rather than assume it.

```text
Bash Re-shoot the iPhone results after the page settles
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && cat > check_live_rows.py <<'EOF'
# Are rows 2-8 really blank on the live page in WebKit iPhone 15, or only in a too-early screenshot?
import pathlib
from playwright.sync_api import sync_playwright

DIR = pathlib.Path(r"C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\live")
with sync_playwright() as p:
    browser = p.webkit.launch()
    page = browser.new_context(**p.devices["iPhone 15"]).new_page()
    page.goto("https://sarvesh-raam.github.io/cin-checker/", wait_until="networkidle")
    page.click("#example")
    page.click("button[type=submit]")
    page.wait_for_selector("#list .pill")
    print("row 2 text right after check:", repr(page.locator("#list > li").nth(1).inner_text()[:60]))
    page.evaluate("document.querySelector('#results').scrollIntoView()")
    page.wait_for_timeout(800)
    page.screenshot(path=DIR / "webkit-iphone15-results-settled.png")
    page.mouse.wheel(0, 900)
    page.wait_for_timeout(800)
    page.screenshot(path=DIR / "webkit-iphone15-results-lower.png")
    browser.close()
EOF
python -I -X utf8 check_live_rows.py

OUT
Exit code 1
row 2 text right after check: ''
Traceback (most recent call last):
  File "C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\check_live_rows.py", line 17, in <module>
    page.mouse.wheel(0, 900)
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\sync_api\_generated.py", line 15797, in wheel
    self._sync(self._impl_obj.wheel(deltaX=delta_x, deltaY=delta_y))
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_sync_base.py", line 111, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_input.py", line 101, in wheel
    await self._channel.send("mouseWheel", None, locals_to_params(locals()))
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_connection.py", line 78, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_connection.py", line 636, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.Error: Mouse.wheel: Mouse wheel is not supported in mobile WebKit
```

Mobile WebKit has no mouse wheel, so I'll scroll with scrollBy instead. First, the shot taken after the page settled:

```text

Read webkit-iphone15-results-settled.png
```

Once the page settles, row 2 draws fully, so it was the same screenshot-timing artefact as before. I'll check the lower rows too:

```text

Bash Scroll further down and screenshot the lower rows
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && sed -i 's/page.mouse.wheel(0, 900)/page.evaluate("scrollBy(0, 1300)")/' check_live_rows.py && python -I -X utf8 check_live_rows.py

OUT
row 2 text right after check: ''
Shell cwd was reset to d:\cin-checker
Read webkit-iphone15-results-lower.png
```

The lower rows draw correctly too. The live site checks out everywhere. Now the link goes into the README:

```text

Edit README.md
Modified
Bash Commit and push the README link, set repo homepage
IN
git diff --stat && git add README.md && git commit -q -m "Add the live link to the README" && git push -q 2>&1; git log -1 --format='%h %an <%ae> %s' && git status -sb | head -1 && gh repo edit sarvesh-raam/cin-checker --homepage https://sarvesh-raam.github.io/cin-checker/ && gh repo view sarvesh-raam/cin-checker --json visibility,homepageUrl,description --jq .

OUT
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
 README.md | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
983b942 sarvesh-raam <sarveshraam5@gmail.com> Add the live link to the README
## main...origin/main
{"description":"Paste CINs or LLPINs and see which are valid and exactly which part is wrong. A take-home for FileSure.","homepageUrl":"https://sarvesh-raam.github.io/cin-checker/","visibility":"PUBLIC"}
```

Pushed. I'll confirm the rebuild after this push succeeded and the page still serves:

```text

Bash Wait for the second Pages build and recheck
IN
for i in $(seq 1 30); do s=$(gh api repos/sarvesh-raam/cin-checker/pages/builds/latest --jq '.commit[0:7] + " " + .status' 2>/dev/null); echo "$(date +%T) $s"; case "$s" in 983b942\ built|*errored) break;; esac; sleep 10; done; curl -s -o /dev/null -w 'page HTTP %{http_code}\n' https://sarvesh-raam.github.io/cin-checker/; curl -s https://sarvesh-raam.github.io/cin-checker/README.md | grep "Live page"

OUT
18:07:12 983b942 building
18:07:23 983b942 building
18:07:34 983b942 building
18:07:45 983b942 building
18:07:56 983b942 built
page HTTP 200
**Live page:** https://sarvesh-raam.github.io/cin-checker/
```

Live and rebuilt. Last, I'll update my project memory, since the "not deployed" note is now out of date:

```text

Read cin-checker-project.md
Edit cin-checker-project.md
Added 2 lines
Edit cin-checker-project.md
Modified
Edit cin-checker-project.md
Modified
Bash Update the memory index line
IN
cd "/c/Users/sarvesh raam/.claude/projects/d--cin-checker/memory" && sed -i 's#^- \[CIN checker project\](cin-checker-project.md) — .*#- [CIN checker project](cin-checker-project.md) — FileSure take-home; static site, design matters; rules in docs/; live on GitHub Pages, features frozen#' MEMORY.md && cat MEMORY.md

OUT
- [CIN checker project](cin-checker-project.md) — FileSure take-home; static site, design matters; rules in docs/; live on GitHub Pages, features frozen
- [Research: tag confidence](research-tag-confidence.md) — tag claims confirmed/conflict/unverified, show both sides, link sources
- [No co-author trailer](no-coauthor-trailer.md) — never add "Co-Authored-By: Claude" to cin-checker commits
- [Tool recommendation bias](tool-recommendation-bias.md) — rank by fit to user's criteria, flag that Claude isn't neutral on Anthropic tools, consider "none"
Shell cwd was reset to d:\cin-checker
```

Your repo is public at https://github.com/sarvesh-raam/cin-checker and the page is live at https://sarvesh-raam.github.io/cin-checker/. The README now has that link. You didn't need to sign in, because GitHub's command-line tool was already signed in as sarvesh-raam.

Commits (all under your own name and email, with no Claude line):

79a397f: turned-off buttons are now at 70% opacity, as docs/style.md says.

```text
e98677f: the README.
a0b2b6b: an empty .nojekyll file, which I added. Without it, GitHub Pages runs its own site builder (Jekyll) over the files first. With it, the live site is exactly the files I tested.
983b942: the live link in the README.
Privacy check, done before the first push:

```

I searched every version of every file in all 25 commits, plus every commit message. There were no emails, no file paths from your computer, no passwords or keys, no phone numbers and no IP addresses.

Every link in the docs goes to a public source, such as MCA or zaubacorp.

```text
main is the only branch, so the older versions of the commits from before we removed the Claude lines aren't part of the push.
```

Your email is on every commit, but your public GitHub profile already shows it, so nothing new became public.

```text
Checks on the live page:

```

I tested five setups: Chrome on a laptop, Chrome on a Pixel 7, and WebKit (Safari's engine) on an iPhone 15 upright, an iPhone 15 turned sideways, and a small iPhone SE.

All eight files GitHub serves are byte-for-byte the same as the repo, with the right file types.

Fonts: Geist and Geist Mono load on all five, and the screenshots show them.

Icon: it loads on all five. WebKit in a test browser never asks for a tab icon by itself, so I loaded it directly there.

Checker: "Try an example" gives the same results as the local code on all five.

CSV: both downloads are byte-for-byte the same as the local code's files: the example list, and a list with formula-like text in it.

No network requests were made while checking or downloading, so on the live site too, the numbers never leave the browser.

One iPhone screenshot first showed blank rows. A second shot, taken after the page finished drawing, showed every row correctly. It was the same screenshot-timing issue as before, not a problem with the page.

I also added a short description to the GitHub repo and set its website link to the live page. You can change either under the repo's settings.

Still to do: the ai-chats folder. The README already links to it. Once you add it, commit and push as usual, and the site updates itself in about a minute.

---

## My prompt 7

```text
tested on my real iphone. it works well, two small things:

1. in a full page screenshot rows 3 to 8 come out blank. they're fine when i
   scroll. you said before it's only a screenshot thing, but filesure might
   take one too. we only show 500 rows now, so i don't think we need to skip
   drawing them.
2. after i touch a row it stays grey. it should only go grey with a mouse.

fix both, make sure 10,000 lines is still fast on iphone, then commit, push and
check the live page.

if u want check the screenshort ""C:\Users\sarvesh raam\Downloads\IMG_2783.JPG.jpeg"
"C:\Users\sarvesh raam\Downloads\WhatsApp Unknown 2026-12-24 at 10.10.12 PM.zip""
```

---

**Claude:**

I'll start by looking at your screenshot and the CSS rules involved.

```text

Read IMG_2783.JPG.jpeg
Bash Find hover and content-visibility rules, check README
IN
grep -n -E "content-visibility|contain-intrinsic|:hover|hover" src/style.css docs/style.md src/app.js index.html; echo "---"; git status --short; git diff --stat; echo "--- README bytes:"; head -c 120 README.md | od -c | head -8

OUT
src/style.css:18:  --button-hover: #72417e;
src/style.css:20:  --tint-hover: #fcefff;
src/style.css:152:.button.primary:hover { background: var(--button-hover); }
src/style.css:159:.button.secondary:hover { background: var(--tint-hover); }
src/style.css:166:  pointer-events: none; /* no hover colour, so it doesn't look clickable */
src/style.css:170:  background: var(--tint-hover);
src/style.css:305:  content-visibility: auto;          /* long lists: off-screen rows aren't drawn */
src/style.css:306:  contain-intrinsic-size: auto 72px;
src/style.css:325:button.row-head:hover { background: var(--surface); }
docs/style.md:10:- **No fancy animations.** No entrance or scroll effects; only colour changes on hover and focus. FileSure cuts all motion to 1 ms under `prefers-reduced-motion`; we do the same.
docs/style.md:18:| Button hover **[ours]** | `#72417e` | Body text | `#545454` |
docs/style.md:20:| Brand tints: hover background / focus ring | `#fcefff` / `#fbebff` | Borders | `#e5e7eb` |
docs/style.md:58:- **Outline:** 1px `#864d94` border and text, hover background `#fcefff`. FileSure's header "Book a demo" uses `#a860b9`; ours is darker so the text is easy to read.
---
--- README bytes:
0000000 357 273 277   #       C   I   N       a   n   d       L   L   P
0000020   I   N       c   h   e   c   k   e   r  \r  \n  \r  \n  \r  \n
0000040  \r  \n   A       t   a   k   e   -   h   o   m   e       p   r
0000060   o   j   e   c   t       f   o   r       F   i   l   e   S   u
0000100   r   e   .       P   a   s   t   e       C   I   N   s       o
0000120   r       L   L   P   I   N   s   ,       o   n   e       p   e
0000140   r       l   i   n   e   ,       a   n   d       s   e   e    
0000160   w   h   i   c   h       a   r
```

The screenshot shows row 2 drawn and rows 3–8 blank, which matches the content-visibility: auto rule at src/style.css:305 skipping off-screen rows. Next I'll check why git reports README.md unchanged even though it changed on disk, and look inside the zip.

```text
Bash Check recent commits, README state and zip contents
IN
git log --oneline -4 && git status -sb | head -2 && git fetch -q && git log --oneline origin/main -3 && echo "--- committed README tail:" && git show HEAD:README.md | tail -4 | od -c | tail -5; echo "--- zip:"; d="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/zip-iphone"; mkdir -p "$d" && unzip -l "/c/Users/sarvesh raam/Downloads/WhatsApp Unknown 2026-12-24 at 10.10.12 PM.zip"

OUT
112c7d2 Fix README formatting
7c84cc0 Add README
4ce2637 Serve the files as they are on GitHub Pages
79a397f Show turned-off buttons at 70% opacity, as docs/style.md says
## main
112c7d2 Fix README formatting
7c84cc0 Add README
4ce2637 Serve the files as they are on GitHub Pages
--- committed README tail:
0000000   B   u   i   l   t       w   i   t   h       C   l   a   u   d
0000020   e       C   o   d   e   .  \n  \n  \n  \n
0000033
--- zip:
Archive:  /c/Users/sarvesh raam/Downloads/WhatsApp Unknown 2026-12-24 at 10.10.12 PM.zip
  Length      Date    Time    Name
---------  ---------- -----   ----
    82299  2026-12-24 22:10   WhatsApp Image 2026-12-24 at 10.10.04 PM.jpeg
    76643  2026-12-24 22:10   WhatsApp Image 2026-12-24 at 10.10.04 PM (1).jpeg
    75457  2026-12-24 22:10   WhatsApp Image 2026-12-24 at 10.10.05 PM.jpeg
    87280  2026-12-24 22:10   WhatsApp Image 2026-12-24 at 10.10.05 PM (1).jpeg
---------                     -------
   321679                     4 files
```

The history was rewritten since my last push: README, .nojekyll and the live link commits were replaced by 7c84cc0 and 112c7d2, and GitHub matches that. I'll take this as your current state and look only at who authored those commits next.

```text
Bash Show the new commits and extract the zip images
IN
git log -4 --format='=== %h %an <%ae> | %cn <%ce> | %ad%n%B' && git diff 79a397f 112c7d2 --stat && git ls-files | grep -c . && git ls-files .nojekyll; d="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/zip-iphone"; unzip -o -q "/c/Users/sarvesh raam/Downloads/WhatsApp Unknown 2026-12-24 at 10.10.12 PM.zip" -d "$d" && ls "$d"

OUT
=== 112c7d2 sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com> | Thu Dec 24 22:02:14 2026 +0530
Fix README formatting

=== 7c84cc0 sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com> | Thu Dec 24 21:58:25 2026 +0530
Add README

=== 4ce2637 sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com> | Thu Dec 24 18:03:33 2026 +0530
Serve the files as they are on GitHub Pages

An empty .nojekyll turns off GitHub Pages' Jekyll build, so the live
site is exactly the files in the repo.

=== 79a397f sarvesh-raam <sarveshraam5@gmail.com> | sarvesh-raam <sarveshraam5@gmail.com> | Thu Dec 24 18:01:59 2026 +0530
Show turned-off buttons at 70% opacity, as docs/style.md says

 .nojekyll |  0
 README.md | 82 +++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
 2 files changed, 82 insertions(+)
23
.nojekyll
WhatsApp Image 2026-12-24 at 10.10.04 PM (1).jpeg
WhatsApp Image 2026-12-24 at 10.10.04 PM.jpeg
WhatsApp Image 2026-12-24 at 10.10.05 PM (1).jpeg
WhatsApp Image 2026-12-24 at 10.10.05 PM.jpeg
```

Those are your own commits, so I'll leave them as they are. Now the four images from the zip:

```text

Read WhatsApp Image 2026-12-24 at 10.10.04 PM.jpeg
Read WhatsApp Image 2026-12-24 at 10.10.04 PM (1).jpeg
Read WhatsApp Image 2026-12-24 at 10.10.05 PM.jpeg
Read WhatsApp Image 2026-12-24 at 10.10.05 PM (1).jpeg
```

Phone photos confirm the grey-after-tap bug too, so I'm dropping the content-visibility rule to stop blank rows and scoping the hover style to mouse devices. Checking the docs, tests and my earlier timing next.

```text
Bash Find related docs/tests and read the row CSS
IN
grep -n -i -E "off-screen|offscreen|content-vis|screenshot|hover|grey|gray" docs/test-cases.md docs/style.md tests/*.js | head -20; echo "--- rule 22:"; grep -n -A4 "^22\.\|^### 22\|\*\*22" docs/test-cases.md | head -12; echo "--- upstream:"; git rev-parse --abbrev-ref @{u} 2>&1; echo "--- style.css around rows:"; sed -n 298,330p src/style.css

OUT
docs/style.md:3:How the CIN / LLPIN checker should look so it can sit next to FileSure's [compliance check](https://www.filesure.in/tools/compliance-check). Values are copied from FileSure's own CSS (their design tokens), read on 24 December 2026 from the compliance-check page and the home page. **[screenshot]** means it was seen only in screenshots. **[unsure]** means I couldn't confirm it. **[ours]** means it's our choice, not FileSure's. The Reliance company page returned 403 (a Cloudflare bot check), so its look comes from the screenshot plus the same overview that the home page embeds.
docs/style.md:10:- **No fancy animations.** No entrance or scroll effects; only colour changes on hover and focus. FileSure cuts all motion to 1 ms under `prefers-reduced-motion`; we do the same.
docs/style.md:18:| Button hover **[ours]** | `#72417e` | Body text | `#545454` |
docs/style.md:20:| Brand tints: hover background / focus ring | `#fcefff` / `#fbebff` | Borders | `#e5e7eb` |
docs/style.md:22:| Grey band, table header row | `#fafafa` | | |
docs/style.md:33:- **Light grey `#a4a4a4` (2.5:1):** FileSure uses it for small all-caps labels. We use `#6b6e78` instead.
docs/style.md:38:- **Geist** for everything and **Geist Mono** for codes. The company page shows the CIN in mono. **[screenshot]** Fallback: `system-ui, -apple-system, sans-serif`.
docs/style.md:56:- **Primary:** `#864d94` background, white text, 14px weight 600, 40px tall, 24px side padding (16px on phones), 6px corners. Hover `#72417e` **[ours]**; disabled at 70% opacity.
docs/style.md:58:- **Outline:** 1px `#864d94` border and text, hover background `#fcefff`. FileSure's header "Book a demo" uses `#a860b9`; ours is darker so the text is easy to read.
docs/style.md:70:- **Label / value rows (company overview):** a label column 104–140px wide in `#6b6e78`, values in `#192839` weight 500, 12px text, a 1px line between rows. Values that are links are purple. **[screenshot]**
--- rule 22:
```

97:22. \*\*Very big lists are drawn 500 rows at a time.\*\* Under the list, "Show more (N left)" draws the next 500. The counts, the filters and the CSV always cover the whole list: a filter picks its rows from the whole list, then shows the first 500 of them. Changing the filter puts the rows back as they started, open or closed.

```text
98-
99----
100-
101-## 1. Valid CINs and LLPINs
--
177:| 46 | `CIN: L17110MH1973PLC0197866` | Invalid | No CIN found. "L17110MH1973PLC0197866" has 22 characters; a CIN has 21. This looks like a CIN with an extra character. | The label would be ignored, but **22 characters in a row is not a CIN**, so no CIN is cut out of it (rule 4.3). |
178-| 47 | `Z1711AMH19X3PQR01978A` | Invalid | 5 problems. Position 1: found "Z", expected L or U. Position 6: found "A", expected a digit. Position 11: found "X", expected a digit. Positions 13–15: found "PQR", which isn't a company type code. Position 21: found "A", expected a digit. No suggestion. | Every part is broken except the state. The year isn't range-checked, because it isn't a number. |
179-| 48 | `AAA-12345` | Invalid | This looks like an LLPIN but has 5 digits. An LLPIN is 3 letters, a hyphen and 4 digits. | |
180-
181-## 7. Other identifiers
--- upstream:
fatal: no upstream configured for branch 'main'
--- style.css around rows:
  width: fit-content;
  margin: 16px auto 0;
}
.more[hidden] { display: none; }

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
```

Before changing anything, I'll measure the current speed on 10,000 lines so I have numbers to compare against. Here's how my earlier script timed it:

```text

Bash Read the earlier timing script and preview server
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && grep -n -i -E "time|perf|10000|10_000|def |lines" check_fix4.py | head -30; echo ---; cat serve-8001.mjs | head -20

OUT
```

1:\# Fix 4: big lists are drawn 500 rows at a time; counts, filters and the CSV cover everything.

```text
2:import time
10:def big(n):
12:    def line(i):
21:def settle(page):
22:    page.evaluate("new Promise(r => requestAnimationFrame(() => setTimeout(r)))")
25:def timed(page, action):
26:    t0 = time.perf_counter()
29:    return time.perf_counter() - t0
32:def rows(page):
43:        for n in (1200, 10000):
44:            print(f"{name}, {n:,} lines")
50:            t = timed(page, lambda: page.click("button[type=submit]"))
61:                t = timed(page, lambda: more.click())
73:            t = timed(page, lambda: page.click("[data-filter=invalid]"))
77:            t = timed(page, lambda: page.click("[data-filter=warning]"))
90:            t = timed(page, lambda: page.click("[data-filter=all]"))
92:            if n == 10000:
---
// Local preview only: `npm start`, then open http://localhost:8001.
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
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const file = normalize(join(ROOT, path.endsWith('/') ? path + 'index.html' : path));
Shell cwd was reset to d:\cin-checker
Bash Read the timing helpers in the earlier script
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && sed -n 1,35p check_fix4.py

OUT
# Fix 4: big lists are drawn 500 rows at a time; counts, filters and the CSV cover everything.
import time

from playwright.sync_api import sync_playwright

URL = "http://localhost:8001/"
SHOTS = r"C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\tester"


def big(n):
    # every third line invalid (CG), every seventh a warning (listed + private), the rest valid
    def line(i):
        if i % 3 == 0:
            return f"U62013CG2023PTC{i:06d}"
        if i % 7 == 0:
            return f"L62013MH2023PTC{i:06d}"
        return f"U62013MH2023PTC{i:06d}"
    return "\n".join(line(i) for i in range(n))


def settle(page):
    page.evaluate("new Promise(r => requestAnimationFrame(() => setTimeout(r)))")


def timed(page, action):
    t0 = time.perf_counter()
    action()
    settle(page)
    return time.perf_counter() - t0


def rows(page):
    return page.evaluate("""() => {
        const items = [...document.querySelectorAll('#list > li')];
        return { count: items.length, first: items[0]?.dataset.line, last: items.at(-1)?.dataset.line };
Shell cwd was reset to d:\cin-checker
```

I'm starting a separate preview server on port 8001 so yours on 8000 stays untouched, then running one script for the full-page screenshot, the hover checks, and the 10,000-line timings.

```text
Bash Start my preview server on port 8001
IN
node "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs"

OUT
Command running in background with ID: be32nnkzq. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\be32nnkzq.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Write check_rows.py
91 lines
Bash Run the baseline check on the current code
IN
curl -s -o /dev/null -w 'server %{http_code}\n' http://localhost:8001/ && cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python -I -X utf8 check_rows.py before 2>&1

OUT
Exit code 1
server 200

== chrome-laptop [before]  mouse-style hover: True
  rows the browser skipped drawing: none
  row 3 before: rgba(0, 0, 0, 0)
  row 3 with the mouse on it: rgb(250, 250, 250)
Traceback (most recent call last):
  File "C:\Users\sarvesh raam\AppData\Local\Temp\claude\s\592239579789\scratchpad\check_rows.py", line 75, in <module>
    page.fill("#numbers", big(10000))
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\sync_api\_generated.py", line 17698, in fill
    self._sync(
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_sync_base.py", line 111, in _sync
    return task.result()
           ^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_page.py", line 932, in fill
    return await self._main_frame.fill(**locals_to_params(locals()))
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_frame.py", line 641, in fill
    await self._fill(**locals_to_params(locals()))
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_frame.py", line 653, in _fill
    await self._channel.send("fill", self._timeout, locals_to_params(locals()))
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_connection.py", line 78, in send
    return await self._connection.wrap_api_call(
           ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "C:\Users\sarvesh raam\AppData\Local\Programs\Python\Python312\Lib\site-packages\playwright\_impl\_connection.py", line 636, in wrap_api_call
    raise rewrite_error(error, f"{parsed_st['apiName']}: {error}") from None
playwright._impl._errors.TimeoutError: Page.fill: Timeout 30000ms exceeded.
Call log:
  - waiting for locator("#numbers")
 …
```

The script timed out on the 10,000 lines, so I'm checking whether the page hangs when a large list is pasted over existing results, starting with the input handler.

```text
Bash Read the textarea input handler
IN
sed -n 30,60p src/app.js

OUT
let checkedText = ''; // the list as it was when it was last checked

side.innerHTML = renderSample();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  check();
});

// Editing the list after a check keeps the old results, with a line saying they're out of date.
textarea.addEventListener('input', () => {
  stale.hidden = resultsSection.hidden || textarea.value === checkedText;
  // The CSV would have the old list, so it's off until the next check (rule 20).
  const csvButton = filters.querySelector('[data-download]');
  if (csvButton) csvButton.disabled = !stale.hidden;
});

document.querySelector('#example').addEventListener('click', () => {
  const ownList = textarea.value.trim() !== '' && textarea.value !== EXAMPLE;
  if (ownList && !confirm('Replace your list with the example?')) return;
  textarea.value = EXAMPLE;
  check();
});

list.addEventListener('click', (event) => {
  const copyButton = event.target.closest('[data-copy]');
  if (copyButton) copy(copyButton);
  const head = event.target.closest('button.row-head');
  if (head) toggle(head.closest('.row'));
});
```

The handler only does a string comparison, so it's cheap. I'll reproduce the timeout in isolation, timing Playwright's fill against setting the box's value directly:

```text

Bash Isolate why filling 10,000 lines timed out
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && cat > fill_probe.py <<'EOF'
import time, sys
sys.path.insert(0, '.')
from playwright.sync_api import sync_playwright
text = "\n".join(f"U62013MH2023PTC{i:06d}" for i in range(10000))
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome")
    for case in ("empty box", "after example check", "after example check + hover"):
        page = b.new_page(viewport={"width": 1366, "height": 768})
        page.goto("http://localhost:8001/", wait_until="networkidle")
        if case != "empty box":
            page.click("#example"); page.click("button[type=submit]")
        if case.endswith("hover"):
            page.locator("#list button.row-head").nth(2).hover()
        t = time.perf_counter()
        try:
            page.fill("#numbers", text, timeout=60000)
            print(f"{case}: fill {time.perf_counter()-t:.2f}s")
        except Exception as e:
            print(f"{case}: fill FAILED after {time.perf_counter()-t:.1f}s: {str(e).splitlines()[0]}")
        t = time.perf_counter()
        page.evaluate("(v) => { const t = document.querySelector('#numbers'); t.value = v; t.dispatchEvent(new Event('input', {bubbles: true})); }", text)
        print(f"{case}: set value + input event {time.perf_counter()-t:.2f}s")
        page.close()
    b.close()
EOF
python -I -X utf8 fill_probe.py 2>&1 | cut -c1-200

OUT
Command did not complete within its 300s timeout and was moved to the background (ID: bsk9081vf). Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\bsk9081vf.output. You will be notified when it completes. It is running now: do not start a second copy while it runs. No output had been read from it when it was moved. A program that buffers its output, or a pipe into one such as tail, can keep the output file empty until the command finishes. To check interim output, use Read on that file path.
Session cwd remains d:\cin-checker; directory changes made by the backgrounded command do not apply to subsequent commands.
```

The probe has been running for 5 minutes, which is itself a warning sign. Meanwhile I'm setting up a separate copy of the unchanged page on port 8002 so the before-and-after timings stay independent of my edits.

```text
Bash Export the current commit for a baseline server
IN
d="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/site-before"; rm -rf "$d" && mkdir -p "$d" && cd /d/cin-checker && git archive HEAD | tar -x -C "$d" && ls "$d" && sed 's/8001/8002/g' "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs" > "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8002.mjs" && grep -n 8002 "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8002.mjs"; cat "C:/Users/sarvesh raam/AppData/Local/Temp/claude/d5ea4b70feaaaba2/dcd9e61d-fcb4-444b-9c7c-85b0cdb40957/tasks/bsk9081vf.output"

OUT
README.md
docs
fonts
icon.svg
index.html
package.json
scripts
src
tests
```

1:// Local preview only: \`npm start\`, then open http://localhost:8002.

```text
28:}).listen(8002, 'localhost', () => console.log('Preview at http://localhost:8002'));
```

The probe's output is buffered, so nothing shows until it finishes. In the meantime I'll start the baseline server on port 8002:

```text

Bash Serve the unchanged page on port 8002
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/site-before" && node ../serve-8002.mjs

OUT
Command running in background with ID: b6zjr5jp7. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\b6zjr5jp7.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains d:\cin-checker; directory changes made by the backgrounded command do not apply to subsequent commands.
```

The probe has now run over 5 minutes, longer than three 60-second timeouts should allow, so something is hanging. I'll stop it (it's my task) and rerun it unbuffered, so I can see which step stalls:

```text

TaskStop
IN
{
  "task_id": "bsk9081vf"
}
OUT
{"message":"Successfully stopped task: bsk9081vf (cd \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad\" && cat > fill_probe.py <<'EOF'\nimport time, sys\nsys.path.insert(0, '.')\nfrom playwright.sync_api import sync_playwright\ntext = \"\\n\".join(f\"U62013MH2023PTC{i:06d}\" for i in range(10000))\nwith sync_playwright() as p:\n    b = p.chromium.launch(channel=\"chrome\")\n    for case in (\"empty box\", \"after example check\", \"after example check + hover\"):\n        page = b.new_page(viewport={\"wi\n\n... [654 characters truncated] ...\n\nv) => { const t = document.querySelector('#numbers'); t.value = v; t.dispatchEvent(new Event('input', {bubbles: true})); }\", text)\n        print(f\"{case}: set value + input event {time.perf_counter()-t:.2f}s\")\n        page.close()\n    b.close()\nEOF\npython -I -X utf8 fill_probe.py 2>&1 | cut -c1-200)","task_id":"bsk9081vf","task_type":"local_bash","command":"cd \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad\" && cat > fill_probe.py <<'EOF'\nimport time, sys\nsys.path.insert(0, '.')\nfrom playwright.sync_api import sync_playwright\ntext = \"\\n\".join(f\"U62013MH2023PTC{i:06d}\" for i in range(10000))\nwith sync_playwright() as p:\n    b = p.chromium.launch(channel=\"chrome\")\n    for case in (\"empty box\", \"after example check\", \"after example check + hover\"):\n        page = b.new_page(viewport={\"width\": 1366, \"height\": 768})\n        pa\n\n... [615 characters truncated] ...\n\n(v) => { const t = document.querySelector('#numbers'); t.value = v; t.dispatchEvent(new Event('input', {bubbles: true})); }\", text)\n        print(f\"{case}: set value + input event {time.perf_counter()-t:.2f}s\")\n        page.close()\n    b.close()\nEOF\npython -I -X utf8 fill_probe.py 2>&1 | cut -c1-200"}
Bash Probe each step of filling 10,000 lines, unbuffered
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && cat > fill_probe2.py <<'EOF'
import time
from playwright.sync_api import sync_playwright
text = "\n".join(f"U62013MH2023PTC{i:06d}" for i in range(10000))
def step(msg, t0): print(f"  {msg}: {time.perf_counter()-t0:.2f}s", flush=True)
with sync_playwright() as p:
    for engine in ("chrome", "webkit"):
        b = p.chromium.launch(channel="chrome") if engine == "chrome" else p.webkit.launch()
        page = b.new_page(viewport={"width": 1366, "height": 768})
        page.set_default_timeout(20000)
        print(engine, flush=True)
        t = time.perf_counter(); page.goto("http://localhost:8002/", wait_until="networkidle"); step("goto", t)
        t = time.perf_counter()
        page.evaluate("(v) => { const t = document.querySelector('#numbers'); t.value = v; t.dispatchEvent(new Event('input', {bubbles: true})); }", text)
        step("set value + input event", t)
        t = time.perf_counter(); page.click("button[type=submit]"); page.wait_for_selector("#list .pill"); step("Check", t)
        t = time.perf_counter()
        try:
            page.fill("#numbers", text); step("Playwright fill (same text)", t)
        except Exception as e:
            step("Playwright fill FAILED " + str(e).splitlines()[0][:80], t)
        b.close()
EOF
timeout 200 python -u -I -X utf8 fill_probe2.py 2>&1 | cut -c1-160

OUT
chrome
  goto: 0.79s
  set value + input event: 0.02s
  Check: 0.25s
  Playwright fill FAILED Page.fill: Timeout 20000ms exceeded.: 20.01s
webkit
  goto: 0.57s
  set value + input event: 0.01s
  Check: 0.39s
  Playwright fill FAILED Page.fill: Timeout 20000ms exceeded.: 20.02s
Shell cwd was reset to d:\cin-checker
```

Setting the value takes 0.02 s and checking 10,000 lines takes 0.25 s in Chrome and 0.39 s in WebKit, so only Playwright's fill stalls. I'm checking whether the earlier 10,000-line scripts used fill.

```text
Bash See how earlier scripts entered big lists
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && grep -n -E "fill\(|\.value *=|insertText|set_value|paste" check_fix4.py tester_page*.py | head

OUT
check_fix4.py:49:            page.evaluate("t => { document.querySelector('#numbers').value = t; }", big(n))
tester_page.py:20:    # 1. HTML and script in the pasted text must show as text, never run.
tester_page.py:25:    page.fill("#numbers", '<img src=x onerror=alert(1)>\n"><svg onload=alert(2)>\nCIN: L17110MH1973PLC019786 <script>alert(3)</script>')
tester_page.py:38:    page.fill("#numbers", "L17110MH1973PLC019786\nU62013MH2023PTC411571")
tester_page.py:52:            page.evaluate("t => { document.querySelector('#numbers').value = t; }", text)
tester_page.py:69:        page.fill("#numbers", "\n".join(["U72900CG2015PTC123456"] * n))
tester_page.py:74:    page.fill("#numbers", "L17110MH1973PLC019786")
tester_page.py:87:    page.fill("#numbers", "U72900CG2015PTC123456")
tester_page_a.py:24:    page.evaluate("t => { document.querySelector('#numbers').value = t; }", big(50000))
tester_page_b.py:26:        page.fill("#numbers", "\n".join(["U72900CG2015PTC123456"] * n))
Shell cwd was reset to d:\cin-checker
```

Playwright's fill is likely skewing the timing at this size, so I'm timing a real 10,000-line paste through the browser's own path to see how it actually performs.

```text
Bash Time a real paste of 1k, 3k, 10k lines
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && cat > paste_probe.py <<'EOF'
# How long a real paste of N lines takes, through the browser's editing path.
import time
from playwright.sync_api import sync_playwright
def lines(n): return "\n".join(f"U62013MH2023PTC{i:06d}" for i in range(n))
INSERT_JS = """(v) => { const t = document.querySelector('#numbers'); t.focus(); t.select();
  const t0 = performance.now(); document.execCommand('insertText', false, v);
  return [performance.now() - t0, t.value.length === v.length]; }"""
with sync_playwright() as p:
    # Chrome: a real Ctrl+V from the clipboard, and the editing command a paste uses
    b = p.chromium.launch(channel="chrome")
    ctx = b.new_context(viewport={"width": 1366, "height": 768}, permissions=["clipboard-read", "clipboard-write"])
    page = ctx.new_page(); page.goto("http://localhost:8002/", wait_until="networkidle")
    for n in (1000, 3000, 10000):
        page.evaluate("v => navigator.clipboard.writeText(v)", lines(n))
        page.evaluate("document.querySelector('#numbers').value = ''")
        page.focus("#numbers")
        t = time.perf_counter(); page.keyboard.press("Control+V")
        page.wait_for_function(f"document.querySelector('#numbers').value.length === {len(lines(n))}", timeout=120000)
        print(f"chrome laptop: Ctrl+V {n:,} lines -> {time.perf_counter()-t:.2f}s", flush=True)
    b.close()
    for name, launch, opts in (("chrome laptop", lambda: p.chromium.launch(channel="chrome"), dict(viewport={"width": 1366, "height": 768})),
                               ("webkit iphone15", lambda: p.webkit.launch(), p.devices["iPhone 15"])):
        b = launch(); page = b.new_context(**opts).new_page(); page.goto("http://localhost:8002/", wait_until="networkidle")
        for n in (1000, 3000, 10000):
            ms, ok = page.evaluate(INSERT_JS, lines(n))
            print(f"{name}: insertText {n:,} lines -> {ms/1000:.2f}s (all there: {ok})", flush=True)
        b.close()
EOF
timeout 400 python -u -I -X utf8 paste_probe.py 2>&1 | cut -c1-200

OUT
chrome laptop: Ctrl+V 1,000 lines -> 0.05s
chrome laptop: Ctrl+V 3,000 lines -> 0.05s
chrome laptop: Ctrl+V 10,000 lines -> 0.12s
chrome laptop: insertText 1,000 lines -> 0.67s (all there: True)
chrome laptop: insertText 3,000 lines -> 5.93s (all there: True)
chrome laptop: insertText 10,000 lines -> 77.94s (all there: True)
webkit iphone15: insertText 1,000 lines -> 1.08s (all there: True)
webkit iphone15: insertText 3,000 lines -> 8.07s (all there: True)
webkit iphone15: insertText 10,000 lines -> 136.01s (all there: True)
Shell cwd was reset to d:\cin-checker
```

A real 10,000-line paste takes 0.12 s in Chrome, so the stall came from my test tool's line-by-line typing path, not from pasting. I'm checking that the stopped probe left nothing running, then I'll set the value directly.

```text
PowerShell Find leftover processes from my probe scripts
IN
Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'fill_probe|paste_probe|check_rows' } | Select-Object ProcessId, Name, @{n='Cmd';e={$_.CommandLine.Substring(0, [Math]::Min(120, $_.CommandLine.Length))}} | Format-Table -AutoSize

OUT
(PowerShell completed with no output)
```

Nothing left over. Now the baseline run against the unchanged page on port 8002:

```text

Bash Run the baseline on the unchanged page
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && python - <<'EOF'
import pathlib
p = pathlib.Path("check_rows.py")
s = p.read_text(encoding="utf-8")
s = s.replace('page.fill("#numbers", big(10000))',
              "page.evaluate(\"(v) => { const t = document.querySelector('#numbers'); t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); }\", big(10000))")
with open(p, "w", encoding="utf-8", newline="") as f:
    f.write(s)
EOF
grep -n "big(10000)" check_rows.py && timeout 500 python -u -I -X utf8 check_rows.py before http://localhost:8002/ 2>&1 | cut -c1-200

OUT
75:        page.evaluate("(v) => { const t = document.querySelector('#numbers'); t.value = v; t.dispatchEvent(new Event('input', { bubbles: true })); }", big(10000))

== chrome-laptop [before]  mouse-style hover: True
  rows the browser skipped drawing: none
  row 3 before: rgba(0, 0, 0, 0)
  row 3 with the mouse on it: rgb(250, 250, 250)
  10,000 lines: Check 0.21s, rows drawn 500
  Show more x19 to draw all: first 0.07s, slowest 0.34s, last 0.27s, rows 10000
  scroll to the end with all 10,000 drawn: 0.10s
  Invalid filter: 2.05s, rows 500
  All filter: 0.08s, rows 500
  errors: none

== webkit-iphone15 [before]  mouse-style hover: False
  rows the browser skipped drawing: ['2', '3', '4', '5', '6', '7', '8']
  row 3 before: rgba(0, 0, 0, 0)
  row 3 after a tap (now open): rgb(250, 250, 250)
  10,000 lines: Check 0.41s, rows drawn 500
  Show more x21 to draw all: first 0.36s, slowest 0.85s, last 0.67s, rows 10000
  scroll to the end with all 10,000 drawn: 0.13s
  Invalid filter: 0.61s, rows 500
  All filter: 0.24s, rows 500
  errors: none
Shell cwd was reset to d:\cin-checker
```

The baseline reproduces both problems in WebKit on the iPhone 15: rows 2–8 are skipped, and row 3 stays grey after a tap because the emulated phone reports no mouse, so a mouse-only rule would miss it. Next I'll make the two CSS edits.

```text
Edit style.css
Removed 2 lines
Edit style.css
Added 3 lines
```

The tool says style.css changed since I last read it. That's probably just my earlier sed opacity edit, but I'll check the full diff to be sure only my two changes are in it:

```text

Bash Show the full working-tree diff
IN
git diff && git status --short

OUT
warning: in the working copy of 'src/style.css', LF will be replaced by CRLF the next time Git touches it
diff --git a/src/style.css b/src/style.css
index a517a8d..5735af9 100644
--- a/src/style.css
+++ b/src/style.css
@@ -302,8 +302,6 @@ textarea::placeholder { color: var(--text-muted); }
 
 .row {
   border-bottom: 1px solid var(--border);
-  content-visibility: auto;          /* long lists: off-screen rows aren't drawn */
-  contain-intrinsic-size: auto 72px;
 }
 
 .row-head {
@@ -322,7 +320,10 @@ textarea::placeholder { color: var(--text-muted); }
   text-align: left;
 }
 button.row-head { cursor: pointer; touch-action: manipulation; }
-button.row-head:hover { background: var(--surface); }
+/* Grey only under a mouse: on a phone a tapped row would stay grey. */
+@media (hover: hover) {
+  button.row-head:hover { background: var(--surface); }
+}
 
 .row-line {
   grid-area: line;
 M src/style.css
```

Only my two changes. Now the same checks on the changed page:

```text

Bash Run the same checks on the fixed page
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && timeout 500 python -u -I -X utf8 check_rows.py after http://localhost:8001/ 2>&1 | cut -c1-200

OUT
== chrome-laptop [after]  mouse-style hover: True
  rows the browser skipped drawing: none
  row 3 before: rgba(0, 0, 0, 0)
  row 3 with the mouse on it: rgb(250, 250, 250)
  10,000 lines: Check 0.37s, rows drawn 500
  Show more x19 to draw all: first 0.14s, slowest 0.42s, last 0.42s, rows 10000
  scroll to the end with all 10,000 drawn: 0.05s
  Invalid filter: 0.40s, rows 500
  All filter: 0.11s, rows 500
  errors: none

== webkit-iphone15 [after]  mouse-style hover: False
  rows the browser skipped drawing: none
  row 3 before: rgba(0, 0, 0, 0)
  row 3 after a tap (now open): rgba(0, 0, 0, 0)
  10,000 lines: Check 0.46s, rows drawn 500
  Show more x19 to draw all: first 0.30s, slowest 0.47s, last 0.46s, rows 10000
  scroll to the end with all 10,000 drawn: 0.05s
  Invalid filter: 0.61s, rows 500
  All filter: 0.27s, rows 500
  errors: none
Shell cwd was reset to d:\cin-checker
```

Both fixes hold: on the iPhone 15 WebKit no rows are skipped and row 3 stays white after a tap, while the laptop mouse still turns it grey. Next I'm checking the full-page screenshot.

```text
Read after-webkit-iphone15-fullpage.png
Read after-webkit-iphone15-after-tap.png
```

Both screenshots check out: all 8 rows draw fully and the tapped row 3 no longer stays grey. Next I'm adding a fully-drawn check for 500-row batches under rule 22 with a test, and putting the hover change in docs/style.md.

```text
Bash Read style notes on rows, section 10 and page tests
IN
grep -n -i "row" docs/style.md | head -20; echo "--- section 10:"; awk '/^## 10\./,0' docs/test-cases.md | head -30; echo "--- header:"; grep -n -E "88|Cases 54" docs/test-cases.md | head; echo "--- page.test.js:"; cat tests/page.test.js

OUT
22:| Grey band, table header row | `#fafafa` | | |
50:- **Up to 900px wide** (a phone turned sideways, small tablets): one column, with the card under the paste box, 24px below it. Side by side, the box would be too narrow for a CIN. **[ours]**
67:## Tables and rows
```

69:- \*\*Data tables:\*\* full width. The header row is \`\#fafafa\`, 12px weight 600. Cells have 8px × 12px padding and 14px text (12px in compact tables), with a 1px \`\#e5e7eb\` line under each row and none under the last. Numbers are right-aligned.

```text
70:- **Label / value rows (company overview):** a label column 104–140px wide in `#6b6e78`, values in `#192839` weight 500, 12px text, a 1px line between rows. Values that are links are purple. **[screenshot]**
71:- **List rows ("What you'll see" card):** 12px padding top and bottom, a 1px `#f2f2f2` line, a 14px bold name with a 12px line under it, then a pill, then the fee right-aligned. **This is the closest FileSure pattern to our results list.**
```

72:- \*\*Phones:\*\* their tables rearrange into stacked rows instead of scrolling sideways. \*\*\[unsure\]\*\* of the exact width for each table.

```text
--- section 10:
## 10. The page

```

These are checked in \`tests/results.test.js\` and \`tests/page.test.js\`, without a browser. What can only be seen in a browser was checked by hand in Chrome and WebKit (the engine behind Safari).

```text

| # | Input | What the user sees | Notes |
|---|---|---|---|
| 67 | A line of 100 `x` characters | The row shows the first 60, then "…". | Rule 18. |
| 68 | `CIN: L17110MH1973PLC019786`, then a space and a 76-character address | Ignored: "CIN:" and the first 60 characters of the address, then "…". | Rule 18. |
| 69 | 20 invalid numbers, then 21 invalid numbers (plus any number of valid ones) | 20: they start open. 21: they start closed, each with a one-line reason. | Rule 19. Valid rows don't count towards the 20. |
| 70 | `U72900CG2015PTC123456` in a big list | State (positions 7–8): found "CG", expected an MCA state or ROC code, such as MH or DL. CG is the ISO code for Chhattisgarh; MCA uses CT. | The same words as in the open row, kept to one line. |
| 71 | `L1711OMH1973PLCO19786` in a big list | 2 problems. Industry code (position 6): found "O", expected a digit. | |
| 72 | `27ABCCD1234E1Z5` and `L72900KA2015PTC123456` in a big list | The GSTIN message; the "Listed (L) but a private company (PTC)…" warning. | A message or a warning is the reason when there's no problem. |
| 73 | `CIN: L17110MH1973PLC019786`, then Download CSV | A header row, then `"1","CIN: L17110MH1973PLC019786","L17110MH1973PLC019786","Valid format","Listed","Maharashtra","1973","Public limited company","","","Ignored: “CIN:”"` | Rule 20. |
| 74 | `=HYPERLINK("http://example.com","Click")` and lines starting with `+`, `-`, `@`, a tab, a space or `＝` | Each "As pasted" cell starts with `'`, and the quotes inside are doubled, so nothing runs as a formula. | Rule 20. CSV injection. |
| 75 | Any list | The file starts with a byte-order mark, lines end with CR LF, and a comma inside a cell doesn't start a new column. | Rule 20. What Excel expects. |
| 80 | The page's script fails to load (for example, an older iPhone that can't read it), then Check | The message under the box, and both buttons are off. The address bar stays the same, and the list stays in the box. | Rule 21. In a browser: checked by making app.js fail. With JavaScript turned off there's no message, but Check only adds "?" to the address. |
| 86 | Check a list, then edit it | The line "The list has changed. Check again to update these results." shows, and Download CSV is off. Undo the edit, or check again: it's on again. | Rule 20. In a browser. |
| 87 | 1,200 lines, every third one invalid | 500 rows, then "Show more (700 left)". The counts say 1,200 checked, 400 invalid. The Invalid filter shows all 400, from the whole list, with no Show more. The CSV has all 1,200 rows. | Rule 22. The drawing was checked in a browser, also with 10,000 lines in WebKit. |
| 88 | Try an example | 8 lines, which fit the 8-line box with no scrolling. FileSure's CIN first (case 79), and at least one Valid format, one Valid format + warning and one Invalid. | Was 9 lines, so the last one was hidden. |
--- header:
```

3:This file has two parts: the agreed rules for the checker, and 88 test inputs with expected results worked out from those rules. All open questions were decided on 24 December 2026. Cases 54–88 were added after the first build. The research behind the rules is in \[cin-format.md\](cin-format.md).

```text
114:| 10 | `L19201MH1959GOI011388` | Valid format | Listed · Maharashtra · 1959 · Central Government company · … | Real (Indian Oil). Listed + government company is normal, so no warning. |
163:| 37 | `L19201MH1959GO1011388` | Invalid | Position 15: found the digit "1", expected a letter. Did you mean "I"? Suggested: `L19201MH1959GOI011388` | A real typo: a news article printed Indian Oil's CIN this way. |
241:| 88 | Try an example | 8 lines, which fit the 8-line box with no scrolling. FileSure's CIN first (case 79), and at least one Valid format, one Valid format + warning and one Invalid. | Was 9 lines, so the last one was hidden. |
--- page.test.js:
// Tests for index.html that need no browser. Case numbers are from docs/test-cases.md,
// section 10. How the page behaves in a browser is checked by hand (see the cases).

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('#80 if the script can\'t run, the list never goes into the address bar', () => {
  // A form only sends boxes that have a name, so a box with no name stays on the page.
  const box = html.match(/<textarea[^>]*>/)[0];
  assert.doesNotMatch(box, /\sname=/);
});

test('#80 if the script can\'t run, the page says it couldn\'t load', () => {
  assert.match(html, /This page couldn\\u2019t load\. Reload it, or try an up-to-date browser\./);
  const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
  assert.match(app, /^window\.pageReady = true;$/m);
});
```

I'll add to rule 22, add case 89 with a no-browser test that keeps the skip-drawing rule from coming back, and add the mouse-only note to the style doc. First, reading the exact lines:

```text

Read test-cases.md (lines 1-4)
Read style.md (lines 8-11)
Read page.test.js
```

I'm making two separate commits: first I'm temporarily removing the hover change from style.css so the blank-rows fix commits cleanly, then I'll restore the hover change for the second commit.

```text
Edit style.css
Removed 3 lines
Edit test-cases.md
Modified
Edit test-cases.md
Modified
Edit test-cases.md
Added 1 line
Edit page.test.js
Modified
Edit page.test.js
Added 6 lines
```

Updating the case count in your README (88 → 89) to match, then running the tests:

```text

Bash Update README case count and run tests
IN
sed -i 's/and 88 test cases/and 89 test cases/' README.md && git diff --stat && git diff README.md | cat -A | grep -E '^[-+][^-+]' ; npm test 2>&1 | grep -E "^ℹ (tests|pass|fail)|^not ok|#89"

OUT
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/style.css', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/page.test.js', LF will be replaced by CRLF the next time Git touches it
 README.md          | 2 +-
 docs/test-cases.md | 5 +++--
 src/style.css      | 2 --
 tests/page.test.js | 8 +++++++-
 4 files changed, 11 insertions(+), 6 deletions(-)
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
✔ #89 every row is drawn, so a full-page screenshot shows them all (0.339ms)
ℹ tests 90
ℹ pass 90
ℹ fail 0
[This command modified 1 file you've previously read: README.md. Call Read before editing.]
```

90 tests pass, and the README change is that one line. The new test would have caught the old CSS, which has content-visibility in it. Committing the first fix:

```text

Bash Commit the blank-rows fix
IN
git show HEAD:src/style.css | grep -c content-visibility; git add README.md docs/test-cases.md src/style.css tests/page.test.js && git commit -q -F - <<'EOF'
Draw every row, so a full-page screenshot shows them all

Rows off screen were skipped (content-visibility: auto), so a full-page
screenshot on an iPhone showed them blank. With at most 500 rows drawn
at a time, skipping isn't needed: 10,000 lines still check in under half
a second in WebKit at iPhone size. Rule 22, case 89.
EOF
git log -1 --format='%h %an <%ae>%n%B' && git status --short

OUT
1
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'docs/test-cases.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/style.css', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tests/page.test.js', LF will be replaced by CRLF the next time Git touches it
db8e775 sarvesh-raam <sarveshraam5@gmail.com>
Draw every row, so a full-page screenshot shows them all

Rows off screen were skipped (content-visibility: auto), so a full-page
screenshot on an iPhone showed them blank. With at most 500 rows drawn
at a time, skipping isn't needed: 10,000 lines still check in under half
a second in WebKit at iPhone size. Rule 22, case 89.
```

Now putting the hover change back, with its line in the style doc:

```text

Edit style.css
Added 3 lines
Edit style.md
Modified
```

The working tree is back to the exact state I tested. I'll run the full check once more, both to confirm and to get a second set of timings:

```text

Bash Rerun tests and the browser check with both fixes
IN
git diff --stat && npm test 2>&1 | grep -E "^ℹ (pass|fail)"; cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && timeout 500 python -u -I -X utf8 check_rows.py after2 http://localhost:8001/ 2>&1 | cut -c1-200

OUT
warning: in the working copy of 'docs/style.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/style.css', LF will be replaced by CRLF the next time Git touches it
 docs/style.md | 2 +-
 src/style.css | 5 ++++-
 2 files changed, 5 insertions(+), 2 deletions(-)
ℹ pass 90
ℹ fail 0

== chrome-laptop [after2]  mouse-style hover: True
  rows the browser skipped drawing: none
  row 3 before: rgba(0, 0, 0, 0)
  row 3 with the mouse on it: rgb(250, 250, 250)
  10,000 lines: Check 0.27s, rows drawn 500
  Show more x19 to draw all: first 0.10s, slowest 0.36s, last 0.36s, rows 10000
  scroll to the end with all 10,000 drawn: 0.05s
  Invalid filter: 0.38s, rows 500
  All filter: 0.13s, rows 500
  errors: none

== webkit-iphone15 [after2]  mouse-style hover: False
  rows the browser skipped drawing: none
  row 3 before: rgba(0, 0, 0, 0)
  row 3 after a tap (now open): rgba(0, 0, 0, 0)
  10,000 lines: Check 0.50s, rows drawn 500
  Show more x19 to draw all: first 0.28s, slowest 0.45s, last 0.45s, rows 10000
  scroll to the end with all 10,000 drawn: 0.04s
  Invalid filter: 0.64s, rows 500
  All filter: 0.29s, rows 500
  errors: none
Shell cwd was reset to d:\cin-checker
```

The numbers are steady. Committing the hover fix, then pushing. GitHub is at your 112c7d2, so this is a plain push on top of it, with no rewriting:

```text

Bash Commit the hover fix and push to GitHub
IN
git add docs/style.md src/style.css && git commit -q -F - <<'EOF'
Turn a row grey on hover only with a mouse

On an iPhone a tapped row kept the hover grey until something else was
tapped. The grey is now inside @media (hover: hover), so it only shows
under a mouse or trackpad.
EOF
git log -1 --format='%h %an <%ae>%n%B' && git fetch -q && git log --oneline origin/main..main && git merge-base --is-ancestor origin/main main && echo "fast-forward: yes" && git push -u origin main 2>&1 | tail -2

OUT
warning: in the working copy of 'docs/style.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/style.css', LF will be replaced by CRLF the next time Git touches it
8f1a19e sarvesh-raam <sarveshraam5@gmail.com>
Turn a row grey on hover only with a mouse

On an iPhone a tapped row kept the hover grey until something else was
tapped. The grey is now inside @media (hover: hover), so it only shows
under a mouse or trackpad.

8f1a19e Turn a row grey on hover only with a mouse
db8e775 Draw every row, so a full-page screenshot shows them all
fast-forward: yes
   112c7d2..8f1a19e  main -> main
branch 'main' set up to track 'origin/main'.
Pushed. Waiting for GitHub Pages to rebuild:

Bash Wait for the Pages build and compare live files
IN
for i in $(seq 1 30); do s=$(gh api repos/sarvesh-raam/cin-checker/pages/builds/latest --jq '.commit[0:7] + " " + .status' 2>/dev/null); echo "$(date +%T) $s"; case "$s" in 8f1a19e\ built|*errored) break;; esac; sleep 10; done; cd /d/cin-checker && for f in src/style.css index.html; do curl -s "https://sarvesh-raam.github.io/cin-checker/$f" | cmp -s - <(git show HEAD:$f) && echo "$f live = HEAD" || echo "$f DIFFERENT"; done

OUT
22:32:16 8f1a19e building
22:32:26 8f1a19e building
22:32:37 8f1a19e building
22:32:47 8f1a19e building
22:32:58 8f1a19e building
22:33:09 8f1a19e built
src/style.css live = HEAD
index.html live = HEAD
```

The live style.css matches the new commit. Now the same checks on the real page, plus last round's full live check (fonts, icon, checker and CSV on five devices) to make sure nothing else changed:

```text

Bash Run both browser checks against the live site
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && timeout 500 python -u -I -X utf8 check_rows.py live https://sarvesh-raam.github.io/cin-checker/ 2>&1 | cut -c1-200 && echo "=================" && timeout 300 python -u -I -X utf8 check_live.py 2>&1 | grep -E "^==|match local|same as local|requests while|problems|fonts:" | cut -c1-170

OUT
== chrome-laptop [live]  mouse-style hover: True
  rows the browser skipped drawing: none
  row 3 before: rgba(0, 0, 0, 0)
  row 3 with the mouse on it: rgb(250, 250, 250)
  10,000 lines: Check 0.23s, rows drawn 500
  Show more x19 to draw all: first 0.11s, slowest 0.33s, last 0.33s, rows 10000
  scroll to the end with all 10,000 drawn: 0.05s
  Invalid filter: 0.35s, rows 500
  All filter: 0.11s, rows 500
  errors: none

== webkit-iphone15 [live]  mouse-style hover: False
  rows the browser skipped drawing: none
  row 3 before: rgba(0, 0, 0, 0)
  row 3 after a tap (now open): rgba(0, 0, 0, 0)
  10,000 lines: Check 0.45s, rows drawn 500
  Show more x19 to draw all: first 0.32s, slowest 0.40s, last 0.40s, rows 10000
  scroll to the end with all 10,000 drawn: 0.04s
  Invalid filter: 0.58s, rows 500
  All filter: 0.26s, rows 500
  errors: none
=================
== chrome-laptop (1366x768)
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
== chrome-pixel7 (412x839)
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
== webkit-iphone15 (393x659)
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
== webkit-iphone15-sideways (734x343)
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
== webkit-iphoneSE (320x568)
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
Shell cwd was reset to d:\cin-checker
```

Everything passes on the live site. One last look at the live full-page screenshot, since that's the picture FileSure might take:

```text

Read live-webkit-iphone15-fullpage.png
```

All 8 rows are drawn on the live page too. Stopping my two preview servers (yours on port 8000 stays as it was):

```text

TaskStop
IN
{
  "task_id": "be32nnkzq"
}
OUT
{"message":"Successfully stopped task: be32nnkzq (node \"C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\")","task_id":"be32nnkzq","task_type":"local_bash","command":"node \"C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\""}
TaskStop
IN
{
  "task_id": "b6zjr5jp7"
}
OUT
{"message":"Successfully stopped task: b6zjr5jp7 (cd \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/site-before\" && node ../serve-8002.mjs)","task_id":"b6zjr5jp7","task_type":"local_bash","command":"cd \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/site-before\" && node ../serve-8002.mjs"}
Edit cin-checker-project.md
Modified
```

Both fixes are live at https://sarvesh-raam.github.io/cin-checker/. I committed and pushed them on top of your two README commits, without changing your history.

What changed (two small CSS edits, one commit each):

```text

db8e775, blank rows: I removed the content-visibility rule, so every row on the page is fully drawn. I also added a sentence to rule 22, a new case 89 with a test, and changed the case count in your README from 88 to 89.
```

8f1a19e, grey after a tap: the row's grey now only applies on devices with a mouse or trackpad. iPhones don't count as having one, so a tapped row stays white. There's a line about it in docs/style.md.

How I checked: I used WebKit (Safari's engine) at iPhone 15 size, before the change, after it, and on the live page.

Before, rows 2–8 were skipped and a tapped row stayed grey, the same as on your phone.

After, no rows are skipped and a tapped row doesn't go grey. On the laptop the mouse still turns rows grey.

The live full-page screenshot shows all 8 rows.

```text
All 90 tests pass.
```

The full live check also passed again on all five devices: fonts, icon, checker results and both CSV files.

10,000 lines, WebKit at iPhone size (in seconds):

```text

Before	After	Live
Check	0.41	0.46–0.50	0.45
Slowest "Show more"	0.85	0.45	0.40
Invalid filter	0.61	0.61–0.64	0.58
All filter	0.24	0.27–0.29	0.26
```

So it's still under a second everywhere. These are timings from my laptop, not from a real iPhone.

```text

Three things to know:

```

Pasting 10,000 lines on your iPhone is worth one try. A real paste in Chrome takes 0.12 s. I can't do a real paste in the test version of Safari, and my test tool's way of typing text in took over 2 minutes there. A real paste doesn't work that way, but only your phone can confirm it. Nothing I changed affects pasting.

Your README: I left your version as it is, apart from the case count. The "Run it" code box now has blank lines inside it, which show up on GitHub. If that was unintended, it's a quick fix.

The buttons probably have the same problem. "Try an example", "Download CSV" and "Copy" are likely to stay tinted after a tap on an iPhone, for the same reason the rows stayed grey. I didn't change them, because you asked me to report new findings and fix only when asked. The fix would be the same small CSS wrapper.

Should I make the buttons tint only with a mouse too, then commit, push and check it on the live page?

---

## My prompt 8

```text
yes, do the same for the buttons. also remove the extra blank lines in the
readme, don't change any words. then commit, push and check the live page.
after this we're done.
```

---

**Claude:**

```text
Starting with the button rules:

Bash Read the button hover rules and README start
IN
grep -n ":hover" src/style.css && sed -n 140,175p src/style.css && echo "--- README first bytes in HEAD:" && git show HEAD:README.md | head -c 3 | od -An -c && git status --short

OUT
152:.button.primary:hover { background: var(--button-hover); }
159:.button.secondary:hover { background: var(--tint-hover); }
325:  button.row-head:hover { background: var(--surface); }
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
.button:disabled {
  opacity: 0.7;
  pointer-events: none; /* no hover colour, so it doesn't look clickable */
}
.button[aria-pressed="true"] {
  border-color: var(--button);
  background: var(--tint-hover);
  color: var(--button);
}

:focus-visible {
  outline: 2px solid var(--accent);
--- README first bytes in HEAD:
 357 273 277
```

Two button hover rules, primary and secondary. I'll group them in one mouse-only block, the same way as the row, and update the style note to cover rows and buttons:

```text

Edit style.css
Added 3 lines
Edit style.md
Modified
```

Now I'll check the buttons in a browser: before (the current live commit) and after (my change). I'll refresh the baseline copy to the current commit and start both preview servers:

```text

Bash Export the current commit as the baseline copy
IN
d="/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/site-before"; rm -rf "$d" && mkdir -p "$d" && cd /d/cin-checker && git archive HEAD | tar -x -C "$d" && grep -c "button.primary:hover { background" "$d/src/style.css" && git log -1 --format=%h

OUT
1
8f1a19e
Bash Start my preview server on port 8001
IN
node "C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs"

OUT
Command running in background with ID: bbkabevp7. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\bbkabevp7.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Bash Serve the baseline copy on port 8002
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/site-before" && node ../serve-8002.mjs

OUT
Command running in background with ID: b5nzm6v7v. Output is being written to: C:\Users\sarvesh raam\AppData\Local\Temp\claude\d5ea4b70feaaaba2\dcd9e61d-fcb4-444b-9c7c-85b0cdb40957\tasks\b5nzm6v7v.output. You will be notified when it completes — do not poll that file or sleep while waiting. Read the file only if the user asks for progress, or if you need a line it prints before you can go on, such as a server's ready line or port.
Session cwd remains d:\cin-checker; directory changes made by the backgrounded command do not apply to subsequent commands.
Write check_buttons.py
44 lines
Bash Compare button hover colours before and after
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && curl -s -o /dev/null -w '8001 %{http_code}  ' http://localhost:8001/ && curl -s -o /dev/null -w '8002 %{http_code}\n' http://localhost:8002/ && echo "##### BEFORE" && timeout 200 python -u -I -X utf8 check_buttons.py http://localhost:8002/ 2>&1 | cut -c1-200 && echo "##### AFTER" && timeout 200 python -u -I -X utf8 check_buttons.py http://localhost:8001/ 2>&1 | cut -c1-200

OUT
8001 200  8002 200
##### BEFORE

== chrome-laptop, mouse  http://localhost:8002/
  Check numbers   rest purple   | mouse on it: DARK purple (hover)  | mouse away: purple
  Try an example  rest white    | mouse on it: PINK tint (hover)    | mouse away: white
  Download CSV    rest white    | mouse on it: PINK tint (hover)    | mouse away: white
  Copy            rest white    | mouse on it: PINK tint (hover)    | mouse away: white
  errors: none

== webkit-iphone15, tap  http://localhost:8002/
  Check numbers   rest purple   | after a tap: DARK purple (hover)
  Try an example  rest white    | after a tap: PINK tint (hover)
  Download CSV    rest white    | after a tap: PINK tint (hover)
  Copy            rest white    | after a tap: PINK tint (hover)
  errors: none
##### AFTER

== chrome-laptop, mouse  http://localhost:8001/
  Check numbers   rest purple   | mouse on it: DARK purple (hover)  | mouse away: purple
  Try an example  rest white    | mouse on it: PINK tint (hover)    | mouse away: white
  Download CSV    rest white    | mouse on it: PINK tint (hover)    | mouse away: white
  Copy            rest white    | mouse on it: PINK tint (hover)    | mouse away: white
  errors: none

== webkit-iphone15, tap  http://localhost:8001/
  Check numbers   rest purple   | after a tap: purple
  Try an example  rest white    | after a tap: white
  Download CSV    rest white    | after a tap: white
  Copy            rest white    | after a tap: white
  errors: none
Shell cwd was reset to d:\cin-checker
```

Hover colours now clear after a tap in WebKit on all four buttons, and the mouse still works on the laptop. I'm looking at the README's blank lines next.

````text
Bash Run tests and show README lines with blanks marked
IN
npm test 2>&1 | grep -E "^ℹ (pass|fail)"; git show HEAD:README.md | cat -n | sed 's/^ *\([0-9]*\)\t$/\1\t(blank)/' | cut -c1-90

OUT
ℹ pass 90
ℹ fail 0
     1	\u{FEFF}# CIN and LLPIN checker
2	(blank)
3	(blank)
4	(blank)
     5	A take-home project for FileSure. Paste CINs or LLPINs, one per line, and see which
6	(blank)
7	(blank)
8	(blank)
     9	**Live page:** https://sarvesh-raam.github.io/cin-checker/
10	(blank)
11	(blank)
12	(blank)
    13	## Run it
14	(blank)
15	(blank)
16	(blank)
    17	You need Node.js (tested with v24). There is nothing to install.
18	(blank)
19	(blank)
20	(blank)
    21	```
22	(blank)
    23	npm start    # preview at http://localhost:8000
24	(blank)
    25	npm test     # runs the tests in tests/
26	(blank)
    27	```
28	(blank)
29	(blank)
30	(blank)
    31	Open the page through a server, as above. Opening `index.html` straight from disk s
32	(blank)
33	(blank)
34	(blank)
    35	## Where things are
36	(blank)
37	(blank)
38	(blank)
    39	- [`docs/test-cases.md`](docs/test-cases.md): the 22 rules the checker follows, and
40	(blank)
    41	- [`docs/cin-format.md`](docs/cin-format.md): the research behind the rules, with s
42	(blank)
    43	- [`docs/style.md`](docs/style.md): how the page matches filesure.in's look.
44	(blank)
    45	- `src/checker.js` holds the checking logic, with no page code. `src/results.js` ho
46	(blank)
47	(blank)
48	(blank)
    49	## Why plain JavaScript and no backend
50	(blank)
51	(blank)
52	(blank)
    53	A CIN check only reads the number's format, so all of it can run in the browser. **
54	(blank)
55	(blank)
56	(blank)
    57	## FileSure's header and footer
58	(blank)
59	(blank)
60	(blank)
    61	I left them out on purpose. The page is meant to sit inside filesure.in, which woul
62	(blank)
63	(blank)
64	(blank)
    65	## Known limits
66	(blank)
67	(blank)
68	(blank)
    69	- **"Valid format" only means the format is right.** It doesn't confirm that the co
70	(blank)
    71	- **"COMPANIES ACT-2013" in capitals counts as a number.** ACT-2013 looks exactly l
72	(blank)
73	(blank)
74	(blank)
    75	## How it was built
76	(blank)
77	(blank)
78	(blank)
    79	Built with Claude Code.
80	(blank)
81	(blank)
82	(blank)
````

Every second line (2, 4, 6 … 82) is a blank line I added, so I'm removing those and checking that only blank lines go and the words stay the same.

```text
Bash Remove the added blank lines and verify words unchanged
IN
python -I -X utf8 - <<'EOF'
import subprocess
old = subprocess.run(["git", "show", "HEAD:README.md"], capture_output=True, check=True).stdout.decode("utf-8")
lines = old.split("\n")
if lines[-1] == "":
    lines = lines[:-1]           # the file's final newline
removed = lines[1::2]            # lines 2, 4, 6, ... (1-based)
assert all(l.strip() == "" for l in removed), "a line to remove isn't blank"
kept = lines[0::2]
while kept and kept[-1].strip() == "":
    kept.pop()                   # no blank lines at the end
new = "\n".join(kept) + "\n"
assert old.split() == new.split(), "words changed"
with open("README.md", "w", encoding="utf-8", newline="") as f:
    f.write(new)
print(f"removed {len(lines) - len(kept)} blank lines; {len(kept)} lines left; words identical: {old.split() == new.split()}")
EOF
echo "--- every changed line in the diff:"; git diff -U0 README.md | grep -E '^[-+]' | grep -vE '^(---|\+\+\+)' | sort | uniq -c; echo "--- words, old vs new:"; diff <(git show HEAD:README.md | tr -s '[:space:]' '\n') <(tr -s '[:space:]' '\n' < README.md) && echo "identical"

OUT
removed 42 blank lines; 40 lines left; words identical: True
--- every changed line in the diff:
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
     42 -
--- words, old vs new:
identical
```

The diff is exactly 42 removed empty lines, and the words are identical. Here's the result, 40 lines like the original:

```text

Bash Show the cleaned README
IN
cat README.md

OUT
# CIN and LLPIN checker

```

A take-home project for FileSure. Paste CINs or LLPINs, one per line, and see which are valid and exactly which part is wrong. Common typos get a suggested fix, and the results can be filtered and downloaded as a CSV for Excel.

```text

**Live page:** https://sarvesh-raam.github.io/cin-checker/

## Run it

```

You need Node.js (tested with v24). There is nothing to install.

````text

```
npm start    # preview at http://localhost:8000
npm test     # runs the tests in tests/
```

````

Open the page through a server, as above. Opening \`index.html\` straight from disk shows "This page couldn't load", because browsers don't load the page's scripts from a file. Any static host works, with no build step.

```text

## Where things are

- [`docs/test-cases.md`](docs/test-cases.md): the 22 rules the checker follows, and 89 test cases with their expected results. Every behaviour traces back to a numbered rule.
- [`docs/cin-format.md`](docs/cin-format.md): the research behind the rules, with sources. Each claim is marked confirmed, conflicting or unverified.
- [`docs/style.md`](docs/style.md): how the page matches filesure.in's look.
- `src/checker.js` holds the checking logic, with no page code. `src/results.js` holds the words shown for each result and the CSV. `src/app.js` draws the page.

## Why plain JavaScript and no backend

```

A CIN check only reads the number's format, so all of it can run in the browser. \*\*The numbers never leave the browser:\*\* nothing is sent to a server or stored. With no framework, build step or dependencies, the page runs on any static host, and the code can be read from top to bottom.

```text

## FileSure's header and footer

```

I left them out on purpose. The page is meant to sit inside filesure.in, which would add its own. The one footer line only says that this is a take-home project, not an official FileSure page.

```text

## Known limits

- **"Valid format" only means the format is right.** It doesn't confirm that the company exists or that this is still its CIN. MCA's master data is the place to check that.
- **"COMPANIES ACT-2013" in capitals counts as a number.** ACT-2013 looks exactly like a real LLPIN, so a line with a CIN and "COMPANIES ACT-2013" is reported as having two numbers. Written as "Companies Act-2013", it's ignored.

## How it was built

Built with Claude Code.
```

Exactly as intended. Committing the two changes separately and pushing:

```text

Bash Commit buttons and README separately, then push
IN
git add src/style.css docs/style.md && git commit -q -F - <<'EOF'
Show button hover colours only with a mouse

On an iPhone a tapped button (Check numbers, Try an example, Download
CSV, Copy) kept its hover colour until something else was tapped, the
same as the rows did. Both hover colours are now inside
@media (hover: hover).
EOF
git add README.md && git commit -q -m "Remove the extra blank lines in the README" && git log -3 --format='%h %an <%ae> %s' && git status --short && git fetch -q && git merge-base --is-ancestor origin/main main && echo "fast-forward: yes" && git push 2>&1 | tail -1

OUT
warning: in the working copy of 'docs/style.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/style.css', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
aa4ffb3 sarvesh-raam <sarveshraam5@gmail.com> Remove the extra blank lines in the README
b54949a sarvesh-raam <sarveshraam5@gmail.com> Show button hover colours only with a mouse
8f1a19e sarvesh-raam <sarveshraam5@gmail.com> Turn a row grey on hover only with a mouse
fast-forward: yes
   8f1a19e..aa4ffb3  main -> main
Bash Wait for Pages build, compare live files, check README render
IN
for i in $(seq 1 30); do s=$(gh api repos/sarvesh-raam/cin-checker/pages/builds/latest --jq '.commit[0:7] + " " + .status' 2>/dev/null); echo "$(date +%T) $s"; case "$s" in aa4ffb3\ built|*errored) break;; esac; sleep 10; done; cd /d/cin-checker && for f in src/style.css README.md index.html; do curl -s "https://sarvesh-raam.github.io/cin-checker/$f" | cmp -s - <(git show HEAD:$f) && echo "$f live = HEAD" || echo "$f DIFFERENT"; done; echo "--- README as GitHub renders it:"; gh api -H "Accept: application/vnd.github.html" repos/sarvesh-raam/cin-checker/readme | grep -o -E '<pre>.{0,140}|<li>.{0,50}' | head -8

OUT
22:55:47 aa4ffb3 building
22:55:57 aa4ffb3 building
22:56:08 aa4ffb3 building
22:56:19 aa4ffb3 built
src/style.css live = HEAD
README.md live = HEAD
index.html live = HEAD
--- README as GitHub renders it:
<li><a href="docs/test-cases.md"><code>docs/test-cases
<li><a href="docs/cin-format.md"><code>docs/cin-format
<li><a href="docs/style.md"><code>docs/style.md</code>
<li><code>src/checker.js</code> holds the checking log
<li><strong>"Valid format" only means the format is ri
<li><strong>"COMPANIES ACT-2013" in capitals counts as
```

The live files match the new commit. GitHub renders the lists tight again (no paragraph spacing inside the items). I'll check the code box too:

```text

Bash Show the rendered README code box contents
IN
gh api -H "Accept: application/vnd.github.html" repos/sarvesh-raam/cin-checker/readme | tr '\n' '~' | grep -o -E '<code>npm start.{0,120}' | sed 's/~/⏎/g'

OUT
<code>npm start    # preview at http://localhost:8000⏎npm test     # runs the tests in tests/⏎</code></pre></div>⏎<p dir="auto">Open th
```

The code box is back to two lines with no blank lines. Now the live page: the button check, the row check (blank rows, row grey, 10,000 lines), and the full five-device check:

```text

Bash Run all three browser checks on the live site
IN
cd "/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad" && L=https://sarvesh-raam.github.io/cin-checker/ && timeout 200 python -u -I -X utf8 check_buttons.py $L 2>&1 | cut -c1-200 && echo "=================" && timeout 500 python -u -I -X utf8 check_rows.py live2 $L 2>&1 | grep -E "^==|skipped|row 3 (with|after)|Check|Show more|filter|errors" | cut -c1-170 && echo "=================" && timeout 300 python -u -I -X utf8 check_live.py 2>&1 | grep -E "^==|match local|same as local|requests while|problems|fonts:|icon:" | cut -c1-150

OUT
== chrome-laptop, mouse  https://sarvesh-raam.github.io/cin-checker/
  Check numbers   rest purple   | mouse on it: DARK purple (hover)  | mouse away: purple
  Try an example  rest white    | mouse on it: PINK tint (hover)    | mouse away: white
  Download CSV    rest white    | mouse on it: PINK tint (hover)    | mouse away: white
  Copy            rest white    | mouse on it: PINK tint (hover)    | mouse away: white
  errors: none

== webkit-iphone15, tap  https://sarvesh-raam.github.io/cin-checker/
  Check numbers   rest purple   | after a tap: purple
  Try an example  rest white    | after a tap: white
  Download CSV    rest white    | after a tap: white
  Copy            rest white    | after a tap: white
  errors: none
=================
== chrome-laptop [live2]  mouse-style hover: True
  rows the browser skipped drawing: none
  row 3 with the mouse on it: rgb(250, 250, 250)
  10,000 lines: Check 0.23s, rows drawn 500
  Show more x19 to draw all: first 0.11s, slowest 0.34s, last 0.34s, rows 10000
  Invalid filter: 0.37s, rows 500
  All filter: 0.11s, rows 500
  errors: none
== webkit-iphone15 [live2]  mouse-style hover: False
  rows the browser skipped drawing: none
  row 3 after a tap (now open): rgba(0, 0, 0, 0)
  10,000 lines: Check 0.42s, rows drawn 500
  Show more x19 to draw all: first 0.25s, slowest 0.38s, last 0.38s, rows 10000
  Invalid filter: 0.53s, rows 500
  All filter: 0.25s, rows 500
  errors: none
=================
== chrome-laptop (1366x768)
  icon: icon.svg -> loads, 150x150
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
== chrome-pixel7 (412x839)
  icon: icon.svg -> loads, 150x150
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
== webkit-iphone15 (393x659)
  icon: icon.svg -> loads, 150x150
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
== webkit-iphone15-sideways (734x343)
  icon: icon.svg -> loads, 150x150
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
== webkit-iphoneSE (320x568)
  icon: icon.svg -> loads, 150x150
  example results: ['valid', 'invalid', 'valid', 'valid', 'warning', 'invalid', 'invalid', 'invalid'] | match local: True
  fonts: Geist: loaded; Geist Mono: loaded
  CSV (example): cin-check-results.csv, 1513 bytes, same as local: True
  formula list results: ['invalid', 'valid', 'invalid', 'valid'] | match local: True
  CSV (formula list): cin-check-results.csv, 694 bytes, same as local: True
  requests while checking and downloading: none
  problems: none
Shell cwd was reset to d:\cin-checker
```

All checks pass on the live site. Stopping my two preview servers and recording in memory that the project is finished:

```text

TaskStop
IN
{
  "task_id": "bbkabevp7"
}
OUT
{"message":"Successfully stopped task: bbkabevp7 (node \"C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\")","task_id":"bbkabevp7","task_type":"local_bash","command":"node \"C:/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/serve-8001.mjs\""}
TaskStop
IN
{
  "task_id": "b5nzm6v7v"
}
OUT
{"message":"Successfully stopped task: b5nzm6v7v (cd \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/site-before\" && node ../serve-8002.mjs)","task_id":"b5nzm6v7v","task_type":"local_bash","command":"cd \"/c/Users/sarvesh raam/AppData/Local/Temp/claude/s/592239579789/scratchpad/site-before\" && node ../serve-8002.mjs"}
Edit cin-checker-project.md
Modified
```

Both changes are pushed and checked on the live page at https://sarvesh-raam.github.io/cin-checker/.

Buttons (b54949a): the hover colours on "Check numbers", "Try an example", "Download CSV" and "Copy" now only show with a mouse, the same as the rows. I tested a tap in WebKit (Safari's engine) at iPhone 15 size:

Before, all four buttons kept their hover colour after a tap.

After, all four go back to their normal colour, on my local copy and on the live page.

On the laptop the mouse still changes their colour.

The filter button that's switched on (for example "All 8") keeps its tint, because that shows which filter is active, not a hover.

The note in docs/style.md now covers rows and buttons.

README (aa4ffb3): your formatting commit had added a blank line after every line. I took out those 42 blank lines and nothing else:

```text

The words are identical before and after.
```

On GitHub, the "Run it" code box is back to two lines, and the lists are tight again.

```text
Live page: everything else still passes:

```

All rows are drawn in the full-page screenshot, and a tapped row doesn't stay grey.

10,000 lines check in 0.42 s in WebKit at iPhone size.

Fonts, icon, checker results and both CSV files are correct on all five devices, and nothing is sent over the network.

```text
All 90 tests pass.
```

The only thing left is your ai-chats folder. Your current README no longer links to it, so add a line there too if you want reviewers to find it.


