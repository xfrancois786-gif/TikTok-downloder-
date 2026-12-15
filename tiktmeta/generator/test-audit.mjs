// TikNoWatermark.app audit test suite.
// Run: node test-audit.mjs
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(process.cwd(), '..', 'frontend');
const LOCALES = ['en','es','fr','pt','de','ar','hi','zh','ja','ru'];
const DEFAULT_LOCALE = 'en';

let passed = 0;
let failed = 0;
const errors = [];

function assert(condition, message) {
  if (condition) {
    passed++;
  } else {
    failed++;
    errors.push(message);
    console.log(`  FAIL: ${message}`);
  }
}

// --- 1. Locale JSON files parse ---
console.log('\n=== 1. Locale JSON files parse ===');
for (const loc of LOCALES) {
  const p = join(process.cwd(), 'content', `${loc}.json`);
  assert(existsSync(p), `${loc}.json exists`);
  if (existsSync(p)) {
    try {
      JSON.parse(readFileSync(p, 'utf8'));
      assert(true, `${loc}.json valid JSON`);
    } catch (e) {
      assert(false, `${loc}.json valid JSON: ${e.message}`);
    }
  }
}

// --- 2. No empty UI strings in main locale files ---
console.log('\n=== 2. No empty UI strings ===');
for (const loc of LOCALES) {
  const p = join(process.cwd(), 'content', `${loc}.json`);
  if (!existsSync(p)) continue;
  const data = JSON.parse(readFileSync(p, 'utf8'));
  const ui = data.ui || {};
  let emptyCount = 0;
  function check(obj, path) {
    for (const [k, v] of Object.entries(obj)) {
      const pth = path ? path + '.' + k : k;
      if (typeof v === 'string' && v === '') { emptyCount++; errors.push(`  EMPTY: ${loc}.${pth}`); }
      else if (typeof v === 'object' && !Array.isArray(v)) check(v, pth);
    }
  }
  check(ui, 'ui');
  assert(emptyCount === 0, `${loc}: ${emptyCount} empty UI strings`);
}

// --- 3. Generated HTML files exist and have valid head ---
console.log('\n=== 3. Generated HTML: valid title/description/canonical ===');
const enHome = join(ROOT, 'index.html');
assert(existsSync(enHome), 'English homepage exists');

for (const loc of LOCALES) {
  const prefix = loc === DEFAULT_LOCALE ? '' : `${loc}/`;
  const home = join(ROOT, prefix, 'index.html');
  if (!existsSync(home)) { assert(false, `${loc} homepage exists`); continue; }
  const html = readFileSync(home, 'utf8');
  assert(html.includes('<title>'), `${loc} homepage has <title>`);
  assert(html.includes('<meta name="description"'), `${loc} homepage has meta description`);
  assert(html.includes('<link rel="canonical"'), `${loc} homepage has canonical`);
  const descMatch = html.match(/<meta name="description" content="([^"]*)"/);
  assert(descMatch && descMatch[1].length > 0, `${loc} homepage has non-empty description`);
}

// --- 4. Alternative pages: fully localized + indexable in every locale ---
console.log('\n=== 4. Alternative pages: localized, indexable, country-code hreflang ===');
const altSlugs = ['alternative-for-snaptik','alternative-for-tiksnap','alternative-for-savefrom','alternative-for-ssstik','alternative-for-tikmate','alternative-for-trendsee'];
const HREFLANG_TAGS = { en: 'en', es: 'es-ES', fr: 'fr-FR', pt: 'pt-BR', de: 'de-DE', ar: 'ar-EG', hi: 'hi-IN', zh: 'zh-Hans', ja: 'ja-JP', ru: 'ru-RU' };
for (const slug of altSlugs) {
  for (const loc of LOCALES) {
    const prefix = loc === DEFAULT_LOCALE ? '' : `${loc}/`;
    // Localized urlSlug from content/<loc>.json (blogSlugs), else English slug.
    let urlSlug = slug;
    try { urlSlug = JSON.parse(readFileSync(join(process.cwd(), 'content', `${loc}.json`), 'utf8')).blogSlugs?.[slug] || slug; } catch {}
    const path = join(ROOT, prefix, urlSlug, 'index.html');
    assert(existsSync(path), `${loc} ${slug} exists at ${prefix}${urlSlug}/`);
    if (!existsSync(path)) continue;
    const html = readFileSync(path, 'utf8');
    const headSection = html.slice(0, html.indexOf('</head>'));
    assert(!html.includes('noindex'), `${loc} ${slug} is indexable`);
    assert(html.includes(`<html lang="${HREFLANG_TAGS[loc]}"`), `${loc} ${slug} html lang=${HREFLANG_TAGS[loc]}`);
    const headHreflang = (headSection.match(/hreflang=/g) || []).length;
    assert(headHreflang === 11, `${loc} ${slug} head hreflang cluster = 11 (10 locales + x-default, found ${headHreflang})`);
    assert(headSection.includes('hreflang="pt-BR"') && headSection.includes('hreflang="es-ES"') && headSection.includes('hreflang="zh-Hans"'), `${loc} ${slug} uses country-code hreflang`);
    assert(!headSection.includes('hreflang="pt"') && !headSection.includes('hreflang="es"'), `${loc} ${slug} has no bare-language hreflang`);
    const descMatch = html.match(/<meta name="description" content="([^"]*)"/);
    assert(descMatch && descMatch[1].length > 0, `${loc} ${slug} has non-empty description`);
  }
}

// --- 5. Sitemap: no null values, no spaces, no noindex pages ---
console.log('\n=== 5. Sitemap integrity ===');
const sitemap = readFileSync(join(ROOT, 'sitemap.xml'), 'utf8');
assert(!sitemap.includes('null'), 'Sitemap: no null values');
const urlMatches = sitemap.match(/<loc>([^<]+)<\/loc>/g);
let spaceUrls = 0;
if (urlMatches) {
  for (const m of urlMatches) {
    if (m.includes(' ')) spaceUrls++;
  }
}
assert(spaceUrls === 0, `Sitemap: 0 URLs with spaces (found ${spaceUrls})`);
assert(urlMatches && urlMatches.length === 583, `Sitemap: 583 URLs (found ${urlMatches ? urlMatches.length : 0})`);

// Localized alternative pages ARE in sitemap, with country-code hreflang tags
for (const slug of altSlugs) {
  for (const loc of LOCALES) {
    let urlSlug = slug;
    try { urlSlug = JSON.parse(readFileSync(join(process.cwd(), 'content', `${loc}.json`), 'utf8')).blogSlugs?.[slug] || slug; } catch {}
    const expected = loc === DEFAULT_LOCALE ? `https://tiktmeta.com/${urlSlug}` : `https://tiktmeta.com/${loc}/${urlSlug}`;
    assert(sitemap.includes(expected), `Sitemap includes ${loc}/${urlSlug}/`);
  }
}
assert(sitemap.includes('hreflang="pt-BR"'), 'Sitemap: pt-BR hreflang present');
assert(sitemap.includes('hreflang="es-ES"'), 'Sitemap: es-ES hreflang present');
assert(sitemap.includes('hreflang="zh-Hans"'), 'Sitemap: zh-Hans hreflang present');
assert(!sitemap.includes('hreflang="pt"'), 'Sitemap: no bare pt hreflang');

// --- 6. Redirect map: no self-redirects ---
console.log('\n=== 6. Redirect map: no self-redirects ===');
const siteJs = readFileSync(join(process.cwd(), '..', 'backend', 'src', 'site.js'), 'utf8');
const redirectMatches = siteJs.match(/\/[^"',\s]+[^"',\s]*\},/g);
let selfRedirects = 0;
// Check for entries where source equals destination
const pairs = siteJs.match(/\["([^"]+)",\s*\{[^}]*destination:\s*"([^"]+)"/g);
if (pairs) {
  for (const p of pairs) {
    const src = p.match(/\["([^"]+)"/)[1];
    const dst = p.match(/destination:\s*"([^"]+)"/)[1];
    if (src === dst) { selfRedirects++; errors.push(`  SELF-REDIRECT: ${src} -> ${dst}`); }
  }
}
assert(selfRedirects === 0, `Redirect map: 0 self-redirects (found ${selfRedirects})`);

// --- 7. Security: no hardcoded API keys in config ---
console.log('\n=== 7. Security: no committed secrets ===');
const wranglerToml = readFileSync(join(process.cwd(), '..', 'backend', 'wrangler.toml'), 'utf8');
assert(!wranglerToml.includes('TIKLIVE_API_KEY = '), 'wrangler.toml: no hardcoded TIKLIVE_API_KEY in [vars]');
assert(!wranglerToml.includes('b7105ebbe6bb1b80de31042f9629f9b0'), 'wrangler.toml: compromised key absent');

// --- 8. Security: rate limiting on all routes ---
console.log('\n=== 8. Security: rate limiting on all routes ===');
const routes = ['download-video','download-music','download-photo','post-detail','user-info','transcript'];
for (const route of routes) {
  const rp = join(process.cwd(), '..', 'backend', 'src', 'routes', `${route}.js`);
  const content = readFileSync(rp, 'utf8');
  assert(content.includes('rateLimit'), `${route} route uses rateLimit`);
}
// rateLimit fails closed when CACHE missing
const rlContent = readFileSync(join(process.cwd(), '..', 'backend', 'src', 'middlewares', 'rateLimit.js'), 'utf8');
assert(rlContent.includes('ok: false'), 'rateLimit: fails closed when CACHE missing');
assert(!rlContent.includes('if (!env.CACHE) return { ok: true }'), 'rateLimit: no fail-open when CACHE missing');

// --- 9. JSON-LD: no hardcoded dates ---
console.log('\n=== 9. JSON-LD: no fabricated dates ===');
const templates = readFileSync(join(process.cwd(), 'templates.mjs'), 'utf8');
assert(!templates.includes("datePublished: '2026-01-01'"), 'templates.mjs: no hardcoded datePublished');
assert(!templates.includes("dateModified: '2026-11-27'"), 'templates.mjs: no hardcoded dateModified');

// --- 10. RSS feed: no hardcoded dates ---
console.log('\n=== 10. RSS feed: no hardcoded dates ===');
const feed = readFileSync(join(ROOT, 'feed.xml'), 'utf8');
assert(!feed.includes('pubDate'), 'feed.xml: no pubDate');
assert(!feed.includes('lastBuildDate'), 'feed.xml: no lastBuildDate');
assert(!feed.includes('Thu, 27 Nov 2026'), 'feed.xml: no fabricated date');

// --- 11. Tailwind not render-blocking in head ---
console.log('\n=== 11. Performance: Tailwind not in head ===');
for (const loc of LOCALES) {
  const prefix = loc === DEFAULT_LOCALE ? '' : `${loc}/`;
  const home = join(ROOT, prefix, 'index.html');
  if (!existsSync(home)) continue;
  const html = readFileSync(home, 'utf8');
  const headEnd = html.indexOf('</head>');
  const headSection = html.substring(0, headEnd);
  assert(!headSection.includes('<script src="https://cdn.tailwindcss.com"'), `${loc}: Tailwind script not in head`);
}

// --- 12. Full localization: no English body leakage on non-EN tool/blog pages ---
console.log('\n=== 12. Full localization: no EN leakage in non-EN locales ===');
const EN_MARKERS = ['What this downloader actually does', 'Paste and search', 'press Search', 'Related Guides', 'in the Dominican Republic', 'Skip to content', 'Toggle theme'];
function localeSlug(loc, mapKey, key, fallback) {
  try { return JSON.parse(readFileSync(join(process.cwd(), 'content', `${loc}.json`), 'utf8'))[mapKey]?.[key] || fallback; } catch { return fallback; }
}
for (const loc of LOCALES) {
  if (loc === DEFAULT_LOCALE) continue;
  const pre = `${loc}/`;
  const toolPath = join(ROOT, pre, 'tools', localeSlug(loc, 'toolSlugs', 'tiktok-video-downloader', 'tiktok-video-downloader'), 'index.html');
  const blogPath = join(ROOT, pre, 'blog', localeSlug(loc, 'blogSlugs', 'how-to-download-tiktok-videos', 'how-to-download-tiktok-videos'), 'index.html');
  for (const [label, p] of [['tool', toolPath], ['blog', blogPath]]) {
    assert(existsSync(p), `${loc} ${label} page exists for localization check`);
    if (!existsSync(p)) continue;
    const html = readFileSync(p, 'utf8');
    for (const m of EN_MARKERS) assert(!html.includes(m), `${loc} ${label} has no EN leakage: "${m}"`);
    assert(html.includes(`<html lang="${HREFLANG_TAGS[loc]}"`), `${loc} ${label} html lang=${HREFLANG_TAGS[loc]}`);
  }
  // Downloader JS strings must be injected in the page's language
  const locData = JSON.parse(readFileSync(join(process.cwd(), 'content', `${loc}.json`), 'utf8'));
  const toolHtml = existsSync(toolPath) ? readFileSync(toolPath, 'utf8') : '';
  assert(toolHtml.includes('window.TIKTMETA_DL_STRINGS'), `${loc} tool page injects DL strings`);
  assert(toolHtml.includes(locData.ui.dl.downloading), `${loc} tool page has localized DL strings`);
}

// --- 13. Language switcher: links to equivalent localized page in each locale ---
console.log('\n=== 13. Language switcher links resolve to existing pages ===');
function hrefToFile(href) {
  const clean = href.replace(/\/$/, '');
  return clean === '' ? join(ROOT, 'index.html') : join(ROOT, clean, 'index.html');
}
for (const loc of LOCALES) {
  const pre = loc === DEFAULT_LOCALE ? '' : `${loc}/`;
  const samples = [
    join(ROOT, pre, 'index.html'),
    join(ROOT, pre, 'tools', localeSlug(loc, 'toolSlugs', 'hd-tiktok-downloader-watermark', 'hd-tiktok-downloader-watermark'), 'index.html'),
    join(ROOT, pre, 'blog', localeSlug(loc, 'blogSlugs', 'how-to-download-tiktok-videos', 'how-to-download-tiktok-videos'), 'index.html'),
    join(ROOT, pre, localeSlug(loc, 'blogSlugs', 'alternative-for-snaptik', 'alternative-for-snaptik'), 'index.html'),
    join(ROOT, pre, localeSlug(loc, 'pageSlugs', 'terms-of-service', 'terms-of-service'), 'index.html'),
  ];
  for (const p of samples) {
    if (!existsSync(p)) { assert(false, `${loc} switcher sample exists: ${p}`); continue; }
    const html = readFileSync(p, 'utf8');
    const links = [...html.matchAll(/<a href="([^"]*)" hreflang="([^"]*)" class="tm-lang-item/g)].map((m) => m[1]);
    assert(links.length === 10, `${loc} ${p.split('/').slice(-3).join('/')} switcher has 10 links (found ${links.length})`);
    for (const href of links) {
      assert(!/\/(es|fr|pt|de|ar|hi|zh|ja|ru)\/\1\//.test(href), `${loc} switcher href has no double locale prefix: ${href}`);
      assert(existsSync(hrefToFile(href)), `${loc} switcher href resolves: ${href}`);
    }
  }
}

// --- 14. SoftwareApplication schema: complete legitimate fields, no fabricated rating ---
console.log('\n=== 14. SoftwareApplication schema integrity ===');
{
  const schemaSrc = readFileSync(join(process.cwd(), 'templates.mjs'), 'utf8') + readFileSync(join(process.cwd(), 'lib', 'schema', 'toolSchema.mjs'), 'utf8');
  assert(!/['"]aggregateRating['"]\s*:/.test(schemaSrc), 'No aggregateRating property emitted (no fabricated ratings; field is optional)');
  assert(!/['"]reviewRating['"]\s*:/.test(schemaSrc), 'No reviewRating property emitted (no fabricated ratings)');
  const parseLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((m) => { try { const j = JSON.parse(m[1]); return j['@graph'] || [j]; } catch { return []; } })
    .filter((e) => (Array.isArray(e['@type']) ? e['@type'].includes('SoftwareApplication') : e['@type'] === 'SoftwareApplication'));
  const parseOrg = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap((m) => { try { const j = JSON.parse(m[1]); return j['@graph'] || [j]; } catch { return []; } })
    .filter((e) => e['@type'] === 'Organization');
  for (const loc of ['en', 'es', 'zh']) {
    const pre = loc === DEFAULT_LOCALE ? '' : `${loc}/`;
    const homeHtml = readFileSync(join(ROOT, pre, 'index.html'), 'utf8');
    const apps = parseLd(homeHtml);
    assert(apps.length >= 1, `${loc} homepage has SoftwareApplication schema`);
    if (apps.length) {
      assert(Array.isArray(apps[0].featureList) && apps[0].featureList.length > 0, `${loc} homepage SoftwareApplication has featureList`);
      assert(apps[0].featureList[0].length > 40, `${loc} homepage featureList uses full descriptive sentences`);
      assert(typeof apps[0]['@id'] === 'string' && apps[0]['@id'].endsWith('#webapp'), `${loc} homepage SoftwareApplication @id #webapp`);
      assert(Array.isArray(apps[0]['@type']) && apps[0]['@type'].includes('WebApplication'), `${loc} homepage SoftwareApplication also WebApplication`);
      assert(typeof apps[0].screenshot === 'string' && apps[0].screenshot.endsWith('/assets/img/og-image.webp'), `${loc} homepage SoftwareApplication screenshot`);
      assert(apps[0].softwareHelp && apps[0].softwareHelp['@type'] === 'CreativeWork' && apps[0].softwareHelp.url, `${loc} homepage SoftwareApplication softwareHelp`);
      const orgs = parseOrg(homeHtml);
      assert(orgs.length >= 1 && !!orgs[0].description, `${loc} Organization has description`);
      assert(Array.isArray(orgs[0].knowsAbout) && orgs[0].knowsAbout.length >= 4, `${loc} Organization knowsAbout`);
      assert(orgs[0].contactPoint && Array.isArray(orgs[0].contactPoint.availableLanguage) && orgs[0].contactPoint.availableLanguage.length >= 10, `${loc} Organization contactPoint availableLanguage`);
      assert(!!apps[0].url, `${loc} homepage SoftwareApplication has url`);
      assert(!!apps[0].inLanguage, `${loc} homepage SoftwareApplication has inLanguage`);
      assert(Array.isArray(apps[0].operatingSystem) && apps[0].operatingSystem.includes('iOS') && apps[0].operatingSystem.includes('Windows'), `${loc} homepage SoftwareApplication operatingSystem list`);
      assert(apps[0].browserRequirements && apps[0].browserRequirements.includes('JavaScript'), `${loc} homepage SoftwareApplication browserRequirements`);
      assert(apps[0].isAccessibleForFree === true, `${loc} homepage SoftwareApplication isAccessibleForFree`);
      assert(apps[0].publisher && apps[0].publisher['@id'] && apps[0].publisher['@id'].endsWith('/#organization'), `${loc} homepage SoftwareApplication publisher @id`);
      assert(!('aggregateRating' in apps[0]), `${loc} homepage SoftwareApplication has no aggregateRating`);
    }
  }
}

// --- 15. Homepage meta description: dedicated, complete, ≤155 chars (no truncation) ---
console.log('\n=== 15. Homepage meta description quality ===');
for (const loc of LOCALES) {
  const pre = loc === DEFAULT_LOCALE ? '' : `${loc}/`;
  const homeHtml = readFileSync(join(ROOT, pre, 'index.html'), 'utf8');
  const meta = homeHtml.match(/<meta name="description" content="([^"]*)"/)?.[1] || '';
  assert(meta.length > 0 && meta.length <= 155, `${loc} homepage meta description length ${meta.length} (must be 1..155)`);
  assert(!meta.endsWith('...'), `${loc} homepage meta description not truncated`);
  const locData = JSON.parse(readFileSync(join(process.cwd(), 'content', `${loc}.json`), 'utf8'));
  assert(!!locData.ui?.metaDescription, `${loc}.json defines ui.metaDescription`);
  assert(locData.ui.metaDescription.length <= 155, `${loc} ui.metaDescription length ${locData.ui.metaDescription.length} <= 155`);
}

// --- 16. Footer left-side legal block: © / free-forever / independent disclaimer, once each ---
console.log('\n=== 16. Footer left-side legal block ===');
for (const loc of LOCALES) {
  const pre = loc === DEFAULT_LOCALE ? '' : `${loc}/`;
  const html = readFileSync(join(ROOT, pre, 'index.html'), 'utf8');
  const footerAbout = html.match(/<div class="footer-col footer-about">([\s\S]*?)<\/div>\s*<div class="footer-col">/)?.[1] || '';
  assert(!!footerAbout, `${loc} footer-about (left column) present`);
  const locData = JSON.parse(readFileSync(join(process.cwd(), 'content', `${loc}.json`), 'utf8'));
  const c = locData.ui?.common || {};
  // © line: prefix with year + brand, ends with localized rights text (raw or escaped apostrophes tolerated)
  assert(footerAbout.includes('© 2026 TikNoWatermark.app.'), `${loc} left column has © 2026 TikNoWatermark.app line`);
  assert(!!c.rights && footerAbout.includes(c.rights.replace(/&/g, '&amp;')), `${loc} left column has localized rights text`);
  assert(!!c.freeForever && footerAbout.includes(c.freeForever), `${loc} left column has localized free-forever line`);
  assert(!!c.independent && footerAbout.includes(c.independent), `${loc} left column has localized independence disclaimer`);
  assert(!!c.independent && (footerAbout.includes('TikTok') || c.independent.includes('تيك توك')), `${loc} left column disclaimer mentions TikTok (Latin or Arabic script)`);
  assert(!footerAbout.includes('TikSnap'), `${loc} left column does not mention TikSnap`);
  assert(!footerAbout.includes('TikNoWatermark.app TikNoWatermark.app'), `${loc} left column has no doubled brand prefix`);
  // Order: © first, then free-forever, then disclaimer
  const iCopy = footerAbout.indexOf('© 2026');
  const iFree = footerAbout.indexOf(c.freeForever);
  const iIndep = footerAbout.indexOf(c.independent);
  assert(iCopy > -1 && iFree > iCopy && iIndep > iFree, `${loc} legal block order © → free-forever → disclaimer`);
  // No duplication in footer-bottom
  const bottom = html.match(/<div class="wrap footer-bottom">([\s\S]*?)<\/div>/)?.[1] || '';
  assert(!bottom.includes('© 2026'), `${loc} footer-bottom has no duplicated © line`);
  assert(!bottom.includes(c.freeForever), `${loc} footer-bottom has no duplicated free-forever line`);
  assert(!bottom.includes(c.independent), `${loc} footer-bottom has no duplicated disclaimer`);
}

// --- 17. Footer right side: Made with + social row under it (≥5 platforms; placeholders until real URLs pasted) ---
console.log('\n=== 17. Footer right-side social block ===');
{
  const tpl = readFileSync(join(process.cwd(), 'templates.mjs'), 'utf8');
  const socialBlock = tpl.match(/const SOCIALS = \[([\s\S]*?)\n\];/)?.[1] || '';
  const platforms = [...socialBlock.matchAll(/name: '([^']+)'/g)].map((m) => m[1]);
  const configuredUrls = [...socialBlock.matchAll(/url: '(https:[^']*)'/g)].map((m) => m[1]);
  // Placeholder mode (owner will paste real URLs later): render all platforms
  // with href="#" + data-social-placeholder. Once ≥5 https URLs are configured,
  // only real links render. Tests assert whichever mode is active.
  const placeholderMode = configuredUrls.length < 5;
  assert(platforms.length >= 5, `SOCIALS config has at least 5 platforms (found ${platforms.length}: ${platforms.join(', ')})`);
  assert(new Set(platforms).size === platforms.length, 'SOCIALS platforms are unique');
  assert(!configuredUrls.some((u) => /tiksnap|leon4rdo|0xleon4rdo/i.test(u)), 'SOCIALS never links to TikSnap.es accounts');
  assert(tpl.includes('data-social-placeholder'), 'Placeholder social links are explicitly marked (data-social-placeholder)');
  for (const loc of LOCALES) {
    const pre = loc === DEFAULT_LOCALE ? '' : `${loc}/`;
    const html = readFileSync(join(ROOT, pre, 'index.html'), 'utf8');
    const bottomRight = html.match(/<div class="footer-bottom-right">([\s\S]*?)<\/div>\s*<\/div>\s*<\/footer>/)?.[1] || '';
    assert(!!bottomRight, `${loc} footer-bottom-right (right side) present`);
    const locData = JSON.parse(readFileSync(join(process.cwd(), 'content', `${loc}.json`), 'utf8'));
    const c = locData.ui?.common || {};
    assert(!!c.madeWith && bottomRight.includes(c.madeWith), `${loc} right side shows localized Made with line`);
    assert(!!c.madeIn && bottomRight.includes(c.madeIn), `${loc} right side shows localized made-in place`);
    const socialAnchors = [...bottomRight.matchAll(/<a class="social-link" href="([^"]+)"([^>]*)>/g)];
    const expectedCount = placeholderMode ? platforms.length : configuredUrls.length;
    assert(socialAnchors.length === expectedCount, `${loc} renders ${expectedCount} social icons (${socialAnchors.length} rendered, placeholderMode=${placeholderMode})`);
    assert(socialAnchors.length >= 5, `${loc} shows at least 5 social icons`);
    // Social row sits under the Made with line inside the right-side block
    assert(bottomRight.indexOf('social-links') > bottomRight.indexOf(c.madeWith), `${loc} social row is under Made with line`);
    assert(bottomRight.indexOf('social-links') > -1, `${loc} social-links row present on right side`);
    for (const pname of platforms) {
      assert(bottomRight.includes(`aria-label="TikNoWatermark.app ${pname}"`), `${loc} has social icon for ${pname}`);
    }
    for (const [, href, attrs] of socialAnchors) {
      assert(/aria-label="TikNoWatermark.app [^"]+"/.test(attrs), `${loc} social link has TikNoWatermark.app aria-label`);
      if (href === '#') {
        assert(placeholderMode, `${loc} placeholder # link only in placeholder mode`);
        assert(attrs.includes('data-social-placeholder="true"'), `${loc} placeholder link marked data-social-placeholder`);
        assert(!attrs.includes('target="_blank"'), `${loc} placeholder link has no target=_blank`);
      } else {
        assert(/^https:\/\//.test(href), `${loc} social link is https (${href})`);
        assert(configuredUrls.includes(href), `${loc} social href is a configured URL (${href})`);
        assert(attrs.includes('target="_blank"') && attrs.includes('rel="noopener"'), `${loc} social link ${href} target=_blank rel=noopener`);
        assert(!attrs.includes('data-social-placeholder'), `${loc} real social link is not marked placeholder`);
      }
    }
    if (!placeholderMode) {
      assert(!bottomRight.includes('href="#"'), `${loc} right side has no # placeholders once ≥5 real URLs configured`);
    }
    assert(!/tiksnap|leon4rdo|0xleon4rdo/i.test(bottomRight), `${loc} right side does not link TikSnap.es accounts`);
  }
}

// --- Summary ---
console.log(`\n=== RESULTS: ${passed} passed, ${failed} failed ===`);
if (failed > 0) {
  console.log('\nErrors:');
  for (const e of errors) console.log(e);
  process.exit(1);
} else {
  console.log('All audit tests passed.');
  process.exit(0);
}