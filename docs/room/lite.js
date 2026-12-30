import {makeFlight} from './flight.js';
import {ART} from './prints.js';
import {createRadio} from './radio.js';
import {getSite} from '../lib/site.js';
export async function activate(enableTargets){
  document.body.classList.add('lite-room');
  const siteP=getSite(),COARSE=matchMedia('(pointer:coarse)').matches;
  const poster=document.querySelector('#poster'),crt=document.querySelector('#crt'),hint=document.querySelector('#hint');
  const toastEl=document.querySelector('#toast');
  const meta=await (await fetch('./room/room.json')).json(), flight=makeFlight(meta);
  const setHover=()=>{},seen=()=>{},beep=()=>{},party=msg=>{toast(msg);document.body.classList.add('party');setTimeout(()=>document.body.classList.remove('party'),8000)};
  let usedFast=false, zoomed=false, iframe=null, ready=false, pending=null;
  function toggleLamp(){poster.classList.toggle('lamp-off')}
const radio = createRadio(enter);
const ACT = {
  computer: { tip: COARSE ? 'Tap to power on' : 'Power on the computer', run: () => enter(false) },
  boombox: radio,
  lanyard: { tip: 'UGA · My résumé', run: () => enter(false, { id: 'resume' }) },
  note0: { tip: 'Get in touch', run: () => enter(false, { id: 'contact' }) },
  note1: { tip: 'Open my projects', run: () => enter(false, { id: 'projects' }) },
  camera: { tip: 'Meet Bomma', run: () => enter(false, { id: 'project:bomma' }) },
  cube: { tip: 'Play a game', run: () => enter(false, { id: 'games' }) },
  lamp: { tip: 'Switch the lamp', run: () => toggleLamp() },
};
ART.forEach((a, i) => { if (a.hot) ACT[a.hot] = { tip: a.t, run: () => openArt(i) }; });
// easter eggs: small things around the room that answer back
function getCv() {
  const a = document.createElement('a'); a.href = './data/Sri_Harshitha_Varanasi_Resume.pdf'; a.download = 'Sri_Harshitha_Varanasi_Resume.pdf'; a.target = '_blank'; a.rel = 'noopener';
  document.body.append(a); a.click(); a.remove(); seen('cv-download'); toast('Your résumé download is starting.');
}
let bearPokes = 0;
Object.assign(ACT, {
  bear: { tip: 'Hello', run: () => toast(++bearPokes >= 5 ? 'Okay, okay. He likes you.' : 'He has sat through every draft.') },
  trophy: { tip: 'Trophy', run: () => toast('Awarded for most browser tabs open at once.') },
  globe: { tip: 'Globe', run: () => toast('Athens, Georgia. The other Athens.') },
  robot: { tip: 'Robot', run: () => { beep(); toast('BEEP. Portfolio compiled. Zero errors.'); } },
  alarm: { tip: 'What time is it?', run: () => toast(`It is ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. Good moment to send an interview invite.`) },
  mug: { tip: 'Mug', run: () => toast('Empty. A deadline must be close.') },
  headphones: { tip: 'Pick a random song', run: () => enter(false, { id: 'music', args: { shuffle: true } }) },
  plant: { tip: 'Plant', run: () => toast('Next build idea: let my ESP32 water this plant.') },
  succulent: { tip: 'Succulent', run: () => toast('Low maintenance. High output.') },
  switch: { tip: 'Light switch', run: () => party('Party mode. Eight seconds only, this is a workplace.') },
  toybox: { tip: 'Toy box', run: () => toast('Old toys, new tricks.') },
  backpack: { tip: 'Backpack', run: () => toast('Bomma lives here. One button, a microSD card and a lot of jumper wires.') },
});
for (let i = 0; i < 4; i++) ACT['car' + i] = { tip: 'Toy car', run: () => { beep(140, 0.25, 'sawtooth'); toast('Vroom.'); } };
for (const [k, b] of Object.entries(meta.hot)) {
  if (!/^floppy\d/.test(k)) continue;
  ACT[k] = (b[0][0] + b[1][0]) / 2 < 0 ? { tip: 'GAMES disk', run: () => enter(false, { id: 'games' }) } : { tip: 'CV.DOC: take a copy', run: getCv };
}
let toastT = 0;
function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 2600); }

// ---------------------------------------------------------------- lightbox: the work on the wall, up close
const lb = document.getElementById('lb'), lbImg = document.getElementById('lb-img'), lbT = document.getElementById('lb-t'), lbD = document.getElementById('lb-d');
let artIdx = -1;
function openArt(i) {
  artIdx = (i + ART.length) % ART.length; const a = ART[artIdx];
  lbImg.src = `./data/covers/${a.src}.jpg`; lbImg.alt = a.t; lbT.textContent = a.t; lbD.textContent = a.d;
  document.getElementById('lb-more').textContent=a.src==='music'?'Open My Music':'Open project';
  lb.classList.add('on'); setHover(null); seen('lightbox');
}
function closeArt() { lb.classList.remove('on'); artIdx = -1; }
document.getElementById('lb-prev').addEventListener('click', (e) => { e.stopPropagation(); openArt(artIdx - 1); });
document.getElementById('lb-next').addEventListener('click', (e) => { e.stopPropagation(); openArt(artIdx + 1); });
document.getElementById('lb-x').addEventListener('click', (e) => { e.stopPropagation(); closeArt(); });
document.getElementById('lb-more').addEventListener('click', (e) => { e.stopPropagation(); const src=ART[artIdx].src; closeArt(); enter(false, { id: src==='music'?'music':'project:'+src }); });
lb.addEventListener('click', (e) => { e.stopPropagation(); if (e.target === lb) closeArt(); });

// ---------------------------------------------------------------- fast lane: résumé, best work and contact without booting anything
const lane = document.getElementById('lane');
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
let laneBuilt = false;
async function openLane() {
  usedFast = true; seen('fastlane');
  lane.classList.add('on'); setHover(null);
  if (laneBuilt) return; laneBuilt = true;
  const site = await siteP, st = site.settings || {}, body = document.getElementById('lane-body');
  body.textContent = '';
  body.append(el('h1', null, st.displayName || 'Sri Harshitha Varanasi'), el('p', 'role', st.role || ''), el('p', 'about', st.about || ''));
  const row = el('div', 'row');
  const cv = el('a', 'go primary', 'Download résumé'); cv.href = st.resumePdfUrl || './data/Sri_Harshitha_Varanasi_Resume.pdf'; cv.download = 'Sri_Harshitha_Varanasi_Resume.pdf'; cv.target = '_blank'; cv.rel = 'noopener';
  cv.addEventListener('click', () => seen('cv-download'));
  row.append(cv);
  if (st.contactEmail) { const m = el('a', 'go', 'Email me'); m.href = 'mailto:' + st.contactEmail; row.append(m); }
  if (st.linkedin) { const l = el('a', 'go', 'LinkedIn'); l.href = st.linkedin; l.target = '_blank'; l.rel = 'noopener'; row.append(l); }
  if(st.github){ const l=el('a','go','GitHub');l.href=st.github;l.target='_blank';l.rel='noopener';row.append(l); }
  body.append(row, el('h2', null, 'Selected projects'));
  const list = el('div', 'cards');
  for (const p of (site.projects || []).filter((p) => p.visible !== false).slice(0, 3)) {
    const c = el('button', 'card'); c.type = 'button';
    if (p.cover) { const im = el('img', 'pic'); im.src = p.cover; im.alt = ''; im.loading = 'lazy'; im.referrerPolicy = 'no-referrer'; im.addEventListener('error', () => im.remove(), { once: true }); c.append(im); }
    c.append(el('span', 'cat', [p.category, p.year].filter(Boolean).join(' · ')), el('strong', null, p.title), el('span', 'desc', p.description || ''), el('span', 'open', 'Read project notes'));
    c.addEventListener('click', (e) => { e.stopPropagation(); closeLane(); enter(true, { id: 'project:' + p.id }); });
    list.append(c);
  }
  body.append(list);
  const all = el('button', 'go wide', 'Open the desktop'); all.type = 'button';
  all.addEventListener('click', (e) => { e.stopPropagation(); closeLane(); enter(true); });
  body.append(all);
}
function closeLane() { lane.classList.remove('on'); }
document.getElementById('fast').addEventListener('click', (e) => { e.stopPropagation(); if (zoomed) leave(); openLane(); });
document.getElementById('lane-x').addEventListener('click', (e) => { e.stopPropagation(); closeLane(); });
lane.addEventListener('click', (e) => { e.stopPropagation(); if (e.target === lane) closeLane(); });


  const SITE_URL='./desktop/';
function siteUrl(target) {
  const u = new URL(SITE_URL, document.baseURI);
  if (target) { u.searchParams.set('open', target.id); if (target.args && target.args.shuffle) u.searchParams.set('shuffle', '1'); }
  else u.searchParams.set('desktop', '1');
  u.searchParams.set('lite','1');u.searchParams.set('room', '1');
  return u.pathname + u.search;
}
function tellSite(target) {
  const m = /^project:(.+)$/.exec(target.id);
  try { iframe.contentWindow.postMessage(m ? { kz: 'open', id: 'browser', args: { projectId: m[1] } } : { kz: 'open', id: target.id, args: target.args || null }, location.origin); } catch (_) {}
}

  let moving=false;
  async function enter(fast,target){
    if(moving)return;
    closeLane();closeArt();
    if(!iframe){
      iframe=document.createElement('iframe');iframe.title='Harshitha XP portfolio';
      iframe.src=siteUrl(target);iframe.allow='autoplay; fullscreen; clipboard-write';
      crt.prepend(iframe);
    }else if(target){ if(ready)tellSite(target);else pending=target; }
    if(!zoomed){
      moving=true;poster.classList.remove('lamp-off');document.body.classList.add('moving');
      try{if(innerWidth>=700)await flight(false,fast)}finally{moving=false;document.body.classList.remove('moving')}
    }
    zoomed=true;document.body.classList.add('zoomed');crt.classList.add('on');iframe.focus();
  }
  addEventListener('message',e=>{
    if(!iframe || e.source!==iframe.contentWindow || e.origin!==location.origin)return;
    if(e.data?.kz==='ready'){ready=true;if(pending){tellSite(pending);pending=null}}
  });
  async function leave(){
    if(!zoomed||moving)return;
    zoomed=false;document.body.classList.remove('zoomed');crt.classList.remove('on');
    moving=true;document.body.classList.add('moving');
    try{if(innerWidth>=700)await flight(true,true)}finally{moving=false;document.body.classList.remove('moving')}
  }
  document.querySelector('#skip').onclick=()=>enter(true);
  document.querySelector('#back').onclick=leave;
  addEventListener('keydown',e=>{
    if(e.key==='Escape'){if(lb.classList.contains('on'))closeArt();else if(lane.classList.contains('on'))closeLane();else leave()}
    else if(lb.classList.contains('on')){if(e.key==='ArrowLeft')openArt(artIdx-1); if(e.key==='ArrowRight')openArt(artIdx+1)}
    else if(!zoomed && !lane.classList.contains('on') && e.target===document.body && e.key==='Enter')enter(true);
  });
  enableTargets(ACT);hint.classList.add('on');window.__ready=true;
}
