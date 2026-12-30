import {useGPU} from '../lib/runtime.js';
import {seat} from './seat.js';
const startFrame=seat();
const gpu=useGPU();
let pending=new URLSearchParams(location.search).get('open')==='music' ? 'music-shortcut' : '';
function remember(e){if(!window.__ready)pending=e.currentTarget.id}
const buttons=['skip','fast','music-shortcut'].map(id=>document.getElementById(id));
buttons.forEach(b=>b.addEventListener('click',remember));
try {
  if(!gpu)throw new Error('Use the lightweight scene');
  await import('./room.js');
}catch(e){
  if(gpu)console.warn('Using the lightweight room renderer',e);
  await (await import('./lite.js')).activate(await startFrame);
}
buttons.forEach(b=>b.removeEventListener('click',remember));
if(pending) document.getElementById(pending).click();

const toggle=document.querySelector('#light-mode'), href=new URL(location.href);
const lite=document.body.classList.contains('lite-room');
href.searchParams.delete('lite'); href.searchParams.delete('gpu');
href.searchParams.set(lite?'gpu':'lite','1');
toggle.textContent=lite?'Explore in 3D':'Lightweight view';
toggle.href=href.href;
toggle.hidden=lite && new URLSearchParams(location.search).has('gpu');
