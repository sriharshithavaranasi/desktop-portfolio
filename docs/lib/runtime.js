// The static build replaces this constant. The source server keeps the original API.
export const STATIC = true;

// Test a shaded frame, since even software WebGL can clear an empty buffer very quickly.
function responsive(gl){
  const p=gl.createProgram();
  function shader(kind,src){
    const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);
    gl.attachShader(p,s);gl.deleteShader(s);
  }
  shader(gl.VERTEX_SHADER,`#version 300 es
    void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`);
  shader(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    out vec4 color;
    void main(){
      vec2 v=gl_FragCoord.xy/256.;
      for(int i=0;i<14;i++) v=sin(v*1.6+v.yx*.7);
      color=vec4(v*.5+.5,.2,1.);
    }`);
  gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))return false;
  gl.useProgram(p);
  const px=new Uint8Array(4);
  function frame(width,height){
    gl.viewport(0,0,width,height);
    gl.drawArrays(gl.TRIANGLES,0,3);
    gl.readPixels(width-1,height-1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);
  }
  frame(4,4);
  const t=performance.now();
  frame(1024,768);
  return performance.now()-t<13 && px[3]===255;
}
export function useGPU(){
  const search=new URLSearchParams(location.search);
  if(search.has('lite'))return false;
  const force=search.has('gpu');
  if(!force && (innerWidth<700 || matchMedia('(prefers-reduced-motion:reduce)').matches || navigator.connection?.saveData))return false;
  let gl;
  try{
    const canvas=document.createElement('canvas');
    canvas.width=1024;canvas.height=768;
    gl=canvas.getContext('webgl2',{failIfMajorPerformanceCaveat:!force,antialias:false});
    return !!gl && (force || responsive(gl));
  }catch{return false}
  finally{gl?.getExtension('WEBGL_lose_context')?.loseContext()}
}
