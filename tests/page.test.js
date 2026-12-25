// Tests for the page's files that need no browser. Case numbers are from docs/test-cases.md,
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

test('#91 Clear doesn\'t send the form, and is turned off with the other buttons if the script can\'t run', () => {
  const button = html.match(/<button[^>]*id="clear"[^>]*>Clear<\/button>/)?.[0];
  assert.ok(button, 'there is a Clear button');
  assert.match(button, /type="button"/);
  const form = html.match(/<form id="form"[\s\S]*?<\/form>/)[0];
  assert.ok(form.includes(button), 'inside the form, so index.html turns it off with the others (rule 21)');
});

test('#89 every row is drawn, so a full-page screenshot shows them all', () => {
  // content-visibility: auto skips drawing rows that are off screen; they came out blank.
  const css = readFileSync(new URL('../src/style.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /content-visibility/);
});
