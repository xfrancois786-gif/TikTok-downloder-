// Standalone TiktMeta header using Tailwind CSS (CDN).
// Self-contained: exports renderHeader(locale, route) + headerJS.
// Requires Tailwind CDN script in <head> (added in templates.mjs head()).

import { LOCALES, DEFAULT_LOCALE, lp } from './i18n.mjs';
import { getContent, localizedPages } from './content.mjs';
import { icon } from './icons.mjs';

const SITE = 'TiktMeta';
const DOMAIN = (process.env.SITE_DOMAIN || 'https://tiktmeta.com').replace(/\/$/, '');

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------------------
// JS — self-contained (no CSS needed, Tailwind handles styling)
// ---------------------------------------------------------------------------
export const headerJS = `(function(){
  // Language dropdown — open/closed via data-open attribute (CSS handles visibility)
  var langWrapper=document.querySelector('.tm-lang-wrapper');
  var langBtn=document.querySelector('[data-tm-lang-btn]');
  var langMenu=document.querySelector('.tm-lang-menu');
  if(langWrapper&&langBtn&&langMenu){
    function closeLang(){ langWrapper.setAttribute('data-open','false'); langBtn.setAttribute('aria-expanded','false'); }
    function openLang(){ langWrapper.setAttribute('data-open','true'); langBtn.setAttribute('aria-expanded','true'); }
    langBtn.addEventListener('click',function(e){ e.stopPropagation(); if(langWrapper.getAttribute('data-open')==='true'){closeLang();}else{openLang();} });
    langMenu.querySelectorAll('a').forEach(function(o){ o.addEventListener('click',closeLang); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&langWrapper.getAttribute('data-open')==='true'){closeLang();} });
    document.addEventListener('click',function(e){ if(langWrapper.getAttribute('data-open')==='true'&&!langWrapper.contains(e.target)&&!langBtn.contains(e.target)){closeLang();} });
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
      return `<details class="group relative">
        <summary class="tm-nav-summary flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 list-none cursor-pointer">${esc(label)}</summary>
        <div class="tm-nav-menu absolute top-full left-0 z-50 mt-1 w-56 bg-gray-800 border border-gray-700 rounded-lg shadow-2xl overflow-hidden">
          <a href="${lp(locale, '/tools')}" class="block px-4 py-2 text-sm text-gray-400 hover:bg-gray-700 hover:text-white">${esc(ui.common.tools)}</a>
          ${Object.keys(labels).map((cat) => `<a href="${lp(locale, '/tools')}#${cat}" class="block px-4 py-2 text-sm text-gray-400 hover:bg-gray-700 hover:text-white">${esc(labels[cat])}</a>`).join('')}
        </div>
      </details>`;
    }
    return `<a href="${r.startsWith('/' + locale + '/') ? r : lp(locale, r)}" class="tm-nav-link">${esc(label)}</a>`;
  }).join('\n        ');

  const langs = LOCALES.map((l) => {
    const href = lp(l.code, '/' + (route === '/' ? '' : route.replace(/^\//, '')));
    const isActive = l.code === locale;
    const codeLabel = l.code.toUpperCase();
    return `<a href="${href}" hreflang="${l.code}" class="tm-lang-item${isActive ? ' tm-lang-item-active' : ''}"><span class="text-gray-500 font-mono text-xs min-w-[24px]">${codeLabel}</span><span class="flex-1 min-w-0 truncate">${esc(l.label)}</span>${isActive ? '<span class="text-brand-500">✓</span>' : ''}</a>`;
  }).join('\n        ');

  // Skip-to-content link (accessibility)
  const skipLink = `<a href="#main-content" class="skip-link">Skip to content</a>`;

  return `<header class="tm-header">
    <div class="tm-header-inner">
      ${skipLink}
      <!-- Brand -->
      <a href="${home}" class="tm-brand">
        <span class="text-brand-500">${icon('download', 20, 'ico')}</span>
        <span>${SITE}</span>
      </a>

      <!-- Nav (hidden on mobile) -->
      <nav class="tm-nav" aria-label="Main">${items}</nav>

      <!-- Actions -->
      <div class="tm-actions">
        <!-- Theme toggle -->
        <button type="button" class="tm-icon-btn" data-tm-theme-toggle aria-label="Toggle theme" title="Toggle theme">
          ${icon('sun', 16, 'ico')}
        </button>

        <!-- Language toggle -->
        <div class="tm-lang-wrapper" data-open="false">
          <button type="button" class="tm-lang-trigger" data-tm-lang-btn aria-expanded="false" aria-haspopup="listbox" aria-label="${ui.common.language}">
            <span class="w-5 h-5">${icon('globe', 16, 'ico')}</span>
            <span class="font-medium text-sm">${currentCode}</span>
            <svg class="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </button>
          <div class="tm-lang-menu">
            ${langs}
          </div>
        </div>
      </div>
    </div>
  </header>`;
}
