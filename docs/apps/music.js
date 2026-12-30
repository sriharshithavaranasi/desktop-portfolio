import {getPlayer} from "../lib/player.js";
import {transport} from "../lib/transport.js";
import * as sound from "../lib/sound.js";
import { PLAYLIST } from '../playlist.js';
export function fmtTime(ms) {
  if (!(ms >= 0) || !isFinite(ms)) return '-:--';
  const s = Math.floor(ms / 1000);
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}
const SVG = {
  ...transport,
  search: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><defs><radialGradient id="mu-lens" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#bfe0ff"/><stop offset="1" stop-color="#6aa8e8"/></radialGradient></defs><path d="m14.6 14.6 6 6" stroke="#6b4a1e" stroke-width="3.4" stroke-linecap="round"/><path d="m14.6 14.6 6 6" stroke="#b07a35" stroke-width="1.6" stroke-linecap="round"/><circle cx="9.5" cy="9.5" r="6.6" fill="url(#mu-lens)" stroke="#3a5e8c" stroke-width="1.8"/><path d="M6.4 8.2a3.6 3.6 0 0 1 3-2.6" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  shuffle: `<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M1.5 4.5h3l6 7h3M1.5 11.5h3l6-7h3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m12 2.5 2.2 2-2.2 2M12 9.5l2.2 2-2.2 2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
};

export default {
  id:'music', title:'My Music', icon:'music',
  size:[704,490], minSize:[340,360], single:true, resizable:true,
  mount(root,ctx) {
    const player = getPlayer(), {audio} = player;
    const $ = sel => root.querySelector(sel);
    root.classList.add('app-music');
    root.innerHTML = `
      <div class="xp-toolbar mu-toolbar" role="toolbar" aria-label="Music library">
        <div class="library">${PLAYLIST.name}</div>
        <span class="mu-summary"></span>
        <label class="filter">${SVG.search}<input class="xp-input" type="search" aria-label="Search tracks" placeholder="Song or artist" spellcheck="false"></label>
      </div>
      <div class="mu-feature">
        <img class="mu-art" alt="" src="${PLAYLIST.cover}">
        <div class="mu-track" aria-live="polite">
          <div class="mu-number"></div>
          <h1></h1>
          <span class="mu-artist"></span>
        </div>
      </div>
      <div class="mu-transport">
        <div class="mu-bar">
          <button class="xp-btn prev" aria-label="Previous song" title="Previous song">${SVG.prev}</button>
          <button class="xp-btn play-local"></button>
          <button class="xp-btn next" aria-label="Next song" title="Next song">${SVG.next}</button>
          <button class="xp-btn shuffle" title="Play a different song" aria-label="Shuffle">${SVG.shuffle}<span>Shuffle</span></button>
          <button class="xp-btn mute" title="Mute" aria-label="Mute"></button>
          <input type="range" class="volume" min="0" max="100" aria-label="Volume">
        </div>
        <div class="mu-position">
          <span class="elapsed">0:00</span>
          <input type="range" min="0" max="1" step="0.1" value="0" aria-label="Song position">
          <span class="duration">–:––</span>
        </div>
      </div>
      <div class="mu-tablewrap xp-scroll">
        <table>
          <thead><tr>
            <th scope="col"><button data-sort="order" title="Sort by track number">#</button></th>
            <th scope="col"><button data-sort="title">Title</button></th>
            <th scope="col"><button data-sort="artists">Artist</button></th>
            <th scope="col" class="mu-time"><button data-sort="duration">Time</button></th>
            <th scope="col" class="mu-action">Playback</th>
          </tr></thead>
          <tbody></tbody>
        </table>
        <div class="empty" hidden>No matches. Try another song or artist.</div>
      </div>
      <div class="mu-foot">
        <span class="mu-status" role="status"></span>
      </div>`;
    $('.library').prepend(ctx.icon('music',20));
    const {tracks} = player;
    const search = $('input[type=search]'), seek = $('.mu-position input'), volume = $('.volume');
    const pad = n => String(n).padStart(2,'0');
    const time = seconds => fmtTime(Math.round(seconds)*1000);
    const total = tracks.reduce((sum,song)=>sum+song.duration,0);
    $('.mu-summary').textContent = tracks.length+' songs · '+time(total);
    const rows = new Map();
    let sort='order', direction=1, lastSong;

    for (const song of tracks) {
      const tr = $('tbody').insertRow();
      tr.innerHTML = '<td></td><td><button class="song"><span></span></button></td><td></td><td class="mu-time"></td><td><button class="track-link"></button></td>';
      tr.cells[0].textContent = pad(song.number);
      tr.querySelector('.song').prepend(song.title);
      tr.querySelector('.song span').textContent = tr.cells[2].textContent = song.artists;
      tr.cells[3].textContent = time(song.duration);
      tr.onclick = () => song===player.current ? player.toggle() : player.play(song);
      rows.set(song,tr);
    }
    function reveal() {
      const tr = $('tr.picked'), wrap = $('.mu-tablewrap');
      if (!tr || tr.hidden || !wrap.clientHeight) return;
      if (tr.offsetTop < wrap.scrollTop + $('thead').offsetHeight ||
          tr.offsetTop + tr.offsetHeight > wrap.scrollTop + wrap.clientHeight)
        wrap.scrollTop = Math.max(0,tr.offsetTop-wrap.clientHeight/2);
    }
    function renderList() {
      const q = search.value.toLowerCase().trim();
      const order = tracks.slice().sort((a,b) => {
        if (sort==='order') return direction*(a.number-b.number);
        if (sort==='duration') return direction*(a.duration-b.duration);
        return direction*a[sort].localeCompare(b[sort]);
      });
      for (const song of order) {
        const tr = rows.get(song);
        tr.hidden = !(song.title+' '+song.artists).toLowerCase().includes(q);
        $('tbody').append(tr);
      }
      $('.empty').hidden = !!$('tbody tr:not([hidden])');
      for (const button of root.querySelectorAll('[data-sort]')) {
        button.parentElement.setAttribute('aria-sort',button.dataset.sort!==sort ? 'none' : direction===1 ? 'ascending':'descending');
      }
    }
    function update() {
      const {current} = player;
      const active = !!audio.getAttribute('src'), playing = !audio.paused;
      $('.mu-number').textContent = (playing ? 'Now playing' : active ? 'Paused' : 'Up next')+'   /   '+pad(current.number)+' of '+pad(tracks.length);
      $('h1').textContent = current.title;
      $('.mu-artist').textContent = current.artists;
      $('.play-local').innerHTML = playing ? SVG.pause+'Pause' : SVG.play+'Play';
      for (const [song,tr] of rows) {
        const chosen = song === current;
        tr.classList.toggle('picked',chosen);
        const button = tr.querySelector('.track-link');
        const pause = playing && chosen;
        button.innerHTML = pause ? SVG.pause+'Pause' : SVG.play+'Play';
        button.setAttribute('aria-label', (pause?'Pause ':'Play ')+song.title);
      }
      $('.mu-status').textContent = player.error || 'Music keeps playing when you close this window.';
      if (current!==lastSong) { lastSong=current; reveal(); }
      progress();
    }
    function progress() {
      const loaded = Number.isFinite(audio.duration) && audio.duration>0;
      const length = loaded ? audio.duration : player.current.duration;
      seek.disabled = !loaded;
      seek.max = length;
      seek.value = audio.currentTime || 0;
      $('.elapsed').textContent = fmtTime(audio.currentTime*1000);
      $('.duration').textContent = time(length);
      seek.setAttribute('aria-valuetext',$('.elapsed').textContent+' of '+$('.duration').textContent);
    }
    function syncVolume() {
      volume.value = Math.round(sound.getVolume()*100);
      const muted = sound.isMuted() || +volume.value===0;
      const button = $('.mute');
      button.title = muted?'Unmute':'Mute';
      button.setAttribute('aria-label',button.title);
      button.innerHTML = `<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">
        <path fill="currentColor" d="M1 7h4l5-4v14l-5-4H1z"/>
        <path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" d="${muted?'M13 8l5 5m0-5l-5 5':'M13 7q3 3 0 6M16 4q5 6 0 12'}"/></svg>`;
    }
    $('.mute').onclick = () => {
      if (!sound.getVolume()) {sound.setVolume(.7);sound.setMuted(false);}
      else sound.setMuted(!sound.isMuted());
    };
    volume.oninput = () => {sound.setVolume(volume.value/100);sound.setMuted(false);};
    seek.oninput = () => { if (!seek.disabled) audio.currentTime = Number(seek.value); };
    search.oninput = renderList;
    renderList();
    $('.prev').onclick = () => player.step(-1);
    $('.next').onclick = () => player.step(1);
    $('.shuffle').onclick = player.shuffle;
    $('.play-local').onclick = player.toggle;
    for (const btn of root.querySelectorAll('[data-sort]')) btn.onclick = () => {
      direction = sort===btn.dataset.sort ? -direction : 1;
      sort = btn.dataset.sort;
      renderList();
    };
    root.addEventListener('keydown',e => {
      if (e.ctrlKey && e.key.toLowerCase()==='f') { e.preventDefault(); search.focus(); search.select(); return; }
      if (!e.target.closest('tbody') || !['ArrowDown','ArrowUp'].includes(e.key)) return;
      const tr = e.target.closest('tr');
      e.preventDefault();
      const visible = [...root.querySelectorAll('tbody tr:not([hidden])')];
      visible[visible.indexOf(tr)+(e.key==='ArrowDown'?1:-1)]?.querySelector('.song').focus();
    });
    const observer = new ResizeObserver(reveal);
    observer.observe($('.mu-tablewrap'));
    const unsubscribe = player.subscribe(update), offVolume = sound.onChange(syncVolume);
    syncVolume();
    for (const event of ['timeupdate','durationchange','emptied']) audio.addEventListener(event,progress);
    function onArgs(args) { if(args?.shuffle) player.shuffle(); }
    onArgs(ctx.args);
    return {onArgs,unmount(){
      observer.disconnect();
      unsubscribe();
      offVolume();
      for (const event of ['timeupdate','durationchange','emptied']) audio.removeEventListener(event,progress);
    }};
  }
};

export const appStyles = "/* Harshitha XP: My Music (owner: music). Every selector is scoped to .app-music. */\n.app-music {\n  --mu-line: #d6d2c2;\n  --mu-input: #7f9db9;\n  --mu-sel: #316ac5;\n  --mu-hover: #e8eefa;\n  --mu-ink: #000;\n  --mu-dim: #6f6d64;\n  --mu-blue-ink: #0b3d91;\n  position: relative;\n  display: flex; flex-direction: column;\n  width: 100%; height: 100%; min-height: 0; overflow: hidden;\n  background: var(--luna-body, #ece9d8);\n  color: var(--mu-ink);\n  font: 11px/1.35 var(--ui-font, Tahoma, Verdana, sans-serif);\n  user-select: none; -webkit-user-select: none;\n}\n.app-music button { font: inherit; color: inherit; }\n.app-music [hidden] { display: none !important; }\n.app-music .mu-sprite { image-rendering: pixelated; display: block; }\n\n/* ---------------------------------------------------------------- toolbar */\n.app-music .mu-toolbar {\n  flex: none; display: flex; align-items: center; gap: 1px; height: 38px; padding: 0 4px;\n  background: linear-gradient(180deg, #fbfbf8 0%, #f2f0e6 55%, #e9e6d7 100%);\n  border-bottom: 1px solid #d8d4c3; box-shadow: 0 1px 0 #fff;\n  overflow: hidden;\n}\n/* shared XP button (scoped; core's xp.css uses the same class) */\n.app-music .xp-btn {\n  display: inline-flex; align-items: center; justify-content: center; gap: 6px;\n  height: 23px; padding: 0 12px; font-size: 11px; color: #000; text-decoration: none; white-space: nowrap;\n  border: 1px solid #003c74; border-radius: 3px;\n  background: linear-gradient(180deg, #ffffff 0%, #f7f6f1 40%, #efede4 75%, #dcd6c6 100%);\n  box-shadow: inset 0 -2px 0 rgba(200,192,170,.6), inset 0 1px 0 #fff;\n}\n.app-music .xp-btn:hover { box-shadow: inset 0 0 0 1px #fbd47c, inset 0 -2px 0 #e9a21a, inset 0 2px 0 #fff0c4; }\n.app-music .xp-btn:active { background: linear-gradient(180deg, #e5e3da, #f0efe9); box-shadow: inset 1px 1px 2px rgba(0,0,0,.18); }\n.app-music .xp-btn:focus-visible { outline: 1px dotted #000; outline-offset: -4px; }\n\n/* ----------------------- Library and selected track */\n.app-music{container-type:inline-size;font-size:14px;line-height:1.3;--ink:#0e2e5a}\n.app-music .mu-toolbar{height:43px;gap:5px;padding:0 8px}\n.app-music .xp-btn,.app-music td,.app-music button,.app-music a{cursor:pointer}\n.app-music a{color:#124fa6}\n.app-music .filter{display:flex;flex:1;align-items:center;min-width:0;max-width:250px;margin-left:auto;gap:6px}\n.app-music .filter input{background:#fff;border-radius:0;color:#182737;min-width:0;padding:3px 5px;height:26px;width:100%;font-size:13px;border:1px solid #849bb4;user-select:text}\n.app-music .mu-feature{position:relative;display:flex;align-items:center;flex:none;gap:19px;padding:14px 20px;min-width:0;background:linear-gradient(112deg,#082877 0%,#144dc6 58%,#3882e2 100%);color:white;overflow:hidden}\n.app-music .mu-feature::before{content:'';position:absolute;pointer-events:none;top:0;right:0;width:42%;bottom:0;background:repeating-radial-gradient(ellipse at 100% 140%, transparent 0 12px,#a7dcff61 13px 14px,transparent 15px 17px);mask-image:linear-gradient(105deg,transparent 20%,#000 86%)}\n.app-music .mu-art{width:88px;height:96px;object-fit:cover;border:2px solid #fff;border-radius:2px;box-shadow:1px 3px 8px #051648a6;flex:none}\n.app-music .mu-track{min-width:0;z-index:1}\n.app-music .mu-number{display:block;color:#cfe5ff;font-size:12px;font-weight:bold;letter-spacing:.065em;text-transform:uppercase;white-space:pre}\n.app-music h1{font:bold 30px/1.12 \"Trebuchet MS\",Arial,sans-serif;letter-spacing:-.025em;color:#fff;text-shadow:0 1px 1px #092868;margin:4px 0}\n.app-music .mu-artist{display:block;font-size:15px;color:#f3f8ff}\n.app-music h1,.app-music .mu-artist{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}\n.app-music .mu-bar{display:flex;align-items:center;gap:6px;padding:8px 12px;border-top:1px solid white;flex:none}\n.app-music .mu-bar .xp-btn{font-size:13px;height:32px;min-width:36px;padding:0 10px;color:#0d2e60}\n.app-music button:disabled{opacity:.5;cursor:default}\n.app-music .mu-bar .play-local{font-weight:bold;border-color:#196133;background:linear-gradient(#bdf28e,#49ac45 14%,#248533 61%,#23792f 80%,#4ca541);box-shadow:inset 1px 0 0 #b6eaaf,inset -1px 0 0 #67bd66;color:white;text-shadow:0 1px 1px #004314;padding:0 16px}\n.app-music .mu-bar .play-local:hover{filter:brightness(1.1)}\n.app-music .shuffle{margin-left:auto}\n.app-music .mu-tablewrap{position:relative;flex:1;min-height:0;overflow-y:auto;background:white;border:1px solid #8196b3;margin:0 5px;overscroll-behavior:contain}\n.app-music table{border-collapse:separate;border-spacing:0;table-layout:fixed;width:100%;text-align:left;background:white;color:#1a2f49}\n.app-music thead{position:sticky;top:0;z-index:1}\n.app-music th{height:26px;background:linear-gradient(#fff,#f2f2eb 83%,#d9d6c2);border-right:1px solid #ccc9ba;border-bottom:1px solid #bcb9a7;font-weight:400;padding:0;font-size:13px}\n.app-music th button{border:0;background:none;width:100%;height:100%;text-align:left;padding:0 9px}\n.app-music th button:hover{background:linear-gradient(#fff8e4,#ffcc56)}\n.app-music th[aria-sort=ascending] button:after{content:' ▴';color:#466490}\n.app-music th[aria-sort=descending] button:after{content:' ▾';color:#466490}\n.app-music th:first-child{width:52px}\n.app-music th:nth-child(2){width:36%}\n.app-music th:last-child{width:92px;border-right:none;text-align:center}\n.app-music td{padding:9px;border-bottom:1px solid #e6edf7;overflow-wrap:anywhere;vertical-align:middle}\n.app-music td:first-child{color:#6a7990;text-align:center;font-variant-numeric:tabular-nums}\n.app-music td:nth-child(3){color:#4b627d}\n.app-music td:last-child{padding:0 6px;text-align:center}\n.app-music td button{background:none;border:0;padding:0}\n.app-music .song{width:100%;display:block;text-align:left;font-weight:bold;overflow-wrap:anywhere}\n.app-music .song span{display:none}\n.app-music .track-link{color:#1555a7;display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:13px;text-decoration:none;min-height:34px;width:100%}\n.app-music .track-link:hover{text-decoration:underline}\n.app-music tbody tr:nth-child(even){background:#f5f9ff}\n.app-music tbody tr:hover{background:#e1ecfb}\n.app-music tbody tr.picked{background:#245bc1}\n.app-music tr.picked td,.app-music tr.picked td>*{color:white;border-bottom-color:#245bc1}\n.app-music .empty{padding:20px;color:#374860}\n.app-music .mu-status{flex:none;border:1px inset #fff;margin:4px 5px 3px;padding:4px 7px;color:#3c464e;background:#eeecdf;font-size:12px}\n@container (max-width:540px){\n .app-music .mu-toolbar{padding:0 4px;gap:3px}\n .app-music .filter svg,.app-music .shuffle span{display:none}\n .app-music .mu-feature{padding:12px;gap:12px}\n .app-music .mu-art{width:69px;height:84px}\n .app-music .mu-artist{font-size:13px}\n .app-music .mu-number{font-size:10px}\n .app-music h1{font-size:22px}\n .app-music .mu-bar{gap:4px;padding:7px}\n .app-music .mu-bar .xp-btn{height:36px;min-width:32px;padding:0 7px}\n .app-music th:first-child{width:36px}\n .app-music th:first-child button{padding:0 4px}\n .app-music th:last-child{width:80px}\n .app-music th:nth-child(2){width:auto}\n .app-music th:nth-child(3),.app-music td:nth-child(3){display:none}\n .app-music td{padding:8px 5px}\n .app-music .song span{display:block;font-size:12px;font-weight:400;opacity:.9}\n .app-music .track-link{font-size:12px;gap:3px}\n}\n@media(max-height:520px){\n .app-music .mu-art{display:none}\n .app-music .mu-feature{padding:4px 10px}\n .app-music h1{font-size:17px;line-height:1.07;margin:0}\n .app-music .mu-number,.app-music .mu-status{display:none}\n .app-music .mu-artist{font-size:12px}\n .app-music .mu-toolbar{height:33px}\n .app-music .mu-bar{padding:4px 6px}\n}\n\n.app-music .mu-position,.app-music .mu-foot{display:flex;align-items:center;flex:none;gap:10px}\n.app-music .mu-transport{flex:none}\n.app-music .mu-position{padding:0 14px 6px;font-size:12px;font-variant-numeric:tabular-nums;line-height:1}\n.app-music .mu-position input{flex:1}\n.app-music .mu-bar .mute{border:0;background:none;box-shadow:none;padding:0;min-width:24px}\n.app-music .mu-bar .mute:hover{color:#0073db}\n.app-music input[type=range]{margin:0;min-width:0;height:19px;accent-color:#1a5bbc;cursor:pointer;user-select:auto;touch-action:pan-y}\n.app-music .mu-bar .volume{width:96px}\n.app-music .mu-bar .play-local{min-width:96px}\n.app-music .mu-status{flex:1}\n.app-music .mu-foot{gap:5px;padding-right:5px}\n.app-music .mu-toolbar .library canvas{max-width:21px}\n.app-music .mu-toolbar .library{display:flex;align-items:center;gap:8px;font-weight:bold;white-space:nowrap;color:var(--ink)}\n.app-music .mu-summary{color:#445b77;font-size:12px;margin-left:5px}\n.app-music th.mu-time{width:61px}\n.app-music td.mu-time{font-variant-numeric:tabular-nums;color:#425a78}\n.app-music tr.picked td.mu-time{color:white}\n.app-music .mu-bar .play-local:focus-visible{outline-color:#fff}\n.app-music .track-link svg{flex:none}\n@container (max-width:560px){\n  .app-music .mu-summary{display:none}\n  .app-music .mu-toolbar .library{font-size:13px;padding:0 5px}\n}\n@container (max-width:420px){\n  .app-music .mu-time{display:none}\n  .app-music .mu-toolbar .library img{display:none}\n}\n.app-music .mu-track h1{font-size:clamp(19px,5cqw,30px)}\n.app-music .track-link{font-size:12px}\n@container (max-width:540px){\n  .app-music .mu-toolbar .library canvas{display:none}\n  .app-music .mu-bar .play-local{padding:0 7px;min-width:75px}\n  .app-music .mu-bar .volume{width:64px}\n  .app-music .mu-bar .mute{min-width:20px}\n  .app-music .mu-position{padding:0 9px 5px}\n  .app-music .mu-status{font-size:11px}\n}\n@container (max-width:345px){\n  .app-music .mu-bar .volume{width:44px}\n}\n@media (max-height:520px){\n  .app-music .mu-track h1{font-size:16px}\n  .app-music .mu-position{padding-bottom:2px}\n}\n";
