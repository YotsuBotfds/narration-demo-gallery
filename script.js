'use strict';

const players = [...document.querySelectorAll('audio')];
const clip = document.querySelector('#clip');
const addTime = document.querySelector('#add-time');
const clearTime = document.querySelector('#clear-time');
const timestamp = document.querySelector('#timestamp');
const send = document.querySelector('#send');
const responder = send.href;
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

function updateContext() {
  const hasTime = marks.has(clip.value);
  addTime.disabled = !clip.value;
  clearTime.hidden = !hasTime;
  timestamp.textContent = hasTime ? clockTime(marks.get(clip.value)) : '';
  const link = new URL(responder);
  if (clip.value) {
    const sample = clip.selectedOptions[0].textContent;
    link.searchParams.set('usp', 'pp_url');
    link.searchParams.set('entry.64806827', hasTime ? sample + ', ' + timestamp.textContent : sample);
  }
  send.href = link.href;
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

updateContext();
