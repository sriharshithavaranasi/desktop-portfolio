import {getPlayer} from './player.js';

export const transport = {
  prev: `<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 3h2v10H3zM14 3v10L6 8z" fill="currentColor"/></svg>`,
  next: `<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M11 3h2v10h-2zM2 3v10l8-5z" fill="currentColor"/></svg>`,
  play: `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4.5 2.5v11l9-5.5z" fill="currentColor"/></svg>`,
  pause: `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 2.5h3.2v11H3.5zM9.3 2.5h3.2v11H9.3z" fill="currentColor"/></svg>`,
};

export function makeMiniPlayer(openLibrary, showOnStart=false) {
  const player = getPlayer();
  const panel = document.createElement('div');
  panel.className = 'hx-mini';
  panel.setAttribute('role','group');
  panel.setAttribute('aria-label','Music controls');
  panel.innerHTML = `
    <button class="hx-name" aria-label="Open My Music"><span aria-hidden="true">♫</span><b></b></button>
    <button class="hx-prev" title="Previous song" aria-label="Previous song">${transport.prev}</button>
    <button class="hx-play"></button>
    <button class="hx-next" title="Next song" aria-label="Next song">${transport.next}</button>`;
  const [name,prev,toggle,next] = panel.querySelectorAll('button');
  name.onclick = openLibrary;
  prev.onclick = () => player.step(-1);
  next.onclick = () => player.step(1);
  toggle.onclick = player.toggle;
  const unsubscribe = player.subscribe(() => {
    const started = !!player.audio.getAttribute('src');
    panel.hidden = !showOnStart && !started;
    if (panel.hidden) return;
    const paused = player.audio.paused;
    name.querySelector('b').textContent = started ? player.current.title : 'My Music';
    name.title = started ? player.current.title+' · Open My Music' : 'My Music';
    name.setAttribute('aria-label',name.title);
    toggle.innerHTML = paused ? transport.play : transport.pause;
    toggle.title = paused ? (started ? 'Play' : 'Play '+player.current.title) : 'Pause';
    toggle.setAttribute('aria-label',toggle.title);
    panel.setAttribute('aria-label',player.error || 'Music controls');
  });
  window.addEventListener('pagehide', e => { if(!e.persisted) unsubscribe(); });
  return panel;
}
