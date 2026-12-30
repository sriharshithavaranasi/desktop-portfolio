// The very same 48 frames and lens path as room.js, for browsers without GPU acceleration.
// A 2D canvas composites the new art at its projected 3D coordinates on each decoded frame.
import * as THREE from 'three';
import {ART,bounds} from './prints.js';
const B=([x,y,z])=>new THREE.Vector3(x,z,-y);
const ease=x=>x<.5?4*x*x*x:1-(-2*x+2)**3/2;
export function makeFlight(meta){
  const room=document.getElementById('poster'), crt=document.querySelector('.crt-idle img');
  const images=Array.from(room.querySelectorAll('.print'));
  const camera=new THREE.PerspectiveCamera(72,1,.02,60);
  const a=B(meta.camA.pos),b=B(meta.camB.pos),sc=B(meta.screen.center);
  const look=a.clone().addScaledVector(B(meta.camA.fwd).normalize(),a.distanceTo(sc));
  const endUp=new THREE.Vector3(0,1,0), up=B(meta.camA.up);
  const videos=['in','out'].map(dir=>{
    const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';
    v.src='./room/push-'+dir+'.mp4';v.load();return v;
  });
  return async (reverse,fast)=>{
    const v=videos[reverse?1:0];
    if (v.readyState<2||v.error||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const canvas=document.createElement('canvas'),w=canvas.width=innerWidth,h=canvas.height=innerHeight;
    const g=canvas.getContext('2d'),max=Math.max(w,h);
    canvas.style.zIndex='3';canvas.style.pointerEvents='none';
    const project=(x,y,z)=>{const p=new THREE.Vector3(x,y,z).project(camera);return [(p.x+1)*w/2,(1-p.y)*h/2]};
    function print(im,{x,y,z,w:width,h:height},angle=0,scale=1){
      if(!im?.naturalWidth)return;
      const [cx,cy]=project(x,y,z),[rx,ry]=project(x+width/2,y,z),[tx,ty]=project(x,y+height/2,z);
      const ww=Math.hypot(cx-rx,cy-ry)*2*scale,hh=Math.hypot(cx-tx,cy-ty)*2*scale;
      g.save();g.translate(cx,cy);g.rotate(angle+Math.atan2(ry-cy,rx-cx));g.drawImage(im,-ww/2,-hh/2,ww,hh);g.restore();
    }
    function draw(t){
      const frame=Math.min(47,Math.round(t*24)),e=ease((reverse?47-frame:frame)/47);
      const vf=THREE.MathUtils.lerp(.7265425,Math.tan(meta.camB.fov*Math.PI/360),e);
      const fit=Math.max(.135/.4,.18/.4*h/w);
      const yf=THREE.MathUtils.lerp(.660*max/h,fit,e);
      const s=h*vf/yf;
      camera.aspect=w/h;camera.fov=Math.atan(yf)*360/Math.PI;camera.updateProjectionMatrix();
      camera.position.lerpVectors(a,b,e);camera.up.lerpVectors(up,endUp,e).normalize();
      camera.lookAt(look.clone().lerp(sc,e));camera.updateMatrixWorld();
      g.drawImage(v,(w-s)/2,(h-s)/2,s,s);
      g.filter='brightness(.62) sepia(.24)';
      if(e<.89)images.forEach((img,i)=>print(img,bounds(ART[i],meta),ART[i].angle,1.025));
      g.filter='none';print(crt,{x:sc.x,y:sc.y,z:sc.z,w:.36,h:.27},0,1.003);
    }
    v.currentTime=0;v.playbackRate=fast?2.5:1.4;
    try{
      await new Promise(resolve=>{
        let done=false,cb;
        const finish=()=>{done=true;clearTimeout(timeout);v.pause();v.onended=v.onerror=null;
          if(v.cancelVideoFrameCallback)v.cancelVideoFrameCallback(cb);else cancelAnimationFrame(cb);resolve()};
        const timeout=setTimeout(finish,2300);
        const tick=(_,info)=>{
          if(done)return;
          draw(info?.mediaTime??v.currentTime);
          if(!canvas.isConnected)document.body.append(canvas);
          cb=v.requestVideoFrameCallback?v.requestVideoFrameCallback(tick):requestAnimationFrame(tick);
        };
        v.onended=v.onerror=finish;v.play().then(()=>tick()).catch(finish);
      });
    }finally{canvas.remove()}
  };
}
