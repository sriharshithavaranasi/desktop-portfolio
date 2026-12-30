// One sprite library for the whole site: the same voxel volume renders the 3D desktop icon and every 2D icon.
import * as S from '../sprites.js';
// Grass Snake: 16x16 pixel icon ('.' = transparent, one letter per colour).
// A garden snake with its yellow collar, tongue out, reaching for a red apple.
const snakeIcon = {
  rows: [
    '..L.....KKKKK...',
    '.KSK...KGGGggK..',
    'KRWRK.KGWKggggK.',
    'KRRrKTKgggggYgK.',
    '.KKK..KKKgggYgK.',
    '....KKKKKKgggK..',
    '...KGGGGGggggK..',
    '...KGgggggggK...',
    '...KggKKKKKKK...',
    '...KgGGGGggggK..',
    '....KdgggggddK..',
    '.....KKKKKgddK..',
    '.........KgdK...',
    '........KgdK....',
    '.......KddK.....',
    '.......KKK......',
  ],
  palette: {
    K: '#18191d', G: '#7fdcae', g: '#2f9e6a', d: '#1f7550', Y: '#ffd23f', W: '#ffffff',
    T: '#ff6f91', R: '#e8432f', r: '#a82a20', L: '#5cc238', S: '#6b4224',
  },
};

// 16x16 icon for Inbox Zero: an unread envelope, the cursor-blue ball and the reply bar.
// '.' = transparent, one letter per colour (same format as the flat sprites in sprites.js).
const inboxIcon = {
  rows: [
    '................',
    '...........KKK..',
    '..........KbBBK.',
    '.KKKKKKKKKKBBBK.',
    '.KWWWWWWWWKBBDK.',
    '.KLWWWWWWWWKKKK.',
    '.KWLLWWWWWWLLWK.',
    '.KWWWLLWWLLWWWK.',
    '.KWWWWWLLWWWWWK.',
    '.KWWWWWWWWWWWWK.',
    '.KSSSSSSSSSSSSK.',
    '.KKKKKKKKKKKKKK.',
    '................',
    '..KKKKKKKKKKKK..',
    '..KBGGGGGGGGBK..',
    '..KKKKKKKKKKKK..',
  ],
  palette: { K: '#18191d', W: '#fffdf0', L: '#7c97c9', S: '#dcd6bd', B: '#2a6fe0', b: '#a9ceff', D: '#1a4fb0', G: '#e6e2d2' },
};

// 16x16 pixel icon for Reversi: a felt board in a wooden frame with two dark and two light discs.
// '.' = transparent, one letter per colour (same convention as the flat sprites in sprites.js).
const reversiIcon = {
  rows: [
    '................',
    '.wwwwwwwwwwwwwW.',
    '.wggggggGGGGGGW.',
    '.wggLLggGGkKGGW.',
    '.wgLLLLgGkKKKGW.',
    '.wgLLLLgGKKKKGW.',
    '.wggllggGGKKGGW.',
    '.wggggggGGGGGGW.',
    '.wGGGGGGggggggW.',
    '.wGGkKGGggLLggW.',
    '.wGkKKKGgLLLLgW.',
    '.wGKKKKGgLLLLgW.',
    '.wGGKKGGggllggW.',
    '.wGGGGGGggggggW.',
    '.wWWWWWWWWWWWWW.',
    '................',
  ],
  palette: { K: '#18191d', k: '#58607a', L: '#f7f2e3', l: '#cfc4a3', g: '#5cb542', G: '#479a2f', w: '#a87442', W: '#5e3a18' },
};

// Headline Rush icon: a front page with a red masthead and a gold "breaking" box (16x16, '.' = transparent).
const typerIcon = {
  rows: [
    '................',
    '.KKKKKKKKKKKK...',
    '.KWWWWWWWWWWKK..',
    '.KWRRRRRRRRWKsK.',
    '.KWRRRRRRRRWKsK.',
    '.KWWWWWWWWWWKsK.',
    '.KWggggWYYYWKsK.',
    '.KWWWWWWYyYWKsK.',
    '.KWggggWYYYWKsK.',
    '.KWWWWWWWWWWKsK.',
    '.KWggggggggWKsK.',
    '.KWWWWWWWWWWKsK.',
    '.KWgggggggWWKsK.',
    '.KWWWWWWWWWWKsK.',
    '.KKKKKKKKKKKKKK.',
    '................',
  ],
  palette: { K: '#18191d', W: '#fdfbf2', R: '#d8342a', g: '#8d8a80', Y: '#ffd23a', y: '#d39b1c', s: '#cfc8b4' },
};


const BUILD = {
  about: S.buildMonitor, resume: S.buildDoc, projects: S.buildFolder, music: S.buildCD, contact: S.buildEnvelope,
  games: S.buildJoystick, recycle: S.buildBin, bin: S.buildBin,
  notepad: S.buildNotepad, paint: S.buildPaint, browser: S.buildBrowser, media: S.buildMedia,
  mines: S.buildMines, solitaire: S.buildSolitaire, pinball: S.buildPinball, folder: S.buildFolderPlain,
  snake: () => S.buildFromRows(snakeIcon), inbox: () => S.buildFromRows(inboxIcon), reversi: () => S.buildFromRows(reversiIcon), typer: () => S.buildFromRows(typerIcon),
  sun: S.buildSun, net: S.buildNet, speaker: S.buildSpeaker, fx: S.buildFx,
  terminal: S.buildTerminal, logo: S.buildLogo, error: S.buildErrorIcon, info: S.buildInfoIcon,
  power: S.buildPower, sunset: S.buildSunset, moon: S.buildMoon, logoff: S.buildLogoff, cursor: S.buildCursor,
};
const voxCache = new Map();
export function voxFor(key) {
  if (!voxCache.has(key)) voxCache.set(key, (BUILD[key] || BUILD.folder)());
  return voxCache.get(key);
}

const urlCache = new Map();
// data URL of the sprite at an integer pixel scale
export function spriteURL(key, scale = 2, { shadow = true, bevel = false } = {}) {
  const k = `${key}|${scale}|${shadow}|${bevel}`;
  if (!urlCache.has(k)) urlCache.set(k, S.sprite2D(voxFor(key), scale, { shadow, bevel }).toDataURL());
  return urlCache.get(k);
}

// <img> of the sprite, `px` CSS pixels wide. Rendered at ~2 device px per sprite pixel so it stays crisp on HiDPI.
export function iconImg(key, px = 16, { shadow = true, bevel } = {}) {
  const f = voxFor(key).front();
  const scale = Math.max(1, Math.round((px * 2) / f.w));
  const img = new Image();
  img.src = spriteURL(key, scale, { shadow, bevel: bevel ?? scale >= 3 });
  img.alt = '';
  img.draggable = false;
  img.className = 'px-icon';
  img.style.width = px + 'px';
  img.style.height = 'auto';
  return img;
}

// canvas version (used where the original markup expects a canvas, e.g. [data-sprite])
export function iconCanvas(key, scale = 2, opts) { return S.sprite2D(voxFor(key), scale, opts); }
