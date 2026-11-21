'use strict';

const players = [...document.querySelectorAll('audio')];
const clip = document.querySelector('#clip');
const categories = document.querySelector('#categories');
const note = document.querySelector('#note');
const addTime = document.querySelector('#add-time');
const clearTime = document.querySelector('#clear-time');
const timestamp = document.querySelector('#timestamp');
const copyStatus = document.querySelector('#status');
const manual = document.querySelector('#manual');
const manualText = document.querySelector('#manual-text');
const marks = new Map();

for (const player of players) {
  player.addEventListener('play', () => {
    for (const other of players) {
      if (other !== player && !other.paused) other.pause();
    }
  });
}

function clockTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
}

function clearCopyResult() {
  copyStatus.textContent = '';
  manual.hidden = true;
  manualText.textContent = '';
}

function updateContext() {
  const hasTime = marks.has(clip.value);
  addTime.disabled = !clip.value;
  clearTime.hidden = !hasTime;
  timestamp.textContent = hasTime ? clockTime(marks.get(clip.value)) : '';
  clearCopyResult();
}

for (const link of document.querySelectorAll('[data-context]')) {
  link.addEventListener('click', event => {
    event.preventDefault();
    clip.value = link.dataset.context;
    updateContext();
    document.querySelector('#feedback').scrollIntoView({block: 'start'});
    clip.focus({preventScroll: true});
  });
}

clip.addEventListener('change', updateContext);
addTime.addEventListener('click', () => {
  const seconds = document.getElementById(clip.value).currentTime;
  if (Number.isFinite(seconds)) marks.set(clip.value, Math.floor(seconds));
  updateContext();
});
clearTime.addEventListener('click', () => {
  marks.delete(clip.value);
  updateContext();
  addTime.focus();
});
categories.addEventListener('change', clearCopyResult);
note.addEventListener('input', clearCopyResult);

function feedbackMessage() {
  const topics = [...categories.querySelectorAll('input:checked')].map(input => input.value);
  const message = note.value.trim();
  if (!topics.length && !message) return '';

  const lines = ['Narration Demo Gallery'];
  if (topics.length) lines.push('Categories: ' + topics.join(', '));
  if (clip.value) lines.push('Sample: ' + clip.selectedOptions[0].textContent);
  if (marks.has(clip.value)) lines.push('Timestamp: ' + clockTime(marks.get(clip.value)));
  if (message) lines.push('', message);
  return lines.join('\n');
}

document.querySelector('#copy').addEventListener('click', async () => {
  clearCopyResult();
  const message = feedbackMessage();
  if (!message) {
    copyStatus.textContent = 'Choose a category or write a note first.';
    note.focus();
    return;
  }
  try {
    await navigator.clipboard.writeText(message);
    if (feedbackMessage() === message) copyStatus.textContent = 'Copied. Paste it into your reply.';
  } catch {
    if (feedbackMessage() !== message) return;
    manualText.textContent = message;
    manual.hidden = false;
    copyStatus.textContent = 'Automatic copy was unavailable. Select and copy the message below.';
    manualText.focus();
    const range = document.createRange();
    range.selectNodeContents(manualText);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
});

updateContext();
