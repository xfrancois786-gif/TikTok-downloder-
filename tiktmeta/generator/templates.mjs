// TiktMeta HTML templates (content-driven, per-locale with English fallback).
import { TOOL_CATEGORIES, CATEGORIES, CORE_TOOLS, RELATED_GUIDES, BLOG_TO_TOOL_MAP, RELATED_SIBLINGS, ROOT_LEVEL_BLOG_SLUGS, SHORT_SLUGS, SHORT_BLOG_SLUGS, SHORT_PAGE_SLUGS } from './data.mjs';
import { LOCALES, DEFAULT_LOCALE, lp, RTL, hreflangTag } from './i18n.mjs';
import { getContent, localizedTools, localizedBlog, localizedPages, fill } from './content.mjs';
import { MIN_CSS } from './assets.mjs';
import { headerJS, renderHeader } from './header.mjs';
import { icon, CATEGORY_ICON } from './icons.mjs';
import { buildToolJsonLd } from './lib/schema/toolSchema.mjs';

const SITE = 'TikNoWatermark.app';
const DOMAIN = (process.env.SITE_DOMAIN || 'https://tiktmeta.xfrancois786.workers.dev').replace(/\/$/, '');
const ASSET_V = process.env.ASSET_V || 'v1';
const GA_ID = process.env.GA_MEASUREMENT_ID || 'G-KPJHHSDQDE';

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SITE_LANGUAGES = ['English', 'Spanish', 'French', 'Portuguese', 'German', 'Arabic', 'Hindi', 'Chinese', 'Japanese', 'Russian'];
function orgLd(locale) {
  const ui = getContent(locale).ui;
  return {
    '@context': 'https://schema.org',
    '@id': DOMAIN + '/#organization',
    '@type': ['Organization', 'LocalBusiness'],
    name: SITE,
    url: DOMAIN + '/',
    logo: { '@type': 'ImageObject', url: DOMAIN + '/assets/img/logo.webp', width: 1024, height: 1024 },
    description: ui.footer?.tagline || '',
    knowsAbout: ui.orgKnowsAbout || ['TikTok', 'Video downloading', 'Video and audio formats', 'Copyright for creators'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'Customer Support', availableLanguage: SITE_LANGUAGES },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Santo Domingo',
      addressCountry: 'DO',
    },
    priceRange: '$0',
  };
}
const firstSentence = (s) => { const p = String(s || '').split(/\.\s+/)[0]; return p && !p.endsWith('.') ? p + '.' : p; };

// Social profiles shown on the right side of the footer, under the
// "Made with ❤️ in ..." line. Owner requested placeholders now and will
// paste real URLs later: fill `url` with TiktMeta's REAL profile URLs
// (https://...) and placeholder mode switches off automatically once at
// least 5 real URLs are configured (unfilled entries then stop rendering).
// Brand paths: Simple Icons (CC0) fill set; Instagram uses the
// Lucide/Feather stroke glyph to match the site icons.
const SOCIALS = [
  { name: 'TikTok', url: 'https://www.tiktok.com/@tiknowatermark.app', path: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z' },
  { name: 'X', url: 'https://x.com/TikNoWatermark', path: 'M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z' },
  { name: 'Instagram', url: 'https://www.instagram.com/tiknowatermark/', stroke: '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>' },
  { name: 'Facebook', url: 'https://web.facebook.com/tiknowatermark', path: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z' },
  { name: 'YouTube', url: 'https://www.youtube.com/@Tiknowatermark', path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
];
const socialIconSvg = (s) => s.stroke
  ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s.stroke}</svg>`
  : `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${s.path}"/></svg>`;
const WEBSITE_LD = {
  '@context': 'https://schema.org',
  '@id': DOMAIN + '/#website',
  '@type': 'WebSite',
  name: SITE,
  url: DOMAIN + '/',
  potentialAction: { '@type': 'SearchAction', target: { '@type': 'EntryPoint', urlTemplate: DOMAIN + '/tools?q={search_term_string}' }, 'query-input': 'required name=search_term_string' },
};

function crumbLd(locale, trail) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: DOMAIN + lp(locale, it.route) })),
  };
}

function head({ title, description, locale, makeUrl, jsonLd, noindex, hreflangLocales }) {
  const canonical = DOMAIN + makeUrl(locale);
  // Short meta description for HTML tags (Google truncates at ~155-160 chars)
  const metaDesc = description.length > 155 ? description.slice(0, 152) + '...' : description;
  let hreflangs = '';
  let xDefault = '';
  if (!noindex) {
    // Cluster: all locales by default; a restricted page may pass
    // hreflangLocales so we never point hreflang at noindexed URLs.
    const codes = hreflangLocales || LOCALES.map((l) => l.code);
    hreflangs = codes.map(
      (code) => `<link rel="alternate" hreflang="${hreflangTag(code)}" href="${DOMAIN + makeUrl(code)}" />`
    ).join('\n    ');
    xDefault = `<link rel="alternate" hreflang="x-default" href="${DOMAIN + makeUrl(DEFAULT_LOCALE)}" />`;
  }
  const robots = noindex
    ? '<meta name="robots" content="noindex, follow" />'
    : '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />';
  const graph = [orgLd(locale), WEBSITE_LD, { '@context': 'https://schema.org', '@type': 'WebPage', '@id': canonical + '#webpage', url: canonical, name: title, description: metaDesc, inLanguage: hreflangTag(locale), isPartOf: { '@id': DOMAIN + '/#website' }, datePublished: '2026-12-15', dateModified: '2026-12-15', primaryImageOfPage: { '@type': 'ImageObject', url: DOMAIN + '/assets/img/og-image.webp' } }, ...(Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [])];
  const ld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`;
  return `<!doctype html>
<html lang="${hreflangTag(locale)}" dir="${RTL.has(locale) ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://cdnjs.buymeacoffee.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://tiktmeta-api.xfrancois786.workers.dev https://www.google-analytics.com https://analytics.google.com https://*.google-analytics.com https://*.analytics.google.com https://cdnjs.buymeacoffee.com; font-src 'self' https:; base-uri 'self'; form-action 'self'; frame-src 'self' https://cdnjs.buymeacoffee.com https://www.buymeacoffee.com https://buymeacoffee.com;">
  <title>${esc(title)} — ${SITE}</title>
  <meta name="description" content="${esc(metaDesc)}" />
  ${robots}
  <meta name="author" content="${SITE}" />
  <link rel="canonical" href="${canonical}" />
  ${hreflangs}
  ${xDefault}
  <meta property="og:site_name" content="${SITE}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(metaDesc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${DOMAIN}/assets/img/og-image.webp" />
  <meta property="og:image:width" content="1024" />
  <meta property="og:image:height" content="1024" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(metaDesc)}" />
  <meta name="twitter:image" content="${DOMAIN}/assets/img/og-image.webp" />
  <link rel="icon" type="image/png" href="/favicon.png" sizes="any" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/manifest.json" />
  <link rel="sitemap" type="application/xml" href="${DOMAIN}/sitemap.xml" />
  <link rel="llms" href="${DOMAIN}/llms.txt" />
  <link rel="alternate" type="application/rss+xml" title="${SITE} Blog" href="${DOMAIN}/feed.xml" />
  <link rel="preload" as="image" href="/assets/img/logo-sm.webp" fetchpriority="high" />
  <style>${MIN_CSS}</style>
  <style>
    .comparison-table{width:100%;border-collapse:collapse;margin:1rem 0;font-size:0.95rem}
    .comparison-table th,.comparison-table td{border:1px solid #333;padding:0.75rem;text-align:left}
    .comparison-table th{background:#1a1a1a;color:#fff}
    .comparison-table tr:nth-child(even){background:#141414}
    .comparison-table td:first-child{font-weight:600}
  </style>
  ${ld}
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');</script>
  <script>
    function loadGTM(){
      if(window.__gtmLoaded)return;
      window.__gtmLoaded=true;
      const s=document.createElement('script');
      s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
      s.async=true;
      document.head.appendChild(s);
    }
    ['click','scroll','keydown','touchstart'].forEach((e)=>window.addEventListener(e,loadGTM,{once:true,passive:true}));
    setTimeout(loadGTM,5000);
  </script>
</head>`;
}

function footer(locale) {
  const c = getContent(locale);
  const ui = c.ui;
  const tools = localizedTools(locale);
  const pages = localizedPages(locale);
  const pageUrl = (key) => {
    const p = pages.find((pg) => pg.key === key);
    return lp(locale, '/' + (p ? p.urlSlug : key));
  };
  const toolsCol = (cat) =>
    `<div class="footer-col"><p class="footer-label">${icon(CATEGORY_ICON[cat], 16, 'ico')} ${c.categoryLabels[cat]}</p>${tools.filter((t) => t.category === cat).map((t) => `<a href="${lp(locale, '/tools/' + t.urlSlug)}">${esc(t.title)}</a>`).join('')}</div>`;
  const cols = TOOL_CATEGORIES.map(toolsCol).join('\n        ');
  // Fill real URLs into SOCIALS above; entries without an https URL render as
  // placeholders (href=#) so no dead links ship. Each entry is independent.
  const socialHtml = `<nav class="social-links" aria-label="${SITE}">${SOCIALS.map((s) => {
    const isReal = /^https:\/\//.test(s.url);
    if (isReal) {
      const href = esc(s.url);
      return `<a class="social-link" href="${href}" target="_blank" rel="noopener" aria-label="${SITE} ${esc(s.name)}">${socialIconSvg(s)}<span class="visually-hidden">${esc(s.name)}</span></a>`;
    }
    return `<span class="social-link social-link-disabled" data-social-placeholder="true" aria-disabled="true" aria-label="${SITE} ${esc(s.name)}">${socialIconSvg(s)}<span class="visually-hidden">${esc(s.name)}</span></span>`;
  }).join('')}</nav>`;
  return `<footer class="site-footer"><div class="wrap footer-grid">
        <div class="footer-col footer-about">
          <div class="brand"><img class="brand-mark" src="/assets/img/logo-sm.webp" alt="${SITE} logo" width="28" height="28" srcset="/assets/img/logo-sm.webp 1x, /assets/img/logo-sm.webp 2x" /></div>
          <p class="muted">${ui.footer.tagline}</p>
          <div class="badges"><span class="badge">${icon('shield', 14, 'ico')}${ui.common.safePrivate}</span><span class="badge">${icon('user-check', 14, 'ico')}${ui.common.noReg}</span></div>
          <p class="fineprint">© 2026 ${SITE}. ${esc(ui.common.rights)}</p>
          <p class="fineprint">${esc(ui.common.freeForever)}</p>
          <p class="fineprint">${esc(ui.common.independent.trim().startsWith(SITE) ? ui.common.independent : `${SITE} ${ui.common.independent}`)}</p>
        </div>
        <div class="footer-col"><p class="footer-label">${ui.common.quickLinks}</p>
          <a href="${pageUrl('about')}">${ui.nav.about}</a>
          <a href="${pageUrl('contact')}">${ui.nav.contact}</a>
          <a href="${pageUrl('faq')}">${ui.nav.faq}</a>
        </div>
        <div class="footer-col"><p class="footer-label">${ui.common.legal}</p>
          <a href="${pageUrl('terms')}">${esc(ui.common.terms || 'Terms of Service')}</a>
          <a href="${pageUrl('privacy')}">${esc(ui.common.privacy || 'Privacy Policy')}</a>
          <a href="${pageUrl('dmca')}">DMCA</a>
          <a href="${pageUrl('cookies')}">${esc(ui.common.cookies || 'Cookie Policy')}</a>
        </div>
        <div class="footer-col"><p class="footer-label">${ui.common.alternatives || 'Alternatives'}</p>${localizedBlog(locale).filter((b) => ROOT_LEVEL_BLOG_SLUGS.includes(b.slug)).map((b) => `<a href="${lp(locale, '/' + b.urlSlug)}">${esc(b.title)}</a>`).join('')}</div>
        ${cols}
      </div>
      <div class="wrap footer-bottom">
        <div class="footer-bottom-right">
          <p class="fineprint">${ui.common.madeWith} ❤️ ${esc(ui.common.madeIn || 'in the Dominican Republic')}</p>
          ${socialHtml}
        </div>
      </div>
    </footer>`;
}

function form(locale, kind = 'video') {
  const ui = getContent(locale).ui;
  return `<form id="dl" class="dl-form" data-locale="${locale}" data-kind="${kind}">
    <input type="text" id="url" name="url" aria-label="${esc(ui.common.paste || 'Paste TikTok URL')}" placeholder="${esc(ui.common.paste)}" autocomplete="off" inputmode="url" required />
    <button type="button" class="dl-paste-btn" aria-label="${esc(ui.common.pasteBtn || 'Paste')}">${icon('clipboard-paste', 20, 'ico')}</button>
  </form>
  <div id="result" class="dl-result" hidden></div>`;
}

// Map each tool slug to the kind of real data it should fetch/show.
const TOOL_KIND = {
  'tiktok-to-mp3': 'audio', 'tiktok-sound-downloader': 'audio', 'tiktok-music-downloader': 'audio',
  'tiktok-audio-extractor': 'audio', 'tiktok-sound-as-ringtone': 'audio', 'tiktok-voice-downloader': 'audio',
  'tiktok-original-sound-downloader': 'audio', 'tiktok-trending-sound-finder': 'audio', 'tiktok-podcast-downloader': 'audio',
  'tiktok-photo-downloader': 'photo', 'tiktok-slideshow-downloader': 'photo', 'tiktok-carousel-downloader': 'photo',
  'tiktok-live-photo-downloader': 'photo', 'tiktok-to-jpg': 'photo', 'tiktok-to-png': 'photo',
  'tiktok-wallpaper-downloader': 'photo',
  'tiktok-thumbnail-downloader': 'cover',
  'tiktok-profile-picture-downloader': 'user',
  'tiktok-caption-downloader': 'caption', 'tiktok-transcript-generator': 'caption', 'tiktok-video-to-text': 'caption',
  'tiktok-subtitle-downloader': 'caption', 'tiktok-auto-caption-generator': 'caption',
  'tiktok-profile-downloader': 'user', 'tiktok-analytics-checker': 'user', 'tiktok-follower-counter': 'user',
  'tiktok-money-calculator': 'user',
};
function toolKind(slug) { return TOOL_KIND[slug] || 'video'; }

// Given a route in the default (English) locale, return the equivalent route
// for the target locale (e.g. /tools/tiktok-downloader → /es/tools/descargar-tiktok).
// Falls back to the locale root when no equivalent exists.
function localeRouteFor(targetLocale, englishRoute) {
  if (englishRoute === '/') return lp(targetLocale, '/');
  if (englishRoute === '/tools') return lp(targetLocale, '/tools');
  if (englishRoute === '/blog') return lp(targetLocale, '/blog');

  const toolMatch = englishRoute.match(/^\/tools\/([^/]+)$/);
  if (toolMatch) {
    const enTool = localizedTools(DEFAULT_LOCALE).find((t) => t.urlSlug === toolMatch[1]);
    if (enTool) {
      const targetTool = localizedTools(targetLocale).find((t) => t.slug === enTool.slug);
      if (targetTool) return lp(targetLocale, '/tools/' + targetTool.urlSlug);
    }
  }

  const blogMatch = englishRoute.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    const enPost = localizedBlog(DEFAULT_LOCALE).find((p) => p.urlSlug === blogMatch[1]);
    if (enPost) {
      const targetPost = localizedBlog(targetLocale).find((p) => p.slug === enPost.slug);
      if (targetPost) return lp(targetLocale, '/blog/' + targetPost.urlSlug);
    }
  }

  const pageMatch = englishRoute.match(/^\/([^/]+)$/);
  if (pageMatch) {
    const enPage = localizedPages(DEFAULT_LOCALE).find((pg) => pg.urlSlug === pageMatch[1]);
    if (enPage) {
      const targetPage = localizedPages(targetLocale).find((pg) => pg.slug === enPage.slug);
      if (targetPage) return lp(targetLocale, '/' + targetPage.urlSlug);
    }
  }

  return lp(targetLocale, '/');
}

// Render explicit sibling cross-links from RELATED_SIBLINGS for a given page.
function relatedPagesHtml(slug, kind, locale, ui) {
  const siblings = kind === 'tool' ? RELATED_SIBLINGS[slug] : RELATED_SIBLINGS[slug];
  if (!siblings || !siblings.length) return '';
  const title = kind === 'tool' ? (ui.common.relatedPages || 'Related pages') : (ui.common.relatedPages || 'Related pages');
  const items = siblings.map((s) => {
    if (kind === 'tool') {
      const t = localizedTools(locale).find((x) => x.slug === s);
      if (!t) return '';
      return `<a class="card tool-card" href="${lp(locale, '/tools/' + t.urlSlug)}"><h3>${esc(t.title)}</h3><span class="go">${ui.common.open} ${icon('arrow-right', 16, 'ico')}</span></a>`;
    }
    const p = localizedBlog(locale).find((x) => x.slug === s);
    if (!p) return '';
    const pLink = ROOT_LEVEL_BLOG_SLUGS.includes(p.slug) ? lp(locale, '/' + p.urlSlug) : lp(locale, '/blog/' + p.urlSlug);
    return `<a class="card post-card" href="${pLink}"><h3>${esc(p.title)}</h3></a>`;
  }).join('');
  return `<section class="section"><h2>${esc(title)}</h2><p class="lead">${ui.common.relatedPagesLead || 'Pages that answer the same question'}</p><div class="grid ${kind === 'tool' ? 'tool-grid' : 'post-grid'}">${items}</div></section>`;
}

function shell({ title, description, locale, makeUrl, jsonLd, body, script = true, noindex = false, hreflangLocales }) {
  return `${head({ title, description, locale, makeUrl, jsonLd, noindex, hreflangLocales })}
<body>
  ${renderHeader(locale, makeUrl)}
  <main id="main-content" class="wrap main">
    ${body}
  </main>
  ${footer(locale)}
  <script>${headerJS}</script>
  <script>window.TIKTMETA_API="https://tiktmeta-api.xfrancois786.workers.dev";window.TIKTMETA_DL_STRINGS=${JSON.stringify(getContent(locale).ui.dl || {}).replace(/</g, '\\u003c')};</script>
  <script src="/assets/js/main.js?v=${ASSET_V}" defer></script>
  ${script ? '<script src="/assets/js/downloader.js?v=' + ASSET_V + '" defer></script>' : ''}
  <script>
    (function(){try{var t=localStorage.getItem('theme');if(!t)t=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';if(t==='dark')document.documentElement.classList.add('dark');else document.documentElement.classList.remove('dark');document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.classList.add('dark');document.documentElement.setAttribute('data-theme','dark');}})();
  </script>
  <script data-name="BMC-Widget" data-cfasync="false" src="https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js" data-id="kailjezeb" data-description="Support me on Buy me a coffee!" data-message="Help keep this tool free & ad-free — buy me a coffee! Thanks so much! ❤️" data-color="#FF5F5F" data-position="Right" data-x_margin="18" data-y_margin="18"></script>
</body>
</html>`;
}

// ---- pages ----
export function home(locale) {
  const c = getContent(locale);
  const ui = c.ui;
  const tools = localizedTools(locale);
  const home = c.home || {};
  // SoftwareApplication: only fields backed by visible page content.
  // No aggregateRating — there is no real user-rating system, and Google
  // treats fabricated ratings as structured-data spam (field is optional).
  const metaDescription = ui.metaDescription || ui.hero.subtitle;
  const ld = { '@context': 'https://schema.org', '@id': DOMAIN + lp(locale, '/') + '#webapp', '@type': ['SoftwareApplication', 'WebApplication'], name: SITE, url: DOMAIN + lp(locale, '/'), inLanguage: hreflangTag(locale), applicationCategory: 'MultimediaApplication', operatingSystem: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'], browserRequirements: 'Requires JavaScript. Requires HTML5.', isAccessibleForFree: true, screenshot: DOMAIN + '/assets/img/og-image.webp', softwareHelp: { '@type': 'CreativeWork', url: DOMAIN + lp(locale, '/') }, publisher: { '@id': DOMAIN + '/#organization' }, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, description: metaDescription, featureList: (home.features || []).map((f) => `${f.title}: ${firstSentence(f.text)}`).filter((s) => s.length > 3) };
  const steps = c.catCopy.video.steps;
  const features = (home.features || [])
    .map((f) => `<div class="card feature-card"><span class="feature-ico ico-wrap">${icon(f.icon, 22, 'ico')}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`)
    .join('\n      ');
  const guide = home.guide || { sections: [] };
  const faq = home.faq || { items: [] };
  const faqLd = faq.items.length
    ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.items.map((f) => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) }
    : null;
  const body = `
  <section class="hero">
    <h1>${esc(ui.hero.title)}</h1>
    <p>${esc(ui.hero.subtitle)}</p>
    ${form(locale)}
  </section>
  <section class="section"><p class="lead">${esc(ui.common.aboutLead || `${SITE} is an independent, browser-based TikTok downloader. It fetches the clean, watermark-free version of any public TikTok video directly from TikTok's servers and delivers it to your device — no account, no app, no installation required.`)}</p></section>
  <section class="section"><h2>${ui.steps.title}</h2><p class="lead">${ui.steps.lead}</p>
    <div class="grid grid-3">${steps.map((s, i) => `<div class="card"><span class="step-num">${i + 1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>
  </section>
  <section class="section"><h2>${esc(home.featuresTitle || ui.common.whyChoose || 'Why choose ' + SITE)}</h2>
    <div class="grid grid-3">${features}</div>
  </section>
  <section class="section"><h2>${ui.common.quickLinks}</h2><p class="lead">${ui.common.otherToolsLead}</p>
    <div class="grid tool-grid">
      ${CORE_TOOLS.map((canonical) => {
        const t = tools.find((x) => x.slug === canonical);
        if (!t) return '';
        return `<a class="card tool-card" href="${lp(locale, '/tools/' + t.urlSlug)}"><h3>${esc(t.title)}</h3><span class="go">${ui.common.open} ${icon('arrow-right', 16, 'ico')}</span></a>`;
      }).join('')}
      <a class="card tool-card" href="${lp(locale, '/tools')}">
        <h3>${ui.nav.tools}</h3>
        <span class="go">${ui.common.open} ${icon('arrow-right', 16, 'ico')}</span>
      </a>
      <a class="card tool-card" href="${lp(locale, '/blog')}">
        <h3>${ui.nav.blog}</h3>
        <span class="go">${ui.common.open} ${icon('arrow-right', 16, 'ico')}</span>
      </a>
    </div>
  </section>
  ${guide.sections.length ? `<article class="post-body section"><h2>${esc(guide.title)}</h2>${guide.lead ? `<p class="lead">${esc(guide.lead)}</p>` : ''}${guide.sections.map((s) => `<h3>${esc(s.h)}</h3><p>${esc(s.p)}</p>`).join('\n    ')}</article>` : ''}
  ${home.responsible ? `<section class="section"><div class="card"><p class="muted">${esc(home.responsible)}</p></div></section>` : ''}
  ${faq.items.length ? `<section class="section"><h2>${esc(faq.title)}</h2>${faq.lead ? `<p class="lead">${esc(faq.lead)}</p>` : ''}${faq.items.map((f) => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</section>` : ''}
  ${locale === 'en' ? `<section class="section"><h2>How ${SITE} Works</h2><p class="lead">TikNoWatermark.app is a free, independent web tool that resolves the public media URLs TikTok serves for a given post and hands them to your browser for download. It does not host, store, or re-encode media on its own servers, and it only works with content that is already publicly available on TikTok. Source: TikTok's public web endpoints and the standard HTTP media delivery used by tiktok.com.</p></section>
  <section class="section"><div class="card"><h3>Trust &amp; Transparency</h3><p>${SITE} is an independent service operated from Santo Domingo, Dominican Republic. It is not affiliated with, sponsored by, or endorsed by TikTok or ByteDance Ltd. The service is free, requires no account, and collects no personal data beyond standard, anonymized analytics (page views and load times only — no personal data, no cookies, no user tracking). For questions, corrections, or takedown requests, use the <a href="${lp(locale, '/contact')}">contact page</a>, or review our <a href="${lp(locale, '/privacy-policy')}">privacy policy</a> and <a href="${lp(locale, '/terms-of-service')}">terms of service</a>. Methodology and source details are documented on the <a href="${lp(locale, '/about')}">about page</a>.</p><p class="fineprint">Authored and maintained by the TikNoWatermark.app editorial team. Operator: independent developer, Santo Domingo, Dominican Republic. Sources and references: <a href="https://www.tiktok.com/legal/page/global/terms-of-service/en" rel="noopener" target="_blank">TikTok Terms of Service</a>, <a href="https://developers.tiktok.com/doc/display-api-overview" rel="noopener" target="_blank">TikTok for Developers</a>, <a href="https://web.dev/articles/image-formats" rel="noopener" target="_blank">web.dev — modern image formats</a>, and <a href="https://schema.org/SoftwareApplication" rel="noopener" target="_blank">schema.org SoftwareApplication</a>.</p><p class="fineprint">Last updated: December 15, 2026.</p></div></section>` : ''}
  ${locale === 'en' ? `<section class="section"><h2>Why It Works</h2><div class="grid grid-3"><div class="card"><span class="ico-wrap">${icon('zap', 24, 'ico')}</span><h3>Original Quality</h3><p>No re-encoding — the file TikTok streams is the file you download.</p></div><div class="card"><span class="ico-wrap">${icon('shield', 24, 'ico')}</span><h3>Safe &amp; Private</h3><p>No personal tracking — we don't track you or your downloads. We only use anonymized, aggregated analytics (page views, load times) to keep the service running, with no personal data and no cookies.</p></div><div class="card"><span class="ico-wrap">${icon('music', 24, 'ico')}</span><h3>MP3 &amp; Images Too</h3><p>Extract audio, download slideshow photos, get transcripts — all free.</p></div></div></section>` : ''}
  <section class="section"><div class="card cta"><h2 class="mt0">${ui.cta.title}</h2><p class="muted">${ui.cta.text}</p><p><a class="dl-btn" href="#dl">${ui.common.getStarted}</a></p></div></section>`;
  return shell({ title: ui.hero.title, description: metaDescription, locale, makeUrl: (lc) => lp(lc, '/'), jsonLd: faqLd ? [ld, faqLd] : ld, body });
}

export function toolsIndex(locale) {
  const c = getContent(locale);
  const ui = c.ui;
  const tools = localizedTools(locale);
  const ld = [
    crumbLd(locale, [{ name: ui.nav.home, route: '/' }, { name: ui.nav.tools, route: '/tools' }]),
    { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: tools.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: t.title, url: DOMAIN + lp(locale, `/tools/${t.urlSlug}`) })) },
  ];
  const body = `
  <section class="section"><h1>${ui.nav.tools}</h1><p class="lead">${ui.common.otherToolsLead}</p></section>
  ${TOOL_CATEGORIES.map((cat) => {
    const catTools = tools.filter((t) => t.category === cat);
    return `<section class="section" id="${cat}"><h2>${icon(CATEGORY_ICON[cat], 22, 'ico')} ${c.categoryLabels[cat]}</h2>
    <div class="grid tool-grid">${catTools.map((t) => {
      const item = (c.tools && c.tools[t.slug]) || null;
      const desc = item?.intro || fill(c.catCopy[cat]?.intro || '', { t: t.title });
      return `<a class="card tool-card" href="${lp(locale, '/tools/' + t.urlSlug)}"><h3>${esc(t.title)}</h3><p class="tool-desc">${esc(desc)}</p><span class="go">${ui.common.open} ${icon('arrow-right', 16, 'ico')}</span></a>`;
    }).join('')}</div></section>`;
  }).join('\n  ')}`;
  return shell({ title: ui.nav.tools, description: ui.common.otherToolsLead, locale, makeUrl: (lc) => lp(lc, '/tools'), jsonLd: ld, body, script: false });
}

export function toolPage(locale, tool) {
  const c = getContent(locale);
  const ui = c.ui;
  const copy = c.catCopy[tool.category];
  const item = (c.tools && c.tools[tool.slug]) || null;
  const h1 = item?.h1 || tool.h1;
  const intro = item?.intro || fill(copy.intro, { t: tool.title });
  const steps = item?.steps || copy.steps;
  const faqs = item?.faqs || c.toolFaq.map((f) => [fill(f[0], { t: tool.title }), f[1]]);
  const sections = item?.sections || [];

  // Locale-aware canonical URL for this tool page (used by SoftwareApplication + breadcrumbs).
  const canonicalUrl = DOMAIN + lp(locale, '/tools/' + tool.urlSlug);

  // Locale-aware breadcrumb URLs.
  const breadcrumbs = [
    { name: ui.nav.home, url: DOMAIN + lp(locale, '/') },
    { name: ui.nav.tools, url: DOMAIN + lp(locale, '/tools') },
    { name: h1, url: canonicalUrl },
  ];

  // Map visible on-page FAQs to { question, answer } for JSON-LD visible parity.
  const faqItems = faqs.map((f) => ({ question: f[0], answer: f[1] }));

  // Build SoftwareApplication + BreadcrumbList + FAQPage (if visible) JSON-LD via reusable builder.
  const toolJsonLd = buildToolJsonLd({
    locale,
    origin: DOMAIN,
    tool: { name: h1, description: intro, canonicalUrl },
    breadcrumbs,
    faqs: faqItems,
    features: ((c.toolPage || {}).features || []).map((f) => `${f.label}: ${firstSentence(f.text)}`).filter((s) => s.length > 3),
  });

  // Optional HowTo schema for device tools (kept separate from the core three schemas).
  const howToLd = tool.category === 'device'
    ? [{
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: tool.title,
        step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s[0], text: s[1] })),
      }]
    : [];

  const ld = [...toolJsonLd, ...howToLd];
  const tp = c.toolPage || {};
  const featStrip = (tp.features || [])
    .map((f) => `<div class="mini-feat"><span class="ico-wrap">${icon(f.icon, 18, 'ico')}</span><span><strong>${esc(f.label)}</strong><small>${esc(f.text)}</small></span></div>`)
    .join('');
  const compat = tp.compat
    ? `<section class="section"><h2>${esc(tp.compat.title)}</h2>${tp.compat.lead ? `<p class="lead">${esc(tp.compat.lead)}</p>` : ''}<div class="compat-grid">${(tp.compat.items || []).map((it) => `<div class="compat-item"><strong>${esc(it[0])}</strong><span>${esc(it[1])}</span></div>`).join('')}</div></section>`
    : '';
  const responsible = tp.responsible
    ? `<section class="section"><div class="card"><h3 class="mt0">${esc(ui.common.responsibleUse || 'Responsible Use')}</h3><p class="muted">${esc(tp.responsible)}</p></div></section>`
    : '';
  const body = `
  <div class="crumbs"><a href="${lp(locale, '/')}">${ui.nav.home}</a> / <a href="${lp(locale, '/tools')}">${ui.nav.tools}</a> / ${esc(tool.title)}</div>
  <section class="hero tool-hero">
    <h1>${esc(h1)}</h1>
    <p>${esc(intro)}</p>
    ${form(locale, toolKind(tool.slug))}
    ${featStrip ? `<div class="feature-strip">${featStrip}</div>` : ''}
  </section>
  <section class="section"><h2>${ui.steps.title}</h2><div class="grid grid-3">
    ${steps.map((s, i) => `<div class="card"><span class="step-num">${i + 1}</span><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}
  </div></section>
  ${sections.length ? `<article class="post-body section">${sections.map((s) => `<h2>${esc(s.h)}</h2><p>${esc(s.p)}</p>`).join('\n    ')}</article>` : ''}
  ${compat}
  ${responsible}
  <section class="section"><h2>${ui.nav.faq}</h2>${faqs.map((f) => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</section>
  <section class="section"><h2>${ui.common.relatedTools || 'Related Tools'}</h2><p class="lead">${ui.common.relatedToolsLead || 'More tools like this one'}</p>
    <div class="grid tool-grid">${localizedTools(locale).filter((t) => t.category === tool.category && t.slug !== tool.slug).slice(0, 6).map((t) => `<a class="card tool-card" href="${lp(locale, '/tools/' + t.urlSlug)}"><h3>${esc(t.title)}</h3><span class="go">${ui.common.open} ${icon('arrow-right', 16, 'ico')}</span></a>`).join('')}</div>
  </section>
  <section class="section"><h2>${ui.common.relatedGuides || 'Related Guides'}</h2><p class="lead">${ui.common.relatedGuidesLead || 'Learn more'}</p>
    <div class="grid post-grid">${(RELATED_GUIDES[tool.category] || []).slice(0, 2).map((blogSlug) => {
      const post = localizedBlog(locale).find((p) => p.urlSlug === blogSlug);
      if (!post) return '';
      const postLink = ROOT_LEVEL_BLOG_SLUGS.includes(post.slug) ? lp(locale, '/' + post.urlSlug) : lp(locale, '/blog/' + post.urlSlug);
      return `<a class="card post-card" href="${postLink}"><h3>${esc(post.title)}</h3></a>`;
    }).join('')}</div>
  </section>
  ${relatedPagesHtml(tool.slug, 'tool', locale, ui)}
  <section class="section"><div class="card cta"><h2 class="mt0">${esc(ui.cta.title)}</h2><p class="muted">${esc(ui.cta.text)}</p><p><a class="dl-btn" href="#dl">${esc(ui.common.getStarted)}</a></p></div></section>`;
  return shell({ title: tool.title, description: intro, locale, makeUrl: (lc) => { const c = getContent(lc); const s = (c.toolSlugs || {})[tool.slug] || SHORT_SLUGS[tool.slug] || tool.slug; return lp(lc, '/tools/' + s); }, jsonLd: ld, body });
}

// ---- alternative pages (root-level, standalone pages like SSSTik's competitor alternatives) ----
export function alternativePage(locale, alt) {
  const c = getContent(locale);
  const ui = c.ui;
  const item = (c.blog && c.blog[alt.slug]) || null;
  const h1 = item?.h1 || alt.title;
  const intro = item?.intro || '';
  const sections = item?.sections || [];
  const faqs = item?.faqs || [];
  const canonicalUrl = DOMAIN + lp(locale, '/' + alt.urlSlug);

  const breadcrumbs = [
    { name: ui.nav.home, url: DOMAIN + lp(locale, '/') },
    { name: h1, url: canonicalUrl },
  ];

  const faqItems = faqs.map((f) => ({ question: f[0], answer: f[1] }));

  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebPage', name: h1, description: intro, url: canonicalUrl },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: breadcrumbs.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })) },
    ...(faqItems.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqItems.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })) }] : []),
  ];

  const body = `
  <div class="crumbs"><a href="${lp(locale, '/')}">${ui.nav.home}</a> / ${esc(h1)}</div>
  <section class="hero tool-hero">
    <h1>${esc(h1)}</h1>
    <p>${esc(intro)}</p>
    ${form(locale, 'video')}
  </section>
  ${sections.map((s) => {
    const tableHtml = s.table
      ? `<table class="comparison-table"><thead><tr>${s.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
      : `<p>${esc(s.p)}</p>`;
    return `<h2>${esc(s.h)}</h2>${tableHtml}`;
  }).join('\n    ')}
  ${faqs.length ? `<section class="section"><h2>${ui.nav.faq}</h2>${faqs.map((f) => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</section>` : ''}
  <section class="section"><h2>${ui.common.relatedTools || 'Related Tools'}</h2><p class="lead">${ui.common.otherToolsLead || 'Everything you can save from TikTok'}</p>
    <div class="grid tool-grid">${localizedTools(locale).slice(0, 8).map((t) => `<a class="card tool-card" href="${lp(locale, '/tools/' + t.urlSlug)}"><h3>${esc(t.title)}</h3><span class="go">${ui.common.open} ${icon('arrow-right', 16, 'ico')}</span></a>`).join('')}</div>
  </section>
  <section class="section"><div class="card cta"><h2 class="mt0">${esc(ui.cta.title)}</h2><p class="muted">${esc(ui.cta.text)}</p><p><a class="dl-btn" href="#dl">${esc(ui.common.getStarted)}</a></p></div></section>`;
  return shell({ title: h1, description: intro, locale, makeUrl: (lc) => { const c = getContent(lc); const s = (c.blogSlugs || {})[alt.slug] || SHORT_BLOG_SLUGS[alt.slug] || alt.slug; return lp(lc, '/' + s); }, jsonLd: ld, body, noindex: alt.noindex });
}

export function blogIndex(locale) {
  const c = getContent(locale);
  const ui = c.ui;
  const blog = localizedBlog(locale);
  const postUrl = (p) => ROOT_LEVEL_BLOG_SLUGS.includes(p.slug) ? lp(locale, '/' + p.urlSlug) : lp(locale, '/blog/' + p.urlSlug);
  const ld = [
    crumbLd(locale, [{ name: ui.nav.home, route: '/' }, { name: ui.nav.blog, route: '/blog' }]),
    { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: blog.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.title, url: DOMAIN + postUrl(p) })) },
  ];
  const body = `
  <section class="section"><h1>${ui.nav.blog}</h1><p class="lead">${ui.common.otherToolsLead}</p></section>
  ${[...new Set(blog.map((p) => p.category))].map((cat) => `<section class="section"><h2>${cat.replace(/-/g, ' ').replace(/\b\w/g, (m) => m.toUpperCase())}</h2>
    <div class="grid post-grid">${blog.filter((p) => p.category === cat).map((p) => `<a class="card post-card" href="${postUrl(p)}"><h3>${esc(p.title)}</h3></a>`).join('')}</div></section>`).join('\n  ')}`;
  return shell({ title: ui.nav.blog, description: ui.common.otherToolsLead, locale, makeUrl: (lc) => lp(lc, '/blog'), jsonLd: ld, body, script: false });
}

export function blogPost(locale, post) {
  const c = getContent(locale);
  const ui = c.ui;
  const bb = c.blogBody;
  const item = (c.blog && c.blog[post.slug]) || null;
  const h1 = item?.h1 || post.h1;
  const intro = item?.intro || fill(bb.intro, { t: post.title });
  const sections = item?.sections || bb.sections.map((s) => ({ h: fill(s[0], { t: post.title }), p: fill(s[1], { t: post.title }) }));
  const faqs = item?.faqs || [];
  const primaryToolSlug = BLOG_TO_TOOL_MAP[post.slug];
  const primaryTool = primaryToolSlug ? localizedTools(locale).find((t) => t.slug === primaryToolSlug) : null;
  const primaryToolUrl = primaryTool ? lp(locale, '/tools/' + primaryTool.urlSlug) : null;
  const primaryToolHtml = primaryTool
    ? `<p class="contextual-link"><strong>${ui.common.tryTool || 'Try it:'}</strong> <a href="${primaryToolUrl}">${esc(primaryTool.title)}</a> — ${ui.common.downloadTiktok || 'download TikTok videos without watermark'}.</p>`
    : '';
  const ctaBox = primaryTool
    ? `<section class="section"><div class="card cta-callout"><h2>${ui.common.relatedTool || 'Related Tool'}</h2><p>${esc(fill(ui.common.useTool || 'Use {t} for {p}.', { t: primaryTool.title, p: post.title }))}</p><p><a class="dl-btn" href="${primaryToolUrl}">${ui.common.openTool || 'Open ' + primaryTool.title}</a></p></div></section>`
    : '';
  const ld = [
    crumbLd(locale, [{ name: ui.nav.home, route: '/' }, { name: ui.nav.blog, route: '/blog' }, { name: post.title, route: `/blog/${post.urlSlug}` }]),
    { '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: intro, author: { '@type': 'Organization', name: SITE } },
  ];
  const body = `
  <div class="crumbs"><a href="${lp(locale, '/')}">${ui.nav.home}</a> / <a href="${lp(locale, '/blog')}">${ui.nav.blog}</a> / ${esc(post.title)}</div>
  <article class="post-body">
    <h1>${esc(h1)}</h1>
    <p class="post-meta">${bb.by} ${SITE} · ${bb.updated}</p>
    <p class="lead">${esc(intro)}</p>
    ${primaryToolHtml}
    ${sections.map((s) => {
      const tableHtml = s.table
        ? `<table class="comparison-table"><thead><tr>${s.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
        : `<p>${esc(s.p)}</p>`;
      return `<h2>${esc(s.h)}</h2>${tableHtml}`;
    }).join('\n    ')}
    ${faqs.length ? `<h2>${ui.nav.faq}</h2>${faqs.map((f) => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}` : ''}
    ${relatedPagesHtml(post.slug, 'blog', locale, ui)}
  </article>
  ${ctaBox}`;
  return shell({ title: post.title, description: intro, locale, makeUrl: (lc) => { const c = getContent(lc); const s = (c.blogSlugs || {})[post.slug] || SHORT_BLOG_SLUGS[post.slug] || post.slug; return lp(lc, '/blog/' + s); }, jsonLd: ld, body, script: false });
}

export function infoPage(locale, page) {
  const c = getContent(locale);
  const ui = c.ui;
  const navMap = { howto: ui.nav.howto, about: ui.nav.about, contact: ui.nav.contact, faq: ui.nav.faq, terms: ui.common.terms, privacy: ui.common.privacy, cookies: ui.common.cookies, dmca: 'DMCA' };
  const bodyKeyMap = { privacy: 'privacy-policy', terms: 'terms-of-service', cookies: 'cookie-policy' };
  const b = c.pageBody[bodyKeyMap[page.key] || page.key] || { intro: '', sections: [] };
  const intro = fill(b.intro, { site: SITE });
  const title = navMap[page.key] || page.title;
  const crumb = crumbLd(locale, [{ name: ui.nav.home, route: '/' }, { name: title, route: `/${page.urlSlug}` }]);
  const base = { '@context': 'https://schema.org', '@type': 'WebPage', name: title, description: intro };
  // Normalize a section (array [h, p] or object {h, p, steps, tip}) to a common shape.
  const norm = (s) => (Array.isArray(s) ? { h: s[0], p: s[1] } : { h: s.h, p: s.p, steps: s.steps, tip: s.tip });
  const sections = (b.sections || []).map(norm);
  const groups = b.groups || null;
  const pageFaqs = groups ? groups.flatMap((g) => g.items || []) : b.faqs || (page.key === 'faq' ? c.faqPage : null);
  let extra = [];
  if (page.key === 'howto') {
    extra = [{ '@context': 'https://schema.org', '@type': 'HowTo', name: title, step: sections.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.h, text: fill(s.p || '', { site: SITE }) })) }];
  }
  if (pageFaqs && pageFaqs.length) {
    extra.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: pageFaqs.map((f) => ({ '@type': 'Question', name: f[0], acceptedAnswer: { '@type': 'Answer', text: f[1] } })) });
  }
  const ld = [crumb, base, ...extra];
  const stats = (b.stats || [])
    .map((s) => `<div class="stat"><span class="stat-value">${esc(s.value)}</span><span class="stat-label">${esc(s.label)}</span></div>`)
    .join('');
  const features = (b.features || [])
    .map((f) => `<div class="card feature-card"><span class="feature-ico ico-wrap">${icon(f.icon, 22, 'ico')}</span><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p></div>`)
    .join('\n      ');
  const cta = b.cta
    ? `<section class="section"><div class="card cta"><h2 class="mt0">${esc(b.cta.title)}</h2><p class="muted">${esc(b.cta.text)}</p><p><a class="dl-btn" href="${lp(locale, '/')}">${esc(b.cta.label || ui.common.getStarted)}</a></p></div></section>`
    : '';
  const body = `
  <div class="crumbs"><a href="${lp(locale, '/')}">${ui.nav.home}</a> / ${esc(title)}</div>
  <article class="post-body">
    <h1>${esc(title)}</h1>
    ${b.subtitle ? `<p class="page-sub">${esc(fill(b.subtitle, { site: SITE }))}</p>` : ''}
    <p class="lead">${esc(intro)}</p>
    ${stats ? `<div class="stats-row">${stats}</div>` : ''}
    ${sections.map((s) => `<h2>${esc(s.h)}</h2>${s.p ? `<p>${esc(fill(s.p, { site: SITE }))}</p>` : ''}${s.steps && s.steps.length ? `<ol class="steps-list">${s.steps.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>` : ''}${s.tip ? `<p class="tip">${esc(fill(s.tip, { site: SITE }))}</p>` : ''}`).join('\n    ')}
    ${pageFaqs && pageFaqs.length && page.key !== 'faq' ? `<h2>${ui.nav.faq}</h2>${pageFaqs.map((f) => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}` : ''}
  </article>
  ${groups ? groups.map((g) => `<section class="section faq-group"><h2>${esc(g.title)}</h2>${g.desc ? `<p class="lead">${esc(g.desc)}</p>` : ''}${g.items.map((f) => `<details class="faq-item"><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</section>`).join('\n  ') : ''}
  ${b.responsible ? `<section class="section"><div class="card"><p class="muted">${esc(fill(b.responsible, { site: SITE }))}</p></div></section>` : ''}
  ${features ? `<section class="section">${b.featuresTitle ? `<h2>${esc(b.featuresTitle)}</h2>` : ''}<div class="grid grid-3">${features}</div></section>` : ''}
  ${cta}`;
  return shell({ title, description: intro, locale, makeUrl: (lc) => { const c = getContent(lc); const s = (c.pageSlugs || {})[page.slug] || SHORT_PAGE_SLUGS[page.slug] || page.slug; return lp(lc, '/' + s); }, jsonLd: ld, body, script: false, noindex: !page.index });
}

export function notFound(locale = DEFAULT_LOCALE) {
  const c = getContent(locale);
  const ui = c.ui;
  const nf = ui.notFound;
  const body = `
  <section class="hero">
    <h1>${esc(nf.title)}</h1>
    <p>${esc(nf.text)}</p>
    <p><a class="dl-btn" href="${lp(locale, '/')}">${nf.back}</a></p>
  </section>
  <section class="section"><h2>${nf.popular}</h2>
    <div class="grid tool-grid">${localizedTools(locale).slice(0, 12).map((t) => `<a class="card tool-card" href="${lp(locale, '/tools/' + t.urlSlug)}"><h3>${esc(t.title)}</h3><span class="go">${ui.common.open} ${icon('arrow-right', 16, 'ico')}</span></a>`).join('')}</div>
  </section>`;
  return shell({ title: nf.title, description: nf.text, locale, makeUrl: (lc) => lp(lc, '/'), jsonLd: null, body, script: false });
}