import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE } from '../data/site';

interface SeoProps {
  title: string;
  description: string;
  image?: string;
  /** Extra JSON-LD objects for this page (FAQPage, BreadcrumbList, …) */
  jsonLd?: object | object[];
  noindex?: boolean;
}

/** Create-or-update a <meta>/<link> tag in <head> so pages never produce duplicates */
function upsert(tag: 'meta' | 'link', key: 'name' | 'property' | 'rel', keyVal: string, attr: 'content' | 'href', value: string) {
  let el = document.head.querySelector<HTMLElement>(`${tag}[${key}="${keyVal}"]`);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(key, keyVal);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/**
 * Per-page SEO: updates the title, description, canonical URL and social tags that
 * index.html ships with, and adds page-specific structured data.
 */
export function Seo({ title, description, image = '/og-image.jpg', jsonLd, noindex }: SeoProps) {
  const { pathname } = useLocation();
  const url = `${SITE.url}${pathname === '/' ? '/' : pathname}`;
  const fullTitle = title.includes(SITE.shortName) ? title : `${title} | ${SITE.name}`;
  const absImage = image.startsWith('http') ? image : `${SITE.url}${image}`;
  const blocks = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  useEffect(() => {
    document.title = fullTitle;
    upsert('meta', 'name', 'description', 'content', description);
    upsert('link', 'rel', 'canonical', 'href', url);
    upsert('meta', 'name', 'robots', 'content', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    upsert('meta', 'property', 'og:title', 'content', fullTitle);
    upsert('meta', 'property', 'og:description', 'content', description);
    upsert('meta', 'property', 'og:url', 'content', url);
    upsert('meta', 'property', 'og:image', 'content', absImage);
    upsert('meta', 'name', 'twitter:title', 'content', fullTitle);
    upsert('meta', 'name', 'twitter:description', 'content', description);
    upsert('meta', 'name', 'twitter:image', 'content', absImage);
  }, [fullTitle, description, url, absImage, noindex]);

  return (
    <>
      {blocks.map((b, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(b) }} />
      ))}
    </>
  );
}

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE.url}${it.path}`,
  })),
});
