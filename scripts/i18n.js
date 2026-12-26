/* Languages and what search engines read about them.
 * Pages that are translations of each other carry the same `pair` in their front matter, plus their own `locale`.
 * The home page is the zh-TW half of the pair "home". To add a language, add it to LOCALES and write the pages. */
'use strict';

const LOCALES = {
  'zh-TW': {name: '中文', og: 'zh_TW', home: ''},
  en: {name: 'English', og: 'en_US', home: 'en/'}
};
const FALLBACK = 'en'; // shown by search engines to readers of any other language

const clean = path => (path || '').replace(/index\.html$/, '');
const pagesOf = site => [...site.posts.toArray(), ...site.pages.toArray()];
const isHome = page => !!page.__index && page.current === 1;
const pairOf = page => (isHome(page) ? 'home' : page.pair);

function translations(site, page) {
  const pair = pairOf(page);
  if (!pair) return [];
  const list = pagesOf(site).filter(p => p.pair === pair).map(p => ({locale: p.locale || 'zh-TW', path: clean(p.path)}));
  if (pair === 'home') list.push({locale: 'zh-TW', path: ''});
  const order = Object.keys(LOCALES);
  return list.length > 1 ? list.sort((a, b) => order.indexOf(a.locale) - order.indexOf(b.locale)) : [];
}

const absolute = path => hexo.config.url.replace(/\/$/, '') + hexo.config.root + encodeURI(path);
const helper = hexo.extend.helper;

// Archive, tag and category pages only have English labels; posts and the home page are Chinese unless they say otherwise.
helper.register('locale_of', function () {
  const p = this.page;
  return p.locale || (p.__index || p.__post ? 'zh-TW' : 'en');
});
// Pages shared by both languages keep pointing to the main home page.
helper.register('locale_home', function () { return hexo.config.root + (this.page.path.startsWith('en/') ? LOCALES.en.home : ''); });
helper.register('og_locale', function () { return LOCALES[this.locale_of()].og; });
helper.register('page_url', function () { return absolute(clean(this.page.path)); });
helper.register('other_languages', function () {
  const now = this.locale_of();
  return translations(this.site, this.page).filter(t => t.locale !== now)
    .map(t => ({locale: t.locale, name: LOCALES[t.locale].name, href: hexo.config.root + t.path}));
});
helper.register('hreflang_links', function () {
  const list = translations(this.site, this.page);
  if (!list.length) return '';
  const fallback = list.find(t => t.locale === FALLBACK) || list[0];
  return [...list.map(t => [t.locale, t.path]), ['x-default', fallback.path]]
    .map(([lang, path]) => `<link rel="alternate" hreflang="${lang}" href="${absolute(path)}">`).join('\n    ');
});
helper.register('articles_in', function (locale) {
  return this.site.pages.toArray().filter(p => p.layout === 'post' && p.locale === locale).sort((a, b) => b.date - a.date);
});
helper.register('json_ld', function () {
  const p = this.page, person = {'@type': 'Person', name: hexo.config.author, url: absolute('about/')};
  const rawImg = p['header-img'] || hexo.config['header-img'];
  const img = rawImg ? (/^https?:\/\//.test(rawImg) ? rawImg : absolute(rawImg.replace(/^\//, ''))) : undefined;
  const data = p.__post
    ? {'@type': 'BlogPosting', headline: p.title, description: p.description, image: img, datePublished: p.date.format('YYYY-MM-DD'), dateModified: (p.updated || p.date).format('YYYY-MM-DD'), inLanguage: this.locale_of(), mainEntityOfPage: this.page_url(), author: person}
    : {'@type': 'WebSite', name: hexo.config.title, url: absolute(LOCALES[this.locale_of()].home), inLanguage: this.locale_of(), author: person};
  return JSON.stringify({'@context': 'https://schema.org', ...data}).replace(/</g, '\\u003c');
});

// A translated article is a page, not a post, so it stays out of the Chinese lists. Give it the look and the tags of its original.
hexo.extend.filter.register('template_locals', locals => {
  const p = locals.page;
  if (p.layout === 'post' && p.pair && !p.__post) {
    const original = locals.site.posts.toArray().find(o => o.pair === p.pair);
    p.__post = true;
    p.tags = original ? original.tags : [];
    p.categories = original ? original.categories : [];
  }
  return locals;
});

// One sitemap with every language. Two installed plugins both register "sitemap", so which one ran was random; this replaces them.
hexo.extend.generator.register('sitemap', site => {
  const links = page => {
    const list = translations(site, page);
    if (!list.length) return '';
    const fallback = list.find(t => t.locale === FALLBACK) || list[0];
    return [...list.map(t => [t.locale, t.path]), ['x-default', fallback.path]]
      .map(([lang, path]) => `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${absolute(path)}"/>`).join('');
  };
  const url = (path, page, date) => `  <url>\n    <loc>${absolute(path)}</loc>${date ? `\n    <lastmod>${date}</lastmod>` : ''}${links(page)}\n  </url>`;
  const list = [url('', {pair: 'home'}), ...pagesOf(site).filter(p => p.layout !== '404' && p.sitemap !== false && /(\.html|\/)$/.test(p.path))
    .map(p => url(clean(p.path), p, p.layout === 'post' ? p.date.format('YYYY-MM-DD') : ''))];
  return {path: 'sitemap.xml', data: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${list.join('\n')}\n</urlset>\n`};
});
