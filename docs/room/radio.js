import {getPlayer} from '../lib/player.js';
import {getVolume,isMuted} from '../lib/sound.js';
import {makeMiniPlayer} from '../lib/transport.js';

export function createRadio(enter) {
  const params = new URLSearchParams(location.search);
  let shuffle = params.get('open')==='music' && params.has('shuffle');
  const open = () => { enter(true,{id:'music',args:{shuffle}}); shuffle=false; };
  const shortcut = document.getElementById('music-shortcut');
  shortcut.onclick = e => { e.stopPropagation(); open(); };
  if (!document.querySelector('.hx-mini')) {
    const {audio} = getPlayer();
    audio.volume = getVolume();
    audio.muted = isMuted() || !getVolume();
    shortcut.before(makeMiniPlayer(open,true));
  }
  return {tip:'Open My Music',run:open};
}
