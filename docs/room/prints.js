// These anchors are the names of the meshes in the supplied Blender scene.
export const ART = [
  ['poster_destress','bomma','Bomma','The little camera I built for my backpack.'],
  ['poster_ball','music','My Music','Four of my favorite songs. Pick one to play while you explore.'],
  ['poster_reset','agentrust','AgenTrust','When should an AI agent stop and ask for permission?'],
  ['drawing0','authority','The effect of authority on AI','One question, different tones, 540 answers.',.17,-.07],
  ['drawing1','words','Teaching & writing','From weekly classes to investigative journalism.',.17,.06],
  ['drawing2','edge','World Models at the Edge','How small can a world model go?',.16,-.05],
  ['drawing3','lumi','Lumi','A tactile braille tutor built for under $40.',.17,.08],
  ['drawing4','voltra','VOLTra','The value left inside an EV battery.',.15,-.04],
  ['mags','auditor','Synthesis Quality Auditor','Checking one claim at a time.']
].map(([hot,src,t,d,width,angle=0])=>({hot,src,t,d,width,angle}));
export function bounds(a,meta){
  const [l,r]=meta.hot[a.hot];
  return {x:(l[0]+r[0])/2, y:(l[2]+r[2])/2, z:-l[1]+.0018, w:a.width||r[0]-l[0], h:a.width?a.width*1.25:r[2]-l[2]};
}
