import { JournalArticle } from '../types';

function setMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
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
  type?: 'website' | 'article';
  image?: string;
  keywords?: string[];
  jsonLd: Record<string, unknown>;
}): void {
  const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
  document.title = options.title;

  setMetaTag('name', 'description', options.description);
  setMetaTag('property', 'og:title', options.title);
  setMetaTag('property', 'og:description', options.description);
  setMetaTag('property', 'og:type', options.type ?? 'website');
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', 'Crumb & Co.');
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', options.title);
  setMetaTag('name', 'twitter:description', options.description);

  if (options.image) {
    setMetaTag('property', 'og:image', options.image);
    setMetaTag('name', 'twitter:image', options.image);
  }

  if (options.keywords && options.keywords.length > 0) {
    setMetaTag('name', 'keywords', options.keywords.join(', '));
  }

  setCanonicalLink(canonicalUrl);
  setJsonLd(options.jsonLd);
}

export function applyHomeSEO(): void {
  const origin = window.location.origin;
  applyPageSEO({
    title: 'Crumb & Co. — Artisan Bakery & Handcrafted Desserts',
    description:
      'Discover Crumb & Co., an artisan bakery crafting Belgian chocolate cakes, cheesecakes, fudgy brownies, and celebration desserts.',
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Bakery',
          name: 'Crumb & Co.',
          slogan: 'A Little Sweetness. A Lot of Love.',
          url: `${origin}/`,
          email: 'hello@crumbandco.demo',
        },
        {
          '@type': 'WebSite',
          name: 'Crumb & Co. — The Art of Indulgence',
          url: `${origin}/`,
        },
      ],
    },
  });
}

export function applyMenuSEO(): void {
  const origin = window.location.origin;
  applyPageSEO({
    title: 'Menu & Product Catalogue | Crumb & Co.',
    description:
      'Browse 24 freshly baked Belgian chocolate cakes, cheesecakes, brownies, pastries, cookies, and festive hampers at Crumb & Co.',
    type: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Crumb & Co. Bakery Catalogue',
      url: `${origin}/menu`,
      numberOfItems: 24,
    },
  });
}

export function applyBlogSEO(article: JournalArticle): void {
  const articleUrl = `${window.location.origin}/blog/${article.slug}`;
  applyPageSEO({
    title: article.seoTitle,
    description: article.seoDescription,
    type: 'article',
    image: article.image,
    keywords: article.keywords,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.seoDescription,
      image: [article.image],
      datePublished: article.isoDate,
      dateModified: article.isoDate,
      author: {
        '@type': 'Person',
        name: article.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Crumb & Co.',
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
      articleSection: article.category,
      keywords: article.keywords.join(', '),
    },
  });
}
