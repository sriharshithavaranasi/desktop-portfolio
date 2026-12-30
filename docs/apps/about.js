// About Me: who Harshitha is, at a glance, for recruiters.
import { h, setupRoot, iconSVG } from './projects.kit.js';
import resume from '../lib/resume-data.js';

const badge = key => '<img src="./data/covers/'+key+'.jpg" alt="" width="32" height="32" style="object-fit:cover;border-radius:3px">';
const BADGES = {
  work: badge('agentrust'), hardware: badge('lumi'), edge: badge('edge'),
  research: `<svg viewBox="0 0 32 32" width="32" height="32"><defs><linearGradient id="kxab3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e4e8ef"/></linearGradient></defs>
    <rect x="3" y="4" width="26" height="17" rx="1" fill="url(#kxab3)" stroke="#5b616c"/><rect x="2" y="3" width="28" height="2.4" rx="1" fill="#8a919e"/>
    <rect x="7" y="13" width="3.4" height="5" fill="#2f9be0"/><rect x="12.4" y="10" width="3.4" height="8" fill="#3caa3c"/><rect x="17.8" y="7.4" width="3.4" height="10.6" fill="#f7c21e"/>
    <path d="M16 21v6M11 29l5-2.4 5 2.4" stroke="#5b616c" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
};

export default {
  id: 'about',
  title: 'About Me',
  icon: 'about',
  size: [660, 590],
  minSize: [360, 320],
  single: true,
  resizable: true,
  mount(root, ctx) {
    const bag = setupRoot(root);
    const nameEl = h('h1', { class: 'ab-name', text: resume.name });
    const nickEl = h('span', { class: 'ab-nick', text: `"${resume.nickname}"` });
    const roleEl = h('p', { class: 'ab-role', text: resume.tagline.replace(/\s*\|\s*/g, ' · ') });
    const locEl = h('p', { class: 'ab-loc' }, h('span', { class: 'ab-pin', 'aria-hidden': 'true' }), h('span', { text: resume.location }));
    const bioEl = h('p', { class: 'ab-bio', text: resume.summary });

    const cards = resume.highlights.map((hl) => h('article', { class: 'ab-card' },
      h('span', { class: 'ab-badge', html: BADGES[hl.key] || '' }),
      h('div', { class: 'ab-card-text' }, h('h3', { text: hl.title }), h('p', { text: hl.text }))));

    const chips = resume.chips.map((c) => h('li', { class: 'ab-chip', text: c }));

    const btnResume = h('button', { class: 'xp-btn default', type: 'button' }, h('span', { html: iconSVG('doc', 16) }), 'Open My Resume');
    const btnProjects = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('folder', 16) }), 'View My Projects');
    const btnContact = h('button', { class: 'xp-btn', type: 'button' }, h('span', { html: iconSVG('mail', 16) }), 'Contact Me');
    const btnLinked = h('button', { class: 'xp-btn', type: 'button', hidden: true }, h('span', { html: iconSVG('linkedin', 16) }), 'LinkedIn');
    btnResume.addEventListener('click', () => ctx.openApp('resume'));
    btnProjects.addEventListener('click', () => ctx.openApp('projects'));
    btnContact.addEventListener('click', () => ctx.openApp('contact'));

    const terminal = h('div', { class: 'ab-terminal' });
    terminal.append(ctx.icon('terminal',96,{shadow:false,bevel:true}));
    const btnGit=h('button',{class:'xp-btn',type:'button',text:'GitHub',hidden:true});

    root.append(
      h('div', { class: 'ab-scroll' },
        h('header', { class: 'ab-head' },
          terminal,
          h('div', { class: 'ab-id' }, h('div', { class: 'ab-nameline' }, nameEl, nickEl), roleEl, locEl)),
        h('div', { class: 'ab-body' },
          h('section', { class: 'ab-sec' }, h('h2', { text: 'About me' }), bioEl),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Highlights' }), h('div', { class: 'ab-cards' }, cards)),
          h('section', { class: 'ab-sec' }, h('h2', { text: 'Skills' }), h('ul', { class: 'ab-chips' }, chips)))),
      h('footer', { class: 'ab-actions' }, btnResume, btnProjects, btnContact, btnLinked, btnGit));

    let alive = true;
    ctx.site.then((site) => {
      if (!alive) return;
      const s = (site && site.settings) || {};
      if (s.displayName) nameEl.textContent = s.displayName;
      if (s.nickname) nickEl.textContent = `"${s.nickname}"`;
      if (s.role) roleEl.textContent = s.role;
      if (s.location) locEl.lastChild.textContent = s.location;
      if (s.about) bioEl.textContent = s.about;
      if (s.github) {
        btnGit.hidden=false;btnGit.addEventListener('click',()=>window.open(s.github,'_blank','noopener'));
      }
      if (s.linkedin) {
        btnLinked.hidden = false;
        btnLinked.addEventListener('click', () => window.open(s.linkedin, '_blank', 'noopener'));
      }
    }).catch(() => {});

    return {
      unmount() { alive = false; bag.dispose(); },
      onFocus() {},
    };
  },
};

export const appStyles = "/* About Me (apps-owned). Scoped under .app-about */\n.app-about { container-type: inline-size; container-name: kxabout; }\n.app-about .ab-scroll { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; background: #fff; }\n\n.app-about .ab-head {\n  position: relative; display: flex; align-items: center; gap: 18px; padding: 18px 22px 20px;\n  background:\n    radial-gradient(120% 140% at 0% 0%, rgba(255,255,255,.22), rgba(255,255,255,0) 55%),\n    linear-gradient(180deg, #3b7ff0 0%, #2b65dc 55%, #2457c9 100%);\n  color: #fff;\n}\n.app-about .ab-head::after {\n  content: \"\"; position: absolute; left: 0; right: 0; bottom: 0; height: 3px;\n  background: linear-gradient(90deg, rgba(248,162,74,0) 0%, #f8a24a 25%, #ffd9a6 50%, #f8a24a 75%, rgba(248,162,74,0) 100%);\n}\n.app-about .ab-terminal {\n  flex: none; width: 104px; height: 104px; padding: 3px; border-radius: 6px;\n  background: linear-gradient(180deg, #fff, #dfe8fb); box-shadow: 0 0 0 1px #1a4cb5, 0 3px 8px rgba(0,10,50,.35);\n}\n.app-about .ab-terminal canvas { display: block; border-radius: 3px; image-rendering: pixelated; }\n.app-about .ab-id { min-width: 0; }\n.app-about .ab-nameline { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; }\n.app-about .ab-name {\n  margin: 0; font: bold 26px/1.1 \"Trebuchet MS\", Tahoma, sans-serif; letter-spacing: .2px;\n  text-shadow: 1px 1px 0 #0b2a8a, 0 0 6px rgba(0,20,80,.35);\n}\n.app-about .ab-nick { font: italic 15px \"Trebuchet MS\", Tahoma, sans-serif; color: #d8e6ff; }\n.app-about .ab-role { margin: 7px 0 0; font: bold 12px/1.4 Tahoma, Verdana, sans-serif; color: #fff; }\n.app-about .ab-loc { margin: 5px 0 0; display: flex; align-items: center; gap: 6px; font: 11px Tahoma, Verdana, sans-serif; color: #dbe7ff; }\n.app-about .ab-pin { width: 9px; height: 12px; flex: none; background:\n  radial-gradient(circle at 50% 36%, #fff 0 1.6px, transparent 2px),\n  radial-gradient(circle at 50% 36%, #ff7a52 0 4.4px, transparent 4.6px);\n  clip-path: polygon(0 0, 100% 0, 100% 60%, 50% 100%, 0 60%); }\n\n.app-about .ab-body { padding: 6px 22px 18px; }\n.app-about .ab-sec { margin-top: 14px; }\n.app-about .ab-sec h2 {\n  margin: 0 0 8px; padding-bottom: 3px; font: bold 12px Tahoma, Verdana, sans-serif; color: #1a4fb8;\n  border-bottom: 1px solid transparent;\n  border-image: linear-gradient(90deg, #6f9ae8 0%, #c5d5f3 55%, rgba(255,255,255,0) 100%) 1;\n}\n.app-about .ab-bio { margin: 0; font: 12.5px/1.6 Tahoma, Verdana, sans-serif; color: #1f1f1f; -webkit-user-select: text; user-select: text; max-width: 62em; }\n\n.app-about .ab-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 9px; }\n.app-about .ab-card {\n  display: flex; gap: 11px; align-items: flex-start; padding: 10px 12px 11px 10px;\n  background: linear-gradient(180deg, #fbfcff 0%, #eef3fd 100%); border: 1px solid #c8d5ef; border-radius: 4px;\n  box-shadow: inset 0 1px 0 #fff;\n}\n.app-about .ab-badge { flex: none; width: 36px; height: 36px; display: grid; place-items: center; border-radius: 5px;\n  background: linear-gradient(180deg, #fff, #e3ebfa); box-shadow: 0 0 0 1px #c3d1ee; }\n.app-about .ab-badge svg { display: block; filter: drop-shadow(0 1px 0 rgba(0,0,40,.18)); }\n.app-about .ab-card h3 { margin: 1px 0 3px; font: bold 12px/1.3 Tahoma, Verdana, sans-serif; color: #0b3c9e; }\n.app-about .ab-card p { margin: 0; font: 11.5px/1.45 Tahoma, Verdana, sans-serif; color: #333; }\n\n.app-about .ab-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }\n.app-about .ab-chip {\n  padding: 3px 9px 4px; font: 11px Tahoma, Verdana, sans-serif; color: #173f8f; white-space: nowrap;\n  border: 1px solid #a9bfe9; border-radius: 10px; background: linear-gradient(180deg, #fff 0%, #e6eefc 100%);\n}\n\n.app-about .ab-actions {\n  flex: none; display: flex; flex-wrap: wrap; gap: 6px; justify-content: flex-end; padding: 9px 12px;\n  background: #ece9d8; border-top: 1px solid #c9c5b2; box-shadow: inset 0 1px 0 #fff;\n}\n.app-about .ab-actions .xp-btn { min-width: 0; padding: 0 11px; }\n.app-about .ab-actions .xp-btn svg { display: block; }\n\n@container kxabout (max-width: 520px) {\n  .app-about .ab-head { padding: 14px; gap: 12px; }\n  .app-about .ab-terminal { width: 80px; height: 80px; }\n  .app-about .ab-terminal canvas { width: 74px !important; height: 74px !important; }\n  .app-about .ab-name { font-size: 21px; }\n  .app-about .ab-body { padding: 4px 14px 14px; }\n  .app-about .ab-cards { grid-template-columns: 1fr; }\n  .app-about .ab-actions { justify-content: stretch; }\n  .app-about .ab-actions .xp-btn { flex: 1 1 45%; }\n}\n";
