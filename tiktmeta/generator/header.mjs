// Standalone, independent TiktMeta header component.
// Self-contained: exports renderHeader(locale, route, opts) + headerCSS + headerJS.
// Design: clean navbar like tiksnap.es — logo left, nav center, actions right,
// slide-in drawer from right on mobile, language dropdown with 2-col grid.

import { LOCALES, DEFAULT_LOCALE, lp } from './i18n.mjs';
import { getContent } from './content.mjs';
import { icon, CATEGORY_ICON } from './icons.mjs';
import { TOOL_CATEGORIES } from './data.mjs';

const SITE = 'TiktMeta';
const DOMAIN = (process.env.SITE_DOMAIN || 'https://tiktmeta.com').replace(/\/$/, '');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------------------
// CSS — self-contained, no external framework needed
// ---------------------------------------------------------------------------
export const headerCSS = `
/* TiktMeta standalone header */
.tm-header{position:sticky;top:0;z-index:60;background:rgba(11,11,16,0.92);backdrop-filter:blur(10px);border-bottom:1px solid rgba(38,38,48,0.8)}
.tm-wrap{max-width:1120px;margin:0 auto;padding:0 20px}
.tm-inner{display:flex;align-items:center;justify-content:space-between;height:60px;position:relative}
.tm-brand{display:flex;align-items:center;gap:8px;font-weight:800;color:#e8e8ef;font-size:20px;text-decoration:none}
.tm-brand .ico-wrap{display:inline-flex;align-items:center;color:#e11d48}
.tm-brand .brand-name{font-size:20px}
.tm-nav{display:flex;align-items:center;gap:10px;flex-wrap:nowrap}
.tm-nav-link{color:#9a9aa8;padding:8px 10px;border-radius:8px;font-weight:600;font-size:14px;white-space:nowrap;text-decoration:none}
.tm-nav-link:hover,.tm-nav-link.active{color:#e8e8ef;background:#15151c}
.tm-nav-drop{position:relative}
.tm-nav-drop > summary{list-style:none;color:#9a9aa8;padding:8px 10px;border-radius:8px;font-weight:600;font-size:14px;cursor:pointer}
.tm-nav-drop > summary:hover{color:#e8e8ef;background:#15151c}
.tm-nav-drop-menu{position:absolute;top:100%;left:0;background:#15151c;border:1px solid #262630;border-radius:10px;padding:8px;min-width:200px;display:none;max-height:70vh;overflow-y:auto;z-index:55}
.tm-nav-drop[open] > .tm-nav-drop-menu{display:block}
.tm-nav-drop-menu a{display:block;padding:7px 10px;color:#9a9aa8;border-radius:6px;font-size:14px;text-decoration:none}
.tm-nav-drop-menu a:hover{background:#0b0b10;color:#e8e8ef}
.tm-actions{display:flex;align-items:center;gap:10px}
.tm-btn{display:inline-flex;align-items:center;gap:6px;background:#15151c;border:1px solid #262630;color:#e8e8ef;border-radius:10px;padding:8px 12px;font-size:13px;cursor:pointer;font-weight:600}
.tm-btn:hover{color:#e8e8ef;background:#1e1e26;border-color:#3d3d4a}
.tm-btn .ico{color:#9a9aa8;display:block}
.tm-lang-btn{position:relative}
.tm-lang-dropdown{position:absolute;top:100%;right:0;z-index:70;width:min(340px,calc(100vw-1rem));padding:10px;background:rgba(11,11,16,0.96);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.12);border-radius:12px;box-shadow:0 20px 50px -12px rgba(0,0,0,0.6)}
.tm-lang-dropdown[hidden]{display:none}
.tm-lang-list{display:grid;grid-template-columns:repeat(2,1fr);gap:5px}
.tm-lang-item{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:8px;color:#9a9aa8;font-size:14px;font-weight:600;border:1px solid transparent;text-decoration:none}
.tm-lang-item:hover{background:rgba(255,255,255,0.1);color:#e8e8ef}
.tm-lang-item.active{color:#e8e8ef;background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2)}
.tm-lang-item.active .tm-lang-check{color:#e11d48}
.tm-lang-code{color:#9a9aa8;font-size:12px;font-weight:700;min-width:24px;display:inline-block}
.tm-lang-name{flex:1;min-width:0}
@media(max-width:520px){.tm-lang-list{grid-template-columns:1fr}}

/* Mobile drawer — slide-in from right */
.tm-drawer{position:fixed;top:0;right:0;z-index:65;width:min(320px,85vw);max-height:100vh;background:#15151c;border-left:1px solid #262630;box-shadow:-10px 0 30px rgba(0,0,0,0.4);flex-direction:column;transform:translateX(100%);transition:transform 0.25s ease}
.tm-drawer.open{transform:translateX(0)}
.tm-drawer-header{display:flex;align-items:center;justify-content:space-between;padding:16px;border-bottom:1px solid #262630}
.tm-drawer-title{font-size:16px;font-weight:600;color:#e8e8ef}
.tm-drawer-close{background:none;border:0;color:#9a9aa8;cursor:pointer;padding:4px;display:inline-flex;align-items:center;justify-content:center}
.tm-drawer-close:hover{color:#e8e8ef}
.tm-drawer-body{padding:12px;overflow-y:auto;flex:1}
.tm-nav-list{display:flex;flex-direction:column;gap:0}
.tm-nav-list .tm-nav-link{display:block;padding:12px 14px;font-size:15px;border-radius:8px;color:#e8e8ef;text-decoration:none}
.tm-nav-list .tm-nav-link:hover{background:#0b0b10;color:#e11d48}
.tm-nav-drop-mobile{width:100%}
.tm-drop-menu-mobile{position:relative;top:auto;left:auto;background:transparent;border:none;padding:4px 0 0 16px}
.tm-drop-menu-mobile a{padding:8px 12px;font-size:14px;color:#9a9aa8;display:block;text-decoration:none}
.tm-drop-menu-mobile a:hover{background:#0b0b10;color:#e8e8ef}
.tm-backdrop{position:fixed;inset:0;z-index:62;background:rgba(0,0,0,0.4);backdrop-filter:blur(2px)}
.tm-backdrop[hidden]{display:none}
@media(min-width:768px){
  .tm-drawer{display:none}
  .tm-backdrop{display:none}
  .tm-drawer-header{display:none}
}

/* Theme toggle icon visibility */
[data-theme="light"] .tm-theme-dark{display:none}
[data-theme="dark"] .tm-theme-light{display:none}
[data-theme="light"] .tm-theme-light{display:inline}
[data-theme="dark"] .tm-theme-dark{display:inline}
`;

// ---------------------------------------------------------------------------
// JS — self-contained
// ---------------------------------------------------------------------------
export const headerJS = `(function(){
  var drawer=document.querySelector('[data-tm-drawer]');
  var btnOpen=document.querySelector('[data-tm-menu-open]');
  var btnClose=document.querySelector('[data-tm-menu-close]');
  var backdrop=document.querySelector('[data-tm-backdrop]');
  function closeDrawer(){ if(drawer)drawer.classList.remove('open'); if(backdrop)backdrop.hidden=true; }
  function openDrawer(){ if(drawer)drawer.classList.add('open'); if(backdrop)backdrop.hidden=false; }
  if(btnOpen&&drawer){ btnOpen.addEventListener('click',function(e){ e.stopPropagation(); openDrawer(); }); }
  if(btnClose&&drawer){ btnClose.addEventListener('click',closeDrawer); }
  if(backdrop){ backdrop.addEventListener('click',closeDrawer); }
  if(drawer){ drawer.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',closeDrawer); }); }
  window.addEventListener('resize',function(){ if(window.innerWidth>=768){ closeDrawer(); } });

  var langDropdown=document.querySelector('[data-tm-lang-dropdown]');
  var langBtn=document.querySelector('[data-tm-lang-btn]');
  if(langDropdown&&langBtn){
    function closeLang(){ langDropdown.hidden=true; }
    langBtn.addEventListener('click',function(e){ e.stopPropagation(); langDropdown.hidden=false; });
    langDropdown.querySelectorAll('.tm-lang-item').forEach(function(o){ o.addEventListener('click',closeLang); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!langDropdown.hidden)closeLang(); });
    document.addEventListener('click',function(e){ if(!langDropdown.hidden&&!langDropdown.contains(e.target)&&!langBtn.contains(e.target))closeLang(); });
  }
  var themeBtn=document.querySelector('[data-tm-theme-toggle]');
  if(themeBtn){
    themeBtn.addEventListener('click',function(){
      var cur=document.documentElement.getAttribute('data-theme')==='light'?'light':'dark';
      var next=cur==='dark'?'light':'dark';
      document.documentElement.setAttribute('data-theme',next);
      try{localStorage.setItem('theme',next);}catch(e){}
    });
  }
})();`;

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------
export function renderHeader(locale, route) {
  const c = getContent(locale);
  const ui = c.ui;
  const labels = c.categoryLabels;
  const home = lp(locale, '/');
  const currentCode = LOCALES.find((l) => l.code === locale)?.code.toUpperCase() || locale;

  const nav = [
    ['home', '/'],
    ['tools', '/tools'],
    ['blog', '/blog'],
    ['about', '/about'],
    ['contact', '/contact'],
    ['faq', '/faq'],
  ];

  const items = nav.map(([key, r]) => {
    const label = ui.nav[key] || key;
    if (key === 'tools') {
      return `<details class="tm-nav-drop"><summary class="tm-nav-drop-summary">${label}</summary><div class="tm-nav-drop-menu"><a href="${lp(locale, '/tools')}">${ui.common.tools}</a>${Object.keys(labels).map((cat) => `<a href="${lp(locale, '/tools')}#${cat}">${esc(labels[cat])}</a>`).join('')}</div></details>`;
    }
    return `<a class="tm-nav-link" href="${lp(locale, r)}">${esc(label)}</a>`;
  }).join('\n        ');

  const langs = LOCALES.map((l) => {
    const href = lp(l.code, '/' + (route === '/' ? '' : route.replace(/^\//, '')));
    const isActive = l.code === locale;
    const codeLabel = l.code.toUpperCase();
    return `<a href="${href}" hreflang="${l.code}" class="tm-lang-item${isActive ? ' active' : ''}" data-name="${esc((l.label + ' ' + l.code).toLowerCase())}"><span class="tm-lang-code">${codeLabel}</span><span class="tm-lang-name">${esc(l.label)}</span>${isActive ? '<span class="tm-lang-check">✓</span>' : ''}</a>`;
  }).join('\n        ');

  return `<header class="tm-header"><div class="tm-wrap tm-inner">
    <a class="tm-brand" href="${home}"><span class="ico-wrap">${icon('download', 22, 'ico')}</span><span class="brand-name">${SITE}</span></a>
    <nav class="tm-nav" aria-label="Main">${items}</nav>
    <div class="tm-actions">
      <button type="button" class="tm-btn" data-tm-theme-toggle aria-label="Toggle theme"><svg class="ico tm-theme-light" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg><svg class="ico tm-theme-dark" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></button>
      <button type="button" class="tm-btn tm-lang-btn" data-tm-lang-btn aria-haspopup="dialog" aria-label="${ui.common.language}">${icon('globe', 14, 'ico')}<span>${currentCode}</span>${icon('chevron-down', 12, 'ico')}</button>
      <div class="tm-lang-dropdown" data-tm-lang-dropdown hidden>
        <div class="tm-lang-list">${langs}</div>
      </div>
      <button type="button" class="tm-btn" data-tm-menu-open aria-label="Menu">${icon('menu', 20, 'ico')}</button>
    </div>
  </div></header>

  <nav class="tm-drawer" data-tm-drawer aria-label="Menu">
    <div class="tm-drawer-header"><span class="tm-drawer-title">Menu</span><button type="button" class="tm-drawer-close" data-tm-menu-close aria-label="Close menu">${icon('x', 20, 'ico')}</button></div>
    <div class="tm-drawer-body"><ul class="tm-nav-list" aria-label="Main">${items.replace(/class="tm-nav-link"/g,'class="tm-nav-link tm-nav-link-mobile"')}</ul></div>
  </nav>
  <div class="tm-backdrop" data-tm-backdrop hidden></div>`;
}
