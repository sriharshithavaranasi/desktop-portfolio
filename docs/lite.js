// Same XP window manager, shell, icons, apps and settings, without the WebGL passes.
import * as THREE from 'three';
import {CSS3DObject,CSS3DRenderer} from 'three/addons/renderers/CSS3DRenderer.js';
import {createWM} from './wm.js';
import {createShell} from './shell.js';
import {iconImg} from './lib/icons.js';
import * as sound from './lib/sound.js';
import {getSite} from './lib/site.js';
const root=document.documentElement;
const mobile=innerWidth<768||matchMedia('(pointer:coarse)').matches;
root.classList.toggle('kz-mobile',mobile);root.classList.add('low-power');
const D=1400,view={w:innerWidth,h:innerHeight};
const renderer=new CSS3DRenderer({element:document.querySelector('#css3d')});
const camera=new THREE.PerspectiveCamera(35,1,.1,5000);
camera.position.z=D;
const hooks=new Set(), empty=()=>{};
let tod='day',dirty=true;
const stage={
  THREE,CSS3DObject,view,D,camera,mobile,touch:mobile,phone:innerWidth<768,shot:false,icon:iconImg,site:getSite,sound,handlers:{},
  scene:new THREE.Scene(),cssScene:new THREE.Scene(),fxScene:new THREE.Scene(),layers:{SHADOW:1},SLAB:{bevelS:0},SLAB_TOTAL:0,
  slabMaterial:()=>new THREE.MeshBasicMaterial(),slabGeometry:()=>new THREE.BufferGeometry(),faceGeometry:()=>new THREE.BufferGeometry(),
  markCss(){dirty=true},markFx:empty,markShadow:empty,setHold:empty,desk:{scaleAt:z=>(D-z)/D},
  deskToWorld(x,y,z,out=new THREE.Vector3()){const k=(D-z)/D;return out.set((x-view.w/2)*k,(view.h/2-y)*k,z)},
  onFrame(fn){hooks.add(fn);return ()=>hooks.delete(fn)},
  todListeners:[],getTimeOfDay:()=>tod,
  setTimeOfDay(name){tod=name;root.dataset.tod=name;wallpaper();stage.todListeners.forEach(f=>f(name));try{localStorage.setItem('kz.tod',name)}catch{}},
  setEffects({grain,crt}){if(crt!=null)document.querySelector('#crt').style.display=crt?'block':'none';if(grain!=null)document.querySelector('#grain').style.display=grain?'block':'none'},
  refreshDesktop(){wallpaper();dirty=true},arrangeIcons(){arrange()}
};
const wm=createWM(stage);stage.wm=wm;const shell=createShell(stage,wm);
const sky=document.querySelector('#gl'),wall=document.querySelector('#css3d-labels');
function wallpaper(){
  const w=sky.width=innerWidth,h=sky.height=innerHeight,c=sky.getContext('2d');
  let seed=851;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const night=tod==='night',dusk=tod==='sunset';
  const fill=(...colors)=>{const g=c.createLinearGradient(0,0,0,h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));c.fillStyle=g;c.fillRect(0,0,w,h)};
  fill(...(night?['#0b1843','#233e77','#a47ab7']:dusk?['#434c9f','#ea8b84','#fff0b7']:['#0f4db4','#4c9efd','#bce1ff','#e6f9ff']));
  if(night){c.fillStyle='white';for(let i=0;i<175;i++)c.fillRect(rnd()*w,rnd()*h*.6,1.4,1.4)}
  const clouds=document.createElement('canvas');clouds.width=w;clouds.height=h;
  const p=clouds.getContext('2d');p.fillStyle=night?'#929ad3':dusk?'#ffe1bc':'#fff';
  for(let i=0;i<14;i++){
    let x=rnd()*w,y=(.05+rnd()*.45)*h,r=h*(.024+rnd()*.042);
    for(let j=0;j<42;j++){
      const xx=rnd()*6-3,rr=r*(.26+rnd()*.5)*(1-.16*Math.abs(xx));
      p.beginPath();p.ellipse(x+xx*r,y+(rnd()-.5)*r*.52+.25*r*Math.abs(xx),rr*1.32,rr,0,0,Math.PI*2);p.fill();
    }
  }
  c.globalAlpha=night?.24:.91;c.filter='blur(2px)';c.drawImage(clouds,0,0);c.filter='none';c.globalAlpha=1;
  for(let layer=0;layer<2;layer++){
    const hill=x=>h*(layer===0?.51+.07*Math.sin(5*x/w+.5):.63-.14*Math.sin(4.2*x/w));
    const grad=c.createLinearGradient(0,h*.46,0,h);
    grad.addColorStop(0,night?'#386a75':dusk?'#d4a949':layer?'#97ce36':'#549c24');
    grad.addColorStop(.76,night?'#0c2e40':dusk?'#653a28':'#296e16');
    grad.addColorStop(1,night?'#061b32':dusk?'#804b30':'#6eaf1b');
    c.fillStyle=grad;for(let x=0;x<w;x++) c.fillRect(x,hill(x),1,h);
    for(let k=0;k<w*48;k++){
      const x=rnd()*w,y=hill(x)+rnd()*h*.58;
      c.fillStyle=rnd()>.42?'rgba(255,255,160,.15)':'rgba(0,20,6,.17)';
      c.fillRect(x,y,1,1+rnd()*Math.pow(y/h,4)*17);
    }
  }
}
const apps=[['resume','My Resume'],['projects','My Projects'],['about','About Me'],['contact','Contact Me'],['music','My Music'],['games','Games'],['recycle','Recycle Bin']];
const places=[[.72,.12],[.13,.44],[.84,.69],[.90,.35],[.17,.15],[.89,.13],[.08,.77]];
function arrange(){
  wall.replaceChildren();
  apps.forEach(([id,title],i)=>{
    const b=document.createElement('button');b.className='lite-icon';
    b.append(iconImg(id,mobile?49:Math.round(Math.min(94,innerHeight*.094))),document.createTextNode(title));
    const [x,y]=mobile?[(i%3+.5)/3,.11+Math.floor(i/3)*.32]:places[i];
    b.style.left=(x*100)+'%';b.style.top=(y*94)+'%';
    const open=()=>stage.handlers.openIcon(id);
    b.addEventListener('click',e=>{if(mobile||e.detail===0)open()});
    b.ondblclick=()=>{if(!mobile)open()};
    b.oncontextmenu=e=>{e.preventDefault();e.stopPropagation();stage.handlers.iconMenu(id,e.clientX,e.clientY,open)};
    wall.append(b);
  });
}
wall.oncontextmenu=e=>{e.preventDefault();stage.handlers.desktopMenu(e.clientX,e.clientY)};
wall.onpointerdown=e=>stage.handlers.desktopClick(e);
function resize(){
  view.w=innerWidth;view.h=innerHeight;
  camera.aspect=view.w/view.h;camera.fov=2*Math.atan(view.h/(2*D))*180/Math.PI;camera.updateProjectionMatrix();
  renderer.setSize(view.w,view.h);wm.onViewport();wallpaper();arrange();dirty=true;
}
function frame(now){
  for(const fn of hooks)fn(now);
  if(dirty){renderer.render(stage.cssScene,camera);dirty=false}
  requestAnimationFrame(frame);
}
addEventListener('resize',resize);
try{tod=localStorage.getItem('kz.tod')||'day'}catch{}
resize();stage.setTimeOfDay(tod);requestAnimationFrame(frame);
window.__kzReady=true;shell.start({showDesktop(){dirty=true},hideDesktop:empty});
