'use strict';
const players = [...document.querySelectorAll('audio')];
for (const player of players) player.addEventListener('play', () => {
  for (const other of players) if (other !== player) other.pause();
});
const note = document.querySelector('#note');
const vote = document.querySelector('#vote');
const status = document.querySelector('#status');
document.querySelector('#copy').addEventListener('click', async () => {
  const parts = [vote.value && 'Preference: ' + vote.value, note.value.trim()].filter(Boolean);
  if (!parts.length) { status.textContent = 'Pick a take or add a note first.'; return; }
  try {
    await navigator.clipboard.writeText('Station Clock listening test\n' + parts.join('\n'));
    status.textContent = 'Copied. Paste it into a reply to whoever shared the page.';
  } catch {
    status.textContent = 'Clipboard access was unavailable. Copy your note by hand and include your preferred take.';
    note.focus();
  }
});
