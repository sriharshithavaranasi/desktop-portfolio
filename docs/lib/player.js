import {PLAYLIST} from '../playlist.js';

export function createPlayer(host) {
  const audio = new host.Audio();
  audio.preload = 'metadata';
  const tracks = PLAYLIST.tracks.map((song,i) => ({...song, number:i+1}));
  const listeners = new Set();
  const notify = () => listeners.forEach(fn => fn());
  let current = tracks[0], error = '', generation = 0;

  // Keep the room silent until a visitor chooses to play a track.
  function play(song=current) {
    if (!tracks.includes(song)) return;
    const token = ++generation;
    current = song;
    error = '';
    if (audio.getAttribute('src') !== song.src || audio.error) audio.src = song.src;
    else if (audio.ended) audio.currentTime = 0;
    audio.play().catch(e => {
      if (token !== generation || e.name === 'AbortError') return;
      error = e.name === 'NotAllowedError' ? 'Press Play to start listening.' : 'Couldn’t load this song. Press Play to retry.';
      notify();
    });
    notify();
  }
  function toggle() {
    if (audio.paused) play();
    else { generation++; audio.pause(); }
  }
  function step(direction) {
    play(tracks[(tracks.indexOf(current)+tracks.length+direction)%tracks.length]);
  }
  function shuffle() {
    const others = tracks.filter(t => t !== current);
    play(others[Math.floor(Math.random()*others.length)]);
  }
  for (const type of ['play','pause','playing','loadedmetadata']) audio.addEventListener(type,notify);
  audio.addEventListener('ended',() => step(1));
  audio.addEventListener('error',() => {
    if (!audio.error || !audio.getAttribute('src')) return;
    error = 'Couldn’t load this song. Press Play to retry.';
    notify();
  });
  return {
    audio, tracks, step, shuffle, play, toggle,
    get current(){ return current; },
    get error(){ return error; },
    subscribe(fn){ listeners.add(fn); fn(); return () => listeners.delete(fn); }
  };
}

// Keep one audio element in the room across same-origin desktop windows.
export function getPlayer() {
  let host = window;
  try {
    if (new URLSearchParams(location.search).has('room') && parent.document.getElementById('music-shortcut')) host = parent;
  } catch { /* Standalone or cross-origin preview. */ }
  return host.__hxPlayer ||= createPlayer(host);
}
