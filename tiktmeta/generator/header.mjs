// Standalone TiktMeta header using self-contained CSS (no Tailwind CDN).
// Self-contained: exports renderHeader(locale, route) + headerJS.
// All styling via .tm-* classes defined in assets.mjs CSS.

import { LOCALES, DEFAULT_LOCALE, lp, hreflangTag } from './i18n.mjs';
import { getContent, localizedPages } from './content.mjs';
import { icon } from './icons.mjs';

const SITE = 'TikNoWatermark.app';
const DOMAIN = (process.env.SITE_DOMAIN || 'https://tiktmeta.xfrancois786.workers.dev').replace(/\/$/, '');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------------------
// JS — self-contained (no CSS needed, Tailwind handles styling)
// ---------------------------------------------------------------------------
export const headerJS = `(function(){
  // Language dropdown — open/closed via .is-open class (CSS handles visibility)
  var langBtn=document.querySelector('[data-tm-lang-btn]');
  var langMenu=document.querySelector('.tm-lang-menu');
  if(langBtn&&langMenu){
    function closeLang(){ langMenu.classList.remove('is-open'); langBtn.setAttribute('aria-expanded','false'); }
    function openLang(){ langMenu.classList.add('is-open'); langBtn.setAttribute('aria-expanded','true'); }
    langBtn.addEventListener('click',function(e){ e.stopPropagation(); if(langMenu.classList.contains('is-open')){closeLang();}else{openLang();} });
    langMenu.querySelectorAll('a').forEach(function(o){ o.addEventListener('click',closeLang); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&langMenu.classList.contains('is-open')){closeLang();} });
    document.addEventListener('click',function(e){ if(langMenu.classList.contains('is-open')&&!langMenu.contains(e.target)&&!langBtn.contains(e.target)){closeLang();} });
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
})();`;

// ---------------------------------------------------------------------------
// Render — all styling via Tailwind utility classes
// ---------------------------------------------------------------------------
export function renderHeader(locale, route) {
  // `route` may be a makeUrl(locale)->path function (preferred, from shell):
  // language links then point at the equivalent page in each locale with
  // that locale's localized slug (e.g. /es/tools/descargar-tiktok-hd-marca
  // -> /pt/tools/baixar-tiktok-hd-marca), not a naive prefix swap.
  const makeUrl = typeof route === 'function' ? route : null;
  const c = getContent(locale);
  const ui = c.ui;
  const labels = c.categoryLabels;
  const home = lp(locale, '/');
  const currentCode = LOCALES.find((l) => l.code === locale)?.code.toUpperCase() || locale;
  const isRTL = c.locale && c.locale.startsWith('ar') ? 'rtl' : 'ltr';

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
      return `<details class="tm-nav-drop">
        <summary class="tm-nav-summary">${esc(label)}</summary>
        <div class="tm-nav-menu">
          <a href="${lp(locale, '/tools')}" class="tm-nav-menu-item">${esc(ui.common.tools)}</a>
          ${Object.keys(labels).map((cat) => `<a href="${lp(locale, '/tools')}#${cat}" class="tm-nav-menu-item">${esc(labels[cat])}</a>`).join('')}
        </div>
      </details>`;
    }
    return `<a href="${r.startsWith('/' + locale + '/') ? r : lp(locale, r)}" class="tm-nav-link">${esc(label)}</a>`;
  }).join('\n        ');

  const langs = LOCALES.map((l) => {
    const href = makeUrl ? makeUrl(l.code) : lp(l.code, '/' + (route === '/' ? '' : String(route).replace(/^\//, '')));
    const isActive = l.code === locale;
    const codeLabel = l.code.toUpperCase();
    return `<a href="${href}" hreflang="${hreflangTag(l.code)}" class="tm-lang-item${isActive ? ' tm-lang-item-active' : ''}"><span class="tm-lang-code">${codeLabel}</span><span class="tm-lang-name">${esc(l.label)}</span>${isActive ? '<span class="tm-lang-check">✓</span>' : ''}</a>`;
  }).join('\n        ');

  // Skip-to-content link (accessibility)
  const skipLink = `<a href="#main-content" class="skip-link">${esc(ui.common.skipToContent || 'Skip to content')}</a>`;

  return `<header class="tm-header">
    <div class="tm-header-inner">
      ${skipLink}
      <!-- Brand -->
      <a href="${home}" class="tm-brand">
        <img class="tm-logo" src="/assets/img/logo-sm.webp" alt="${SITE} logo" width="40" height="40" srcset="/assets/img/logo-sm.webp 1x, /assets/img/logo-sm.webp 2x" fetchpriority="high" />
        <span>${SITE}</span>
      </a>

      <!-- Nav (hidden on mobile) -->
      <nav class="tm-nav" aria-label="Main">${items}</nav>

      <!-- Actions -->
      <div class="tm-actions">
        <!-- Theme toggle -->
        <button type="button" class="tm-icon-btn" data-tm-theme-toggle aria-label="${esc(ui.common.toggleTheme || 'Toggle theme')}" title="${esc(ui.common.toggleTheme || 'Toggle theme')}">
          ${icon('sun', 16, 'ico')}
        </button>

        <!-- Language toggle -->
        <div class="tm-lang-wrapper">
          <button type="button" class="tm-lang-trigger" data-tm-lang-btn aria-expanded="false" aria-haspopup="listbox" aria-label="${currentCode} - ${ui.common.language}">
            <span class="tm-icon-sm">${icon('globe', 16, 'ico')}</span>
            <span class="tm-lang-code">${currentCode}</span>
            <svg class="tm-icon-sm tm-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
          <div class="tm-lang-menu">
            ${langs}
          </div>
        </div>
      </div>
    </div>
  </header>`;
}
