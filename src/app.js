// The page: reads the pasted list, runs the checker, shows the results.
// All the checking happens in checker.js. This file only displays; the words it
// shows for each result come from results.js.

import { checkList, COMPANY_TYPES } from './checker.js';
import {
  RESULT_NAMES, shorten, notesOf, CIN_PARTS, LLPIN_PARTS, summaryOf, problemText,
  openRowsAtStart, reasonOf, toCsv, EXAMPLE, ROWS_AT_A_TIME, resultsFor,
} from './results.js';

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
const stale = document.querySelector('#stale');
const more = document.querySelector('#more');

const HINT_TEXT = hint.textContent;
let results = []; // the latest results, so a row's details can be drawn when it's opened
let shown = []; // the results the filter shows; the list draws them 500 at a time (rule 22)
let openProblems = true; // whether rows that need fixing start open (rule 19)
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

document.querySelector('#clear').addEventListener('click', clearList);

list.addEventListener('click', (event) => {
  const copyButton = event.target.closest('[data-copy]');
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
  stale.hidden = true;
  results = checkList(checkedText);

  if (results.length === 0) {
    hint.textContent = 'Paste at least one CIN or LLPIN first.';
    hint.classList.add('error');
    resultsSection.hidden = true;
    side.innerHTML = renderSample();
    side.hidden = false;
    textarea.focus();
    return;
  }
  hint.textContent = HINT_TEXT;
  hint.classList.remove('error');

  const counts = { valid: 0, warning: 0, invalid: 0 };
  for (const r of results) counts[r.result]++;

  side.innerHTML = renderCounts(counts);
  side.hidden = results.length === 1; // one number needs no counts
  filters.innerHTML = (results.length > 1 ? renderFilters(counts) : '') +
    '<button type="button" class="button small secondary download" data-download>Download CSV</button>';
  openProblems = openRowsAtStart(results);
  showOnly('all');
  resultsSection.hidden = false;
  status.textContent = `${number(results.length)} checked: ${number(counts.valid)} valid format, ` +
    `${number(counts.warning)} with a warning, ${number(counts.invalid)} invalid.`;

  // On a phone the results start below the paste box, out of sight.
  if (resultsSection.getBoundingClientRect().top > window.innerHeight) resultsSection.scrollIntoView();
}

// Empties the box and takes away the results, so the page is as it was when it opened (rule 23).
function clearList() {
  textarea.value = '';
  checkedText = '';
  resultsSection.hidden = true;
  stale.hidden = true;
  hint.textContent = HINT_TEXT;
  hint.classList.remove('error');
  side.innerHTML = renderSample();
  side.hidden = false;
  status.textContent = 'Cleared the list and the results.';
  textarea.focus();
}

// Opens or closes one row. A row's details are only drawn the first time it opens,
// so a list of 1000 stays fast.
function toggle(row) {
  const head = row.querySelector('.row-head');
  const body = row.querySelector('.row-body');
  const open = head.getAttribute('aria-expanded') !== 'true';
  const r = results.find((x) => x.line === Number(row.dataset.line));
  if (open && body.innerHTML === '') body.innerHTML = renderBody(r);
  head.setAttribute('aria-expanded', String(open));
  body.hidden = !open;
}

// Shows only the rows with one result ('valid', 'warning', 'invalid'), or 'all'.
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
      <span class="count-number">${number(counts[result])}</span>${RESULT_NAMES[result]}</li>`;
  return `
    <p class="eyebrow">${number(total)} checked</p>
    <ul class="counts">${line('valid')}${line('warning')}${line('invalid')}</ul>`;
}

// Filter buttons, problems first. A result nobody has gets no button.
function renderFilters(counts) {
  const total = counts.valid + counts.warning + counts.invalid;
  const button = (filter, label, count) => `
    <button type="button" class="button small secondary" data-filter="${filter}"
      aria-pressed="${filter === 'all'}">${label} ${number(count)}</button>`;
  return `
    <span class="filters-total">${number(total)} checked</span>
    <span class="filters-label">Show:</span>
    ${button('all', 'All', total)}
    ${counts.invalid ? button('invalid', 'Invalid', counts.invalid) : ''}
    ${counts.warning ? button('warning', 'Warning', counts.warning) : ''}
    ${counts.valid ? button('valid', 'Valid', counts.valid) : ''}`;
}

// One row of the list. Rows that need attention start open, unless there are more
// than 20 (rule 19); valid ones start closed. A closed row that needs attention shows
// its reason in one line. A single result is always open and has nothing to click.
function renderRow(r) {
  const single = results.length === 1;
  const open = single || (r.result !== 'valid' && openProblems);
  const reason = !open && r.result !== 'valid' ? reasonOf(r) : '';
  const headInside = `
    <span class="row-line">${r.line}</span>
    <span class="row-main">
      <span class="row-number" translate="no">${esc(r.value || shorten(r.input.trim()))}</span>
      ${summaryOf(r) ? `<span class="row-summary">${esc(summaryOf(r))}</span>` : ''}
      ${reason ? `<span class="row-reason">${esc(reason)}</span>` : ''}
      ${notesOf(r) ? `<span class="row-notes">${esc(notesOf(r))}</span>` : ''}
    </span>
    <span class="pill pill-${r.result}"><span class="dot"></span>${RESULT_NAMES[r.result]}</span>`;

  const head = single
    ? `<div class="row-head">${headInside}</div>`
    : `<button type="button" class="row-head" aria-expanded="${open}" aria-controls="body-${r.line}">
         ${headInside}<span class="chevron" aria-hidden="true"></span></button>`;

  return `
    <li class="row" data-line="${r.line}">
      ${head}
      <div class="row-body" id="body-${r.line}" ${open ? '' : 'hidden'}>${open ? renderBody(r) : ''}</div>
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
      <p class="suggestion"><span>Did you mean <span class="mono" translate="no">${esc(suggestion)}</span>?</span>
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
  let text = problemText(r, p);
  if (showHints && p.hints.length) text += ` Did you mean ${p.hints.map((h) => `\u201C${h}\u201D`).join(' or ')}?`;
  return `<li><span class="icon" aria-hidden="true">\u00D7</span>${esc(text)}</li>`;
}

function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

// Indian digit grouping: 1,000 and 1,00,000.
function number(n) {
  return n.toLocaleString('en-IN');
}
