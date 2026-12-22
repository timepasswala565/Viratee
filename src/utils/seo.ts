import { EDITORIAL_IMAGES } from '../data/catalog';
import { JournalArticle } from '../types';

const SITE_URL = 'https://viratee-1v5w.vercel.app';
const ORG_ID = `${SITE_URL}/#organization`;
const LOGO_URL = EDITORIAL_IMAGES.heroCake;

function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Crumb & Co.',
    url: `${SITE_URL}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
    },
    description:
      'Artisan bakery crafting Belgian chocolate cakes, cheesecakes, fudgy brownies, pastries, and celebration hampers in Bandra West, Mumbai.',
    email: 'hello@crumbandco.demo',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '14 Willow Bakery Lane, Bandra West',
      addressLocality: 'Mumbai',
      addressRegion: 'MH',
      postalCode: '400050',
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: 'hello@crumbandco.demo',
      areaServed: 'IN',
      availableLanguage: 'English',
    },
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function removeMetaTag(attr: 'name' | 'property', key: string): void {
  const tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (tag) tag.remove();
}

function setCanonicalLink(url: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(data: Record<string, unknown>): void {
  let script = document.getElementById('page-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'page-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyPageSEO(options: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  keywords?: string[];
  publishedTime?: string;
  author?: string;
  section?: string;
  jsonLd: Record<string, unknown>;
}): void {
  const canonicalUrl = `${SITE_URL}${options.path}`;
  const ogImage = options.image || LOGO_URL;

  document.title = options.title;
  setMetaTag('name', 'description', options.description);
  setMetaTag('property', 'og:site_name', 'Crumb & Co.');
  setMetaTag('property', 'og:locale', 'en_IN');
  setMetaTag('property', 'og:title', options.title);
  setMetaTag('property', 'og:description', options.description);
  setMetaTag('property', 'og:type', options.type ?? 'website');
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', ogImage);
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', options.title);
  setMetaTag('name', 'twitter:description', options.description);
  setMetaTag('name', 'twitter:image', ogImage);

  if (options.type === 'article' && options.publishedTime) {
    setMetaTag('property', 'article:published_time', options.publishedTime);
    setMetaTag('property', 'article:modified_time', options.publishedTime);
    if (options.author) setMetaTag('property', 'article:author', options.author);
    if (options.section) setMetaTag('property', 'article:section', options.section);
  } else {
    removeMetaTag('property', 'article:published_time');
    removeMetaTag('property', 'article:modified_time');
    removeMetaTag('property', 'article:author');
    removeMetaTag('property', 'article:section');
  }

  if (options.keywords && options.keywords.length > 0) {
    setMetaTag('name', 'keywords', options.keywords.join(', '));
  }

  setCanonicalLink(canonicalUrl);
  setJsonLd(options.jsonLd);
}

export function applyHomeSEO(): void {
  applyPageSEO({
    title: 'Crumb & Co. — Artisan Bakery & Desserts',
    description:
      'Order handcrafted Belgian chocolate cakes, cheesecakes, fudge brownies, pastries, and celebration hampers baked fresh daily by Crumb & Co.',
    path: '/',
    type: 'website',
    image: LOGO_URL,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationSchema(),
        {
          '@type': 'Bakery',
          name: 'Crumb & Co.',
          url: `${SITE_URL}/`,
          image: LOGO_URL,
          priceRange: '₹₹',
          openingHours: 'Mo-Su 09:00-22:00',
          servesCuisine: 'Bakery, Patisserie, Desserts',
        },
        {
          '@type': 'WebSite',
          name: 'Crumb & Co.',
          url: `${SITE_URL}/`,
          publisher: { '@id': ORG_ID },
        },
      ],
    },
  });
}

export function applyMenuSEO(): void {
  applyPageSEO({
    title: 'Menu & Catalogue | Crumb & Co. Bakery',
    description:
      'Browse 24 freshly baked Belgian chocolate cakes, cheesecakes, fudge brownies, croissants, cookies, and festive gift hampers in INR.',
    path: '/menu',
    type: 'website',
    image: EDITORIAL_IMAGES.signatureEntremet,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationSchema(),
        {
          '@type': 'ItemList',
          name: 'Crumb & Co. Bakery Catalogue',
          url: `${SITE_URL}/menu`,
          numberOfItems: 24,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Menu', item: `${SITE_URL}/menu` },
          ],
        },
      ],
    },
  });
}

export function applyBlogSEO(article: JournalArticle): void {
  const path = `/blog/${article.slug}`;
  const articleUrl = `${SITE_URL}${path}`;
  const wordCount = [...article.body, article.chefTip].join(' ').trim().split(/\s+/).length;

  applyPageSEO({
    title: article.seoTitle,
    description: article.seoDescription,
    path,
    type: 'article',
    image: article.image,
    keywords: article.keywords,
    publishedTime: `${article.isoDate}T09:00:00+05:30`,
    author: article.author,
    section: article.category,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationSchema(),
        {
          '@type': 'Article',
          headline: article.title,
          description: article.seoDescription,
          image: [article.image],
          datePublished: `${article.isoDate}T09:00:00+05:30`,
          dateModified: `${article.isoDate}T09:00:00+05:30`,
          wordCount,
          author: {
            '@type': 'Person',
            name: article.author,
          },
          publisher: { '@id': ORG_ID },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': articleUrl,
          },
          articleSection: article.category,
          keywords: article.keywords.join(', '),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blogs', item: `${SITE_URL}/#blogs` },
            { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
          ],
        },
      ],
    },
  });
}
