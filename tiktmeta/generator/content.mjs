// content.mjs — per-locale content with English fallback + per-item rich content.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TOOLS, BLOG, PAGES, SHORT_SLUGS, SHORT_BLOG_SLUGS, SHORT_PAGE_SLUGS } from './data.mjs';

const DIR = dirname(fileURLToPath(import.meta.url));
const cache = new Map();

function load(code) {
  if (cache.has(code)) return cache.get(code);
  let data = {};
  try {
    data = JSON.parse(readFileSync(join(DIR, 'content', `${code}.json`), 'utf8'));
  } catch {
    data = {};
  }
  cache.set(code, data);
  return data;
}

// Merge all per-item files content/items/<prefix>*.json -> { tools, blog }.
function loadItems(prefix) {
  const out = { tools: {}, blog: {} };
  try {
    const dir = join(DIR, 'content', 'items');
    for (const f of readdirSync(dir).filter((x) => x.startsWith(prefix) && x.endsWith('.json'))) {
      const d = JSON.parse(readFileSync(join(dir, f), 'utf8'));
      Object.assign(out.tools, d.tools || {});
      Object.assign(out.blog, d.blog || {});
    }
  } catch {
    /* no items yet */
  }
  return out;
}

function deepMerge(base, over) {
  if (Array.isArray(base)) return Array.isArray(over) ? over : base;
  if (base && typeof base === 'object') {
    const out = { ...base };
    for (const k of Object.keys(over || {})) out[k] = deepMerge(base[k], over[k]);
    return out;
  }
  return over === undefined ? base : over;
}

const BASE = load('en');
const ITEMS_EN = loadItems('en-');

// Load locale-specific item files if they exist (e.g. es-blog-9.json).
function loadItemsForLocale(locale) {
  if (locale === 'en') return ITEMS_EN;
  return loadItems(`${locale}-`);
}

export function getContent(locale) {
  if (locale === 'en') return deepMerge(BASE, ITEMS_EN);
  // Merge order: BASE (en.json generic) -> load(locale) (localized UI/
  // titles/slugs/generic copy) -> localeItems (locale rich content if any).
  // English per-item rich content (ITEMS_EN) is deliberately NOT merged for
  // non-English locales: it previously leaked English body text into
  // localized tool/blog pages. Non-English tool/blog pages render from the
  // fully localized generic copy (catCopy/toolFaq/blogBody in <locale>.json);
  // pages with localeItems (e.g. the alternative pages) use those instead.
  const localeItems = loadItemsForLocale(locale);
  return deepMerge(deepMerge(BASE, load(locale)), localeItems);
}

export function localizedTools(locale) {
  const c = getContent(locale);
  const titles = c.toolTitles || {};
  const slugs = c.toolSlugs || {};
  return TOOLS.map((t) => {
    const title = titles[t.slug] || t.title;
    return { ...t, urlSlug: slugs[t.slug] || SHORT_SLUGS[t.slug] || t.slug, title, h1: title };
  });
}

export function localizedBlog(locale) {
  const c = getContent(locale);
  const titles = c.blogTitles || {};
  const slugs = c.blogSlugs || {};
  return BLOG.map((p) => {
    const title = titles[p.slug] || p.title;
    return { ...p, urlSlug: slugs[p.slug] || SHORT_BLOG_SLUGS[p.slug] || p.slug, title, h1: title };
  });
}

export function localizedPages(locale) {
  const c = getContent(locale);
  const slugs = c.pageSlugs || {};
  return PAGES.map((pg) => ({
    ...pg,
    urlSlug: slugs[pg.slug] || SHORT_PAGE_SLUGS[pg.slug] || pg.slug,
  }));
}

export function fill(str, vars) {
  return String(str).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`));
}