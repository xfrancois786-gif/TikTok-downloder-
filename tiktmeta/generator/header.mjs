// Standalone TiktMeta header using inline CSS (no Tailwind CDN required).
// Self-contained: exports renderHeader(locale, route) + headerJS.

import { LOCALES, DEFAULT_LOCALE, lp } from './i18n.mjs';
import { getContent, localizedPages } from './content.mjs';
import { icon } from './icons.mjs';

const SITE = 'TiktMeta';
const DOMAIN = (process.env.SITE_DOMAIN || 'https://tiktmeta.com').replace(/\/$/, '');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------------------
// JS — self-contained (uses CSS classes from inline stylesheet)
// ---------------------------------------------------------------------------
export const headerJS = `(function(){
  // Language dropdown
  var langDropdown=document.querySelector('[data-tm-lang-dropdown]');
  var langBtn=document.querySelector('[data-tm-lang-btn]');
  if(langDropdown&&langBtn){
    function closeLang(){ langDropdown.hidden=true; }
    langBtn.addEventListener('click',function(e){ e.stopPropagation(); langDropdown.hidden=false; });
    langDropdown.querySelectorAll('[data-tm-lang-item]').forEach(function(o){ o.addEventListener('click',closeLang); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!langDropdown.hidden)closeLang(); });
    document.addEventListener('click',function(e){ if(!langDropdown.hidden&&!langDropdown.contains(e.target)&&!langBtn.contains(e.target))closeLang(); });
  }

  // Theme toggle
  var themeBtn=document.querySelector('[data-tm-theme-toggle]');
  if(themeBtn){
    themeBtn.addEventListener('click',function(){
      var cur=document.documentElement.getAttribute('data-theme')==='light'?'light':'dark';
      var next=cur==='dark'?'light':'dark';
      document.documentElement.setAttribute('data-theme',next);
      if(next==='dark')document.documentElement.classList.add('dark');else document.documentElement.classList.remove('dark');
      try{localStorage.setItem('theme',next);}catch(e){}
    });
  }

  // Mobile menu
  var menuBtn=document.querySelector('[data-menu-toggle]');
  var menuClose=document.querySelector('[data-menu-close]');
  var drawer=document.querySelector('[data-menu-drawer]');
  var backdrop=document.querySelector('[data-menu-backdrop]');
  function closeMenu(){ if(!drawer)return; drawer.classList.remove('open'); if(backdrop)backdrop.hidden=true; }
  if(menuBtn&&drawer){ menuBtn.addEventListener('click',function(){ drawer.classList.add('open'); if(backdrop)backdrop.hidden=false; }); }
  if(menuClose&&drawer){ menuClose.addEventListener('click',closeMenu); }
  if(backdrop&&drawer){ backdrop.addEventListener('click',closeMenu); }
  if(drawer){ drawer.querySelectorAll('a').forEach(function(a){ a.addEventListener('click',closeMenu); }); }
  window.addEventListener('resize',function(){ if(window.innerWidth>=768){ closeMenu(); } });
})();`;

// ---------------------------------------------------------------------------
// Render — uses custom CSS classes from inline stylesheet (no Tailwind CDN)
// ---------------------------------------------------------------------------
export function renderHeader(locale, route) {
  const c = getContent(locale);
  const ui = c.ui;
  const labels = c.categoryLabels;
  const home = lp(locale, '/');
  const currentCode = LOCALES.find((l) => l.code === locale)?.code.toUpperCase() || locale;

  const pages = localizedPages(locale);
  const pageUrl = (key) => {
    const p = pages.find((pg) => pg.key === key);
    return lp(locale, '/' + (p ? p.urlSlug : key.replace(/^\//, '')));
  };

  const nav = [
    ['home', '/'],
    ['tools', '/tools'],
    ['blog', '/blog'],
    ['about', pageUrl('about')],
    ['contact', pageUrl('contact')],
    ['faq', pageUrl('faq')],
  ];

  const items = nav.map(([key, r]) => {
    const label = ui.nav[key] || key;
    if (key === 'tools') {
      const catLinks = Object.keys(labels).map((cat) =>
        `<a href="${lp(locale, '/tools')}#${cat}" class="nav-link">${esc(labels[cat])}</a>`
      ).join('');
      return `
        <div class="nav-drop">
          <span class="nav-link" tabindex="0" aria-haspopup="true">${esc(label)}</span>
          <div class="nav-drop-menu">
            <a href="${lp(locale, '/tools')}" class="nav-link">${esc(ui.common.tools)}</a>
            ${catLinks}
          </div>
        </div>
      `;
    }
    return `<a href="${r.startsWith('/' + locale + '/') ? r : lp(locale, r)}" class="nav-link">${esc(label)}</a>`;
  }).join('\n        ');

  const langs = LOCALES.map((l) => {
    const href = lp(l.code, '/' + (route === '/' ? '' : route.replace(/^\//, '')));
    const isActive = l.code === locale;
    const codeLabel = l.code.toUpperCase();
    return `<a href="${href}" hreflang="${l.code}" data-tm-lang-item class="lang-item ${isActive ? 'active' : ''}"><span class="lang-code">${codeLabel}</span><span class="lang-name">${esc(l.label)}</span>${isActive ? '<span class="lang-active">✓</span>' : ''}</a>`;
  }).join('\n        ');

  return `
<header class="tm-header" role="banner">
  <div class="header-inner">
    <a href="${home}" class="brand" aria-label="${SITE} Home">
      <span class="brand-mark">${icon('download', 20, 'ico')}</span>
      <span class="brand-name">${SITE}</span>
    </a>

    <nav class="nav" aria-label="Main navigation">
      ${items}
    </nav>

    <div class="header-actions">
      <button type="button" class="theme-toggle" data-tm-theme-toggle aria-label="${ui.common.themeToggle || 'Toggle theme'}">
        <svg class="theme-dark-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
        <svg class="theme-light-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
      </button>

      <div class="tm-lang-btn" role="dialog" aria-label="${ui.common.language}">
        <button type="button" class="lang-btn" data-tm-lang-btn aria-haspopup="dialog" aria-label="${ui.common.language}">
          <span class="lang-btn-icon">${icon('globe', 16, 'ico')}</span>
          <span class="lang-btn-text">${currentCode}</span>
          <svg class="lang-btn-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button>
        <div data-tm-lang-dropdown class="lang-dropdown" hidden>
          <div class="lang-list">${langs}</div>
        </div>
      </div>

      <button type="button" class="menu-toggle" data-menu-toggle aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
      </button>
    </div>
  </div>
</header>

<div class="menu-backdrop" data-menu-backdrop hidden></div>
<nav class="nav-mobile drawer" id="mobile-menu" data-menu-drawer role="navigation" aria-label="Mobile menu">
  <div class="drawer-header">
    <span class="drawer-title">${SITE}</span>
    <button type="button" class="btn-close" data-menu-close aria-label="Close menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
  </div>
  <div class="drawer-body">
    <div class="nav-list">
      ${nav.map(([key, r]) => {
        const label = ui.nav[key] || key;
        if (key === 'tools') {
          const catLinks = Object.keys(labels).map((cat) =>
            `<a href="${lp(locale, '/tools')}#${cat}" class="nav-link">${esc(labels[cat])}</a>`
          ).join('');
          return `
            <div class="nav-drop">
              <span class="nav-link" tabindex="0">${esc(label)}</span>
              <div class="nav-drop-menu">
                <a href="${lp(locale, '/tools')}" class="nav-link">${esc(ui.common.tools)}</a>
                ${catLinks}
              </div>
            </div>
          `;
        }
        return `<a href="${lp(locale, r)}" class="nav-link">${esc(label)}</a>`;
      }).join('')}
    </div>

    <div class="lang-list-mobile">
      ${LOCALES.map((l) => {
        const href = lp(l.code, '/' + (route === '/' ? '' : route.replace(/^\//, '')));
        const isActive = l.code === locale;
        const codeLabel = l.code.toUpperCase();
        return `<a href="${href}" hreflang="${l.code}" class="lang-item ${isActive ? 'active' : ''}"><span class="lang-code">${l.code.toUpperCase()}</span><span class="lang-name">${esc(l.label)}</span>${isActive ? '<span class="lang-active">✓</span>' : ''}</a>`;
      }).join('')}
    </div>
  </div>
</nav>
`;
}