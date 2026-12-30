// Reuse the chair projection for the loading frame and the low-power renderer.
import * as THREE from 'three';
import {ART,bounds} from './prints.js';
export async function seat(){
  const meta=await (await fetch('./room/room.json')).json();
  const base=document.querySelector('#poster');
  const {pos,fov,fwd,up}=meta.camA;
  const B=([x,y,z])=>new THREE.Vector3(x,z,-y);
  const camera=new THREE.PerspectiveCamera(fov,1,.02,60);
  camera.position.copy(B(pos));camera.up.copy(B(up));camera.lookAt(B(pos).add(B(fwd)));camera.updateMatrixWorld();
  const xy=p=>{const v=p.clone().project(camera);return [(v.x+1)*50,(1-v.y)*50]};
  function plane(el,x,y,z,w,h,angle=0){
    const center=new THREE.Vector3(x,y,z), [cx,cy]=xy(center);
    const [rx,ry]=xy(new THREE.Vector3(x+w/2,y,z)),[ux,uy]=xy(new THREE.Vector3(x,y+h/2,z));
    const width=Math.hypot(cx-rx,cy-ry)*2,height=Math.hypot(cx-ux,cy-uy)*2;
    Object.assign(el.style,{left:cx-width/2+'%',top:cy-height/2+'%',width:width+'%',height:height+'%',transform:'rotate('+(angle+Math.atan2(ry-cy,rx-cx))+'rad)'});
    base.append(el);return el;
  }
  for(const a of ART.slice(0,8)){
    const {x,y,z,w,h}=bounds(a,meta);
    const im=new Image(); im.src='./data/covers/'+a.src+'.jpg';im.alt='';im.className='print';
    plane(im,x,y,z,w*1.022,h*1.024,a.angle);
  }
  const crt=document.createElement('div');crt.className='crt-idle';crt.innerHTML='<img src="./room/desktop.svg" alt="">';
  plane(crt,-.02,1.035,-.321,.36,.27);
  for(const [x,y,w,h,angle,label,extra] of [[.206,1.12,.068,.058,-.08,'say hi!',''],[-.08,.855,.068,.06,.05,'git push',''],[-.239,.922,.045,.034,.12,'UGA','tag'],[-.175,.844,.055,.016,0,'SHV','badge']]){
    const tag=document.createElement('span');tag.className='label '+extra;tag.textContent=label;plane(tag,x,y,-.316,w,h,angle);
  }
  const ready=()=>base.classList.add('furnished');
  const images=[...base.querySelectorAll('img')];
  Promise.allSettled(images.map(i=>i.decode())).then(ready);
  setTimeout(ready,1350);
  return function enableTargets(action){
    const nodes=[];
    for(const [key,[a,b]] of Object.entries(meta.hot)){
      if(!action[key])continue;
      const coords=[];
      for(const x of [a[0],b[0]])for(const y of [a[1],b[1]])for(const z of [a[2],b[2]])coords.push(xy(B([x,y,z])));
      const min=i=>Math.min(...coords.map(c=>c[i])), span=i=>Math.max(...coords.map(c=>c[i]))-min(i);
      const button=document.createElement('button');button.className='lite-target';
      const tip=()=>typeof action[key].tip==='function'?action[key].tip():action[key].tip;
      button.title=tip();button.setAttribute('aria-label',tip());
      Object.assign(button.style,{left:min(0)+'%',top:min(1)+'%',width:span(0)+'%',height:span(1)+'%'});
      if(key==="boombox"){button.style.width=(span(0)*.78)+"%";button.style.top=(min(1)+span(1)*.23)+"%";button.style.height=(span(1)*.77)+"%"}
      const bubble=document.querySelector('#tip');
      button.onpointermove=e=>{if(e.pointerType==='touch')return;
        bubble.textContent=tip();bubble.classList.add('on');bubble.style.left=Math.min(innerWidth-180,e.clientX+13)+'px';bubble.style.top=(e.clientY+16)+'px'};
      button.onpointerleave=()=>bubble.classList.remove('on');
      button.onclick=()=>{bubble.classList.remove('on');action[key].run();button.title=tip();button.setAttribute('aria-label',tip())};
      nodes.push({button,area:span(0)*span(1)});
    }
    nodes.sort((a,b)=>b.area-a.area).forEach(n=>base.append(n.button));
  };
}
