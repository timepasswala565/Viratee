import { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/catalog';
import { JournalArticle } from '../types';
import { SafeImage } from '../components/SafeImage';

interface BlogPageProps {
  article: JournalArticle;
  onGoHome: (sectionId?: string) => void;
  onOpenArticle: (article: JournalArticle) => void;
  onOpenMenu: () => void;
}

export function BlogPage({
  article,
  onGoHome,
  onOpenArticle,
  onOpenMenu,
}: BlogPageProps) {
  const relatedArticles = JOURNAL_ARTICLES.filter((a) => a.id !== article.id);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, target: JournalArticle) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenArticle(target);
  };

  return (
    <main className="flex-1">
      {/* Editorial Article Header */}
      <section className="bg-deep-burgundy pt-4 pb-10 sm:pt-6 sm:pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-[24px] bg-warm-cream text-chocolate-brown p-6 sm:p-10 lg:p-12 shadow-xl border border-soft-beige flex flex-col gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-light-on-surface-variant"
            >
              <a
                href="/"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onGoHome('top');
                }}
                className="hover:text-deep-burgundy transition-colors cursor-pointer"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/#blogs"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onGoHome('blogs');
                }}
                className="hover:text-deep-burgundy transition-colors cursor-pointer"
              >
                Blogs
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-deep-burgundy">{article.title}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.4px] text-deep-burgundy pt-1">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={`${article.isoDate}T09:00:00+05:30`}>{article.date}</time>
              <span aria-hidden="true">·</span>
              <span className="text-light-on-surface-variant">{article.readTime}</span>
            </div>

            <h1 className="font-display font-bold text-[34px] sm:text-[46px] lg:text-[52px] leading-[1.08] text-chocolate-brown text-balance">
              {article.title}
            </h1>

            <p className="font-body text-[18px] leading-relaxed text-light-on-surface-variant text-pretty max-w-2xl">
              {article.excerpt}
            </p>

            <span className="font-script text-[24px] text-cherry-red">
              By {article.author}
            </span>
          </div>
        </div>
      </section>

      {/* Featured Image & Full Article Body */}
      <article className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-warm-cream">
        <div className="max-w-4xl mx-auto flex flex-col gap-10">
          <div className="rounded-[24px] overflow-hidden shadow-lg border-4 border-pure-white bg-light-surface-container">
            <SafeImage
              src={article.image}
              alt={article.imageAlt}
              fallbackLabel={article.title}
              className="w-full aspect-[16/9] object-cover"
            />
          </div>

          <div className="bg-pure-white rounded-[24px] border border-light-outline-variant p-6 sm:p-10 lg:p-12 shadow-sm flex flex-col gap-6">
            <div className="flex flex-col gap-5 font-body text-[18px] leading-[1.7] text-chocolate-brown/90">
              {article.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-[16px] bg-soft-beige/60 border border-light-outline-variant p-6 mt-2">
              <h2 className="font-headline text-[20px] font-semibold text-deep-burgundy mb-1.5">
                Baker&apos;s Note
              </h2>
              <p className="font-body text-[16px] leading-relaxed text-chocolate-brown/90">
                {article.chefTip}
              </p>
            </div>

            <div className="pt-6 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onGoHome('blogs')}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-deep-burgundy hover:text-cherry-red transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back to All Stories</span>
              </button>

              <button
                type="button"
                onClick={onOpenMenu}
                className="inline-flex items-center gap-2 rounded-full bg-deep-burgundy text-on-deep-burgundy px-6 py-3 text-[15px] font-semibold hover:bg-cherry-red transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* More Stories from the Journal */}
      <section className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <span className="font-script text-[24px] text-cherry-red">Keep reading</span>
            <h2 className="font-headline font-bold text-[28px] md:text-[34px] text-chocolate-brown mt-0.5">
              More From The Crumb &amp; Co. Journal
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {relatedArticles.map((related) => {
              const href = `/blog/${related.slug}`;
              return (
                <article
                  key={related.id}
                  className="group flex flex-col justify-between rounded-[16px] bg-pure-white border border-light-outline-variant overflow-hidden shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <a
                      href={href}
                      onClick={(e) => handleLinkClick(e, related)}
                      className="aspect-video w-full overflow-hidden bg-light-surface-container block"
                    >
                      <SafeImage
                        src={related.image}
                        alt={related.imageAlt}
                        fallbackLabel={related.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </a>
                    <div className="p-6 flex flex-col gap-2">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.4px] text-deep-burgundy">
                        {related.category} · {related.date}
                      </span>
                      <h3 className="font-headline text-[21px] font-semibold text-chocolate-brown leading-snug">
                        <a
                          href={href}
                          onClick={(e) => handleLinkClick(e, related)}
                          className="hover:text-deep-burgundy transition-colors"
                        >
                          {related.title}
                        </a>
                      </h3>
                      <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
                        {related.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <a
                      href={href}
                      onClick={(e) => handleLinkClick(e, related)}
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-deep-burgundy hover:text-cherry-red transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
