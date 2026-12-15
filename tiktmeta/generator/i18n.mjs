// TikNoWatermark.app i18n — locales + UI strings.
// English is the default (served at root). Other locales are subfolders.

export const DEFAULT_LOCALE = 'en';

// code, native label, subfolder path ('' for default English at root)
export const LOCALES = [
  { code: 'en', label: 'English', path: '' },
  { code: 'es', label: 'Español', path: 'es' },
  { code: 'fr', label: 'Français', path: 'fr' },
  { code: 'pt', label: 'Português', path: 'pt' },
  { code: 'de', label: 'Deutsch', path: 'de' },
  { code: 'ar', label: 'العربية', path: 'ar' },
  { code: 'hi', label: 'हिन्दी', path: 'hi' },
  { code: 'zh', label: '中文', path: 'zh' },
  { code: 'ja', label: '日本語', path: 'ja' },
  { code: 'ru', label: 'Русский', path: 'ru' },
];

export const RTL = new Set(['ar', 'ur', 'fa', 'he']);

// Country/script-qualified hreflang tags (BCP 47). Locale codes above stay
// bare for URL paths (/pt/, /es/); hreflang + <html lang> use these fuller
// tags so Google can target e.g. pt-BR vs pt-PT audiences precisely.
export const HREFLANG = {
  en: 'en',
  es: 'es-ES',
  fr: 'fr-FR',
  pt: 'pt-BR',
  de: 'de-DE',
  ar: 'ar-EG',
  hi: 'hi-IN',
  zh: 'zh-Hans',
  ja: 'ja-JP',
  ru: 'ru-RU',
};

export function hreflangTag(locale) {
  return HREFLANG[locale] || locale;
}

// English UI strings (full). Other locales fall back to these until translated.
export const UI = {
  en: {
    nav: {
      home: 'Home', tools: 'Tools', blog: 'Blog', howto: 'How to Use',
      about: 'About', contact: 'Contact', faq: 'FAQ',
    },
    metaDescription: 'Free TikTok downloader — save videos without watermark in HD/original quality, plus MP3, photos and stories. No sign-up or app; paste a link to download.',
    hero: {
      title: 'TikTok Downloader — Download Videos Without Watermark · Free',
      subtitle:
        "Paste the link and download in 3 seconds. Video in the creator's original quality, without watermark and without re-encoding — a free online TikTok saver with no sign-up and no app.",
    },
    cta: { title: 'Ready to Download?', text: 'Start downloading your favorite TikTok videos without watermark in their original quality. No registration or installation needed.', btn: 'Get Started' },
    common: {
      safePrivate: 'Safe and Private', noReg: 'No Registration Required',
      quickLinks: 'Quick Links', legal: 'Legal', tools: 'Tools',
      rights: 'All rights reserved.', freeForever: 'Download fast. Free forever.',
      independent: 'is an independent service and is not affiliated, sponsored, or associated with TikTok or ByteDance Ltd.',
      madeWith: 'Made with', otherTools: 'More tools', otherToolsLead: 'Everything you can save from TikTok, each format with its own dedicated tool.',
      getStarted: 'Get Started', search: 'Search', paste: 'Paste a TikTok link',
      download: 'Download', open: 'Open', pasteBtn: 'Paste',
      relatedGuides: 'Related Guides', relatedGuidesLead: 'Learn more', relatedTool: 'Related Tool',
      terms: 'Terms of Service', privacy: 'Privacy Policy', cookies: 'Cookie Policy',
      madeIn: 'in the Dominican Republic', toggleTheme: 'Toggle theme', skipToContent: 'Skip to content',
      useTool: 'Use {t} for {p}.',
    },
    dl: {
      downloading: 'Downloading...', downloaded: 'Downloaded', copied: 'Copied',
      couldNotFetch: 'Could not fetch this link.', fetchError: 'Could not reach the download service. Please try again ({err}).',
      invalidLink: 'Please paste a valid TikTok link.', analyzing: 'Analyzing...', resultReady: 'Result ready',
      followers: 'followers', following: 'following', videos: 'videos', likes: 'likes', comments: 'comments', views: 'views',
      openProfile: 'Open profile', copyCaption: 'Copy caption', downloadTxt: 'Download .txt', noCaption: 'No caption text for this post.',
      mp3Audio: 'MP3 audio', originalSound: 'Original sound', photo: 'Photo {n}', original: 'Original',
      coverImage: 'Cover image', standardQuality: 'Standard quality', hdOriginal: 'HD · Original quality', coverAlt: 'cover',
    },
    footer: { tagline: 'The fastest and safest way to download TikTok videos, photos and stories without watermark. 100% free, no sign-up.' },
    orgKnowsAbout: ['TikTok', 'Video downloading', 'Video and audio formats', 'Copyright for creators'],
    steps: { title: 'Download in 3 Steps', lead: 'Three steps. It will take you less than 10 seconds.' },
  },
};

export function getUi(locale) {
  return UI[locale] || UI.en;
}

export function localePath(locale) {
  return LOCALES.find((l) => l.code === locale)?.path ?? '';
}

// Build an on-site path for a locale + locale-agnostic route (e.g. "/tools/x").
export function lp(locale, route) {
  const clean = route === '/' ? '' : route.replace(/^\//, '');
  const base = localePath(locale);
  if (!base) return '/' + clean;
  return `/${base}/${clean}`;
}