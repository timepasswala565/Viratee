import { FormEvent, useRef, useState } from 'react';
import {
  ArrowRight,
  Cookie,
  Croissant,
  Droplets,
  Leaf,
  Moon,
  X,
} from 'lucide-react';
import {
  BEST_SELLERS,
  EDITORIAL_IMAGES,
  FEATURED_CATEGORIES,
  JOURNAL_ARTICLES,
} from '../data/catalog';
import { FilterCategory, JournalArticle, Product } from '../types';
import { CategoryIcon } from '../components/CategoryIcon';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  wishlistIds: string[];
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onOpenMenu: (category?: FilterCategory) => void;
  onOpenArticle: (article: JournalArticle) => void;
  subscribedEmail: string | null;
  onSubscribe: (email: string) => void;
}

export function HomePage({
  wishlistIds,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
  onOpenMenu,
  onOpenArticle,
  subscribedEmail,
  onSubscribe,
}: HomePageProps) {
  const [inlineCategory, setInlineCategory] = useState<FilterCategory>('All');
  const [emailInput, setEmailInput] = useState('');
  const cakeStageRef = useRef<HTMLDivElement>(null);
  const bestSellersRef = useRef<HTMLElement>(null);

  const visibleProducts =
    inlineCategory === 'All'
      ? BEST_SELLERS
      : BEST_SELLERS.filter((p) => p.category === inlineCategory);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const stage = cakeStageRef.current;
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };

  const handleHeroMouseLeave = () => {
    if (cakeStageRef.current) {
      cakeStageRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
    }
  };

  const handleCategoryClick = (category: FilterCategory) => {
    setInlineCategory(category);
    bestSellersRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    if (!trimmed) return;
    onSubscribe(trimmed);
    setEmailInput('');
  };

  return (
    <main id="top" className="flex-1">
      {/* A. HERO SECTION — 3D Floating Cake & Editorial Cream-in-Burgundy Stage */}
      <section
        id="hero-stage"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="bg-deep-burgundy pt-4 pb-12 sm:pt-6 sm:pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[24px] bg-warm-cream text-chocolate-brown p-6 sm:p-10 lg:p-14 shadow-xl overflow-hidden border border-soft-beige">
            {/* Oversized Editorial Background Typography */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute inset-x-0 top-6 lg:top-8 flex flex-col items-center justify-center opacity-[0.08]"
            >
              <span className="font-display font-extrabold text-[44px] sm:text-[64px] lg:text-[72px] text-deep-burgundy tracking-tight leading-none uppercase">
                INDULGE
              </span>
              <span className="font-display font-extrabold text-[44px] sm:text-[64px] lg:text-[72px] text-cherry-red tracking-tight leading-none uppercase mt-2">
                CHOCOLATE
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
              {/* Left Editorial Copy */}
              <div className="lg:col-span-6 flex flex-col items-start gap-6">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-primary-container text-light-on-primary-container">
                  <span className="w-2 h-2 rounded-full bg-cherry-red" aria-hidden="true" />
                  <span className="text-[12px] font-semibold uppercase tracking-wider">
                    Small-Batch Artisan Patisserie
                  </span>
                </div>

                <h1 className="font-display font-extrabold text-[38px] sm:text-[54px] lg:text-[68px] leading-[1.06] tracking-[-0.02em] text-chocolate-brown text-balance">
                  Life Is Better With A Little Cake.
                </h1>

                <p className="font-body text-[18px] leading-[1.55] text-light-on-surface-variant max-w-prose text-pretty">
                  Handcrafted desserts, unforgettable flavours, and moments worth celebrating. Baked
                  fresh each morning with single-origin Belgian couverture and warm patisserie soul.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenMenu('All')}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-7 py-3.5 text-[15px] font-semibold shadow-sm transition-all duration-200 hover:bg-light-secondary hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore Our Menu</span>
                    <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                  </button>

                  <a
                    href="#our-story"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-light-tertiary bg-transparent text-light-tertiary px-7 py-3.5 text-[15px] font-semibold transition-colors duration-200 hover:bg-light-tertiary hover:text-light-on-tertiary whitespace-nowrap"
                  >
                    <span>Discover Our Story</span>
                  </a>
                </div>

                {/* Handwritten vintage seal detail */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <span className="font-script text-[24px] text-cherry-red leading-none">
                    Freshly frosted &amp; handcrafted daily
                  </span>
                  <span className="hidden sm:inline-block h-px w-12 bg-light-outline-variant" aria-hidden="true" />
                  <span className="text-[12px] font-semibold text-light-on-surface-variant tracking-[0.3px]">
                    100% Pure Butter
                  </span>
                </div>
              </div>

              {/* Right 3D Floating Cake & Ingredient Pills */}
              <div className="lg:col-span-6 relative flex flex-col items-center justify-center hero-perspective">
                <div
                  ref={cakeStageRef}
                  className="cake-3d-stage relative w-full max-w-md aspect-square flex items-center justify-center"
                >
                  {/* Floating Chocolate Shard Top-Left */}
                  <div
                    className="hidden sm:flex absolute -top-2 left-4 z-20 w-14 h-14 rounded-full bg-chocolate-brown text-warm-cream items-center justify-center shadow-lg animate-float-reverse"
                    aria-hidden="true"
                  >
                    <Cookie className="w-6 h-6" />
                  </div>

                  {/* Floating Raspberry Accent Top-Right */}
                  <div
                    className="hidden sm:flex absolute top-6 -right-2 z-20 px-3.5 py-1.5 rounded-full bg-cherry-red text-on-cherry-red items-center gap-1.5 shadow-md animate-float-slow"
                    aria-hidden="true"
                  >
                    <span className="w-2.5 h-2.5 rounded-full bg-warm-cream" />
                    <span className="font-script text-[20px] leading-none">fresh berries</span>
                  </div>

                  {/* Main 3D Floating Cake Image */}
                  <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-soft-beige/40 p-4 flex items-center justify-center animate-float-slow">
                    <SafeImage
                      src={EDITORIAL_IMAGES.heroCake}
                      alt="Floating dark chocolate ganache cake topped with fresh raspberries and chocolate curls"
                      fallbackLabel="Belgian Chocolate Ganache Cake"
                      className="w-full h-full object-cover rounded-[24px] shadow-2xl border-4 border-pure-white"
                    />
                  </div>

                  {/* Soft Floor Shadow beneath floating cake */}
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-3 w-56 h-6 rounded-full bg-chocolate-brown/20 blur-md"
                  />
                </div>

                {/* Tasting Note Ingredient Pills */}
                <div className="flex flex-wrap items-center justify-center gap-2.5 mt-6">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-chocolate-brown text-warm-cream text-[12px] font-semibold">
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                    70% Dark Chocolate
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cherry-red text-on-cherry-red text-[12px] font-semibold">
                    <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                    Fresh Raspberry
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-soft-beige text-chocolate-brown text-[12px] font-semibold">
                    <Croissant className="w-3.5 h-3.5" aria-hidden="true" />
                    Cocoa Sponge
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-deep-burgundy text-on-deep-burgundy text-[12px] font-semibold">
                    <Droplets className="w-3.5 h-3.5" aria-hidden="true" />
                    Berry Compote
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. FEATURED CATEGORIES (12 Interactive Cards) */}
      <section id="categories" className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-warm-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-script text-[24px] text-cherry-red">Curated by the oven</span>
              <h2 className="font-headline font-bold text-[32px] md:text-[40px] leading-tight text-chocolate-brown mt-1">
                Featured Categories
              </h2>
            </div>
            <p className="font-body text-[16px] text-light-on-surface-variant max-w-md">
              Explore twelve artisanal collections crafted for everyday cravings and milestone celebrations.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {FEATURED_CATEGORIES.map((cat) => {
              const isSelected = inlineCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`group flex flex-col items-center text-center gap-3 rounded-[16px] border p-4 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 cursor-pointer ${
                    isSelected
                      ? 'bg-deep-burgundy border-deep-burgundy text-warm-cream shadow-md'
                      : 'bg-pure-white border-light-outline-variant text-chocolate-brown hover:border-deep-burgundy'
                  }`}
                >
                  <span
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-warm-cream text-deep-burgundy'
                        : 'bg-light-surface-container text-deep-burgundy group-hover:bg-deep-burgundy group-hover:text-pure-white'
                    }`}
                  >
                    <CategoryIcon name={cat.iconName} className="w-6 h-6" />
                  </span>
                  <span className="font-headline text-[17px] font-semibold leading-snug">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* C. BEST SELLERS (8 Premium Products) */}
      <section
        ref={bestSellersRef}
        id="best-sellers"
        className="py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-light-surface-container-low scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-script text-[24px] text-cherry-red">
                Most loved by our patrons
              </span>
              <h2 className="font-headline font-bold text-[32px] md:text-[40px] leading-tight text-chocolate-brown mt-1">
                Our Best Sellers
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {inlineCategory !== 'All' && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-deep-burgundy text-on-deep-burgundy text-[13px] font-semibold">
                  <span>{inlineCategory}</span>
                  <button
                    type="button"
                    onClick={() => setInlineCategory('All')}
                    aria-label="Clear category filter"
                    className="hover:text-soft-beige cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </span>
              )}
              <span className="font-body text-[14px] text-light-on-surface-variant tabular-nums">
                Showing {visibleProducts.length} signature{' '}
                {visibleProducts.length === 1 ? 'creation' : 'creations'}
              </span>
              <button
                type="button"
                onClick={() => onOpenMenu(inlineCategory)}
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-deep-burgundy hover:text-cherry-red transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View Full Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {visibleProducts.length === 0 ? (
            <div className="text-center py-12 px-6 bg-pure-white rounded-[16px] border border-light-outline-variant flex flex-col items-center gap-3">
              <p className="font-headline text-[22px] font-semibold text-chocolate-brown">
                More {inlineCategory} await in our full catalogue
              </p>
              <p className="font-body text-[15px] text-light-on-surface-variant max-w-md">
                Explore our complete 24-item patisserie menu to view every creation in {inlineCategory}.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenMenu(inlineCategory)}
                  className="rounded-full bg-deep-burgundy text-on-deep-burgundy px-6 py-2.5 text-[15px] font-semibold hover:bg-cherry-red transition-colors cursor-pointer"
                >
                  Open {inlineCategory} in Menu
                </button>
                <button
                  type="button"
                  onClick={() => setInlineCategory('All')}
                  className="rounded-full border border-light-outline-variant text-chocolate-brown px-5 py-2.5 text-[15px] font-semibold hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  Show All Best Sellers
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWished={wishlistIds.includes(product.id)}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={onQuickView}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* D. BRAND STORY SECTION */}
      <section
        id="our-story"
        className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8 bg-soft-beige text-chocolate-brown scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="relative rounded-[24px] overflow-hidden shadow-lg border-4 border-pure-white">
              <SafeImage
                src={EDITORIAL_IMAGES.storyKitchen}
                alt="Pastry chef dusting cocoa powder over handcrafted chocolate cakes in the Crumb & Co. kitchen"
                fallbackLabel="The Crumb & Co. Kitchen"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <span className="font-script text-[24px] text-deep-burgundy">
              Our Craft &amp; Heritage
            </span>
            <h2 className="font-headline font-bold text-[32px] md:text-[40px] leading-tight text-chocolate-brown text-balance">
              Baked With Love. Made To Be Remembered.
            </h2>
            <p className="font-body text-[18px] leading-relaxed text-chocolate-brown/90 max-w-prose text-pretty">
              Born from a love for unhurried mornings and rich cocoa aromas, Crumb &amp; Co. pairs
              timeless vintage patisserie techniques with bold modern flavours. Every sponge,
              ganache, and caramel is whisked in small batches using pure cultured butter,
              Madagascar vanilla, and 70% single-origin dark chocolate.
            </p>
            <p className="font-body text-[16px] leading-relaxed text-light-on-surface-variant max-w-prose text-pretty">
              Whether it is a late-night study treat, a family Sunday table, or a grand celebration
              centerpiece, we believe every bite should feel personal.
            </p>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href="#signature"
                className="inline-flex items-center gap-2 rounded-full bg-chocolate-brown text-warm-cream px-6 py-3 text-[15px] font-semibold hover:bg-deep-burgundy transition-colors whitespace-nowrap"
              >
                Read Our Story
              </a>
              <span className="font-script text-[24px] text-deep-burgundy">
                — Chef Aarav &amp; Team
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* E. SPECIAL SIGNATURE SECTION — The Signature Collection */}
      <section
        id="signature"
        className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8 bg-chocolate-brown text-warm-cream scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14">
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start gap-5">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-cherry-red text-on-cherry-red text-[12px] font-semibold uppercase tracking-wider">
              Limited Edition Patisserie
            </span>
            <h2 className="font-display font-bold text-[36px] md:text-[54px] leading-[1.08] text-warm-cream text-balance">
              The Signature Collection
            </h2>
            <p className="font-body text-[18px] leading-relaxed text-soft-beige max-w-prose text-pretty">
              Mirror-glazed entremets, ruby berry compotes, and gold-leaf chocolate sculptures
              crafted for unforgettable evenings and milestone gifting.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md pt-2">
              <button
                type="button"
                onClick={() => onOpenMenu('Cakes')}
                className="text-left rounded-[12px] bg-warm-cream/10 p-4 border border-soft-beige/20 hover:bg-warm-cream/15 transition-colors cursor-pointer"
              >
                <span className="font-headline text-[18px] font-semibold text-warm-cream block">
                  Ruby Noir Entremet
                </span>
                <span className="font-body text-[14px] text-soft-beige tabular-nums">
                  From ₹1,650
                </span>
              </button>
              <button
                type="button"
                onClick={() => onOpenMenu('Chocolates')}
                className="text-left rounded-[12px] bg-warm-cream/10 p-4 border border-soft-beige/20 hover:bg-warm-cream/15 transition-colors cursor-pointer"
              >
                <span className="font-headline text-[18px] font-semibold text-warm-cream block">
                  Grand Truffle Box
                </span>
                <span className="font-body text-[14px] text-soft-beige tabular-nums">
                  From ₹890
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onOpenMenu('All')}
              className="inline-flex items-center gap-2 rounded-full bg-warm-cream text-chocolate-brown px-7 py-3.5 text-[15px] font-semibold hover:bg-soft-beige transition-colors mt-2 cursor-pointer whitespace-nowrap"
            >
              <span>Discover The Collection</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative rounded-[24px] overflow-hidden shadow-2xl border border-soft-beige/30">
              <SafeImage
                src={EDITORIAL_IMAGES.signatureEntremet}
                alt="Mirror-glazed deep burgundy berry and dark chocolate entremet dessert garnished with fresh raspberries"
                fallbackLabel="Ruby Noir Signature Entremet"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* F. BLOGS PREVIEW (3 Editorial Cards) */}
      <section
        id="blogs"
        className="py-14 lg:py-20 px-4 sm:px-6 lg:px-8 bg-warm-cream scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-script text-[24px] text-cherry-red">
                Notes from the pastry kitchen
              </span>
              <h2 className="font-headline font-bold text-[32px] md:text-[40px] leading-tight text-chocolate-brown mt-1">
                The Crumb &amp; Co. Journal
              </h2>
            </div>
            <a
              href={`/blog/${JOURNAL_ARTICLES[0].slug}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onOpenArticle(JOURNAL_ARTICLES[0]);
              }}
              className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-deep-burgundy hover:text-cherry-red transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Read Featured Story</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {JOURNAL_ARTICLES.map((article) => {
              const articleHref = `/blog/${article.slug}`;
              const handleArticleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onOpenArticle(article);
              };

              return (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between rounded-[16px] bg-pure-white border border-light-outline-variant overflow-hidden shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <a
                      href={articleHref}
                      onClick={handleArticleClick}
                      className="aspect-video w-full overflow-hidden bg-light-surface-container block cursor-pointer"
                    >
                      <SafeImage
                        src={article.image}
                        alt={article.imageAlt}
                        fallbackLabel={article.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </a>
                    <div className="p-6 flex flex-col gap-2.5">
                      <span className="text-[12px] font-semibold uppercase tracking-[0.4px] text-deep-burgundy">
                        {article.category} ·{' '}
                        <time dateTime={`${article.isoDate}T09:00:00+05:30`}>{article.date}</time>
                      </span>
                      <h3 className="font-headline text-[22px] font-semibold text-chocolate-brown leading-snug">
                        <a
                          href={articleHref}
                          onClick={handleArticleClick}
                          className="text-left hover:text-deep-burgundy transition-colors cursor-pointer"
                        >
                          {article.title}
                        </a>
                      </h3>
                      <p className="font-body text-[16px] leading-relaxed text-light-on-surface-variant">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <a
                      href={articleHref}
                      onClick={handleArticleClick}
                      className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-deep-burgundy hover:text-cherry-red transition-colors cursor-pointer"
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

      {/* G. NEWSLETTER SECTION */}
      <section
        id="newsletter"
        className="py-14 px-4 sm:px-6 lg:px-8 bg-deep-burgundy text-on-deep-burgundy scroll-mt-20"
      >
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5">
          <span className="font-script text-[24px] text-soft-beige">
            Sweet notes, never spam
          </span>
          <h2 className="font-headline font-bold text-[32px] md:text-[40px] leading-tight text-warm-cream text-balance">
            A Little Treat For Your Inbox.
          </h2>
          <p className="font-body text-[16px] leading-relaxed text-soft-beige max-w-lg">
            Join our pastry club for seasonal menu previews, weekend bake-box drops, and baking tips
            straight from our ovens.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="w-full max-w-md flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-2"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Enter your email address"
              className="flex-1 rounded-full border border-soft-beige/40 bg-warm-cream px-5 py-3 text-[16px] text-chocolate-brown placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-soft-beige"
            />
            <button
              type="submit"
              className="rounded-full bg-cherry-red text-on-cherry-red px-7 py-3 text-[15px] font-semibold hover:bg-warm-cream hover:text-deep-burgundy transition-colors shadow-sm cursor-pointer whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>

          {subscribedEmail && (
            <p
              role="status"
              className="font-body text-[14px] text-warm-cream bg-chocolate-brown/50 px-4 py-2 rounded-full"
            >
              Welcome to the Crumb &amp; Co. Pastry Club! ({subscribedEmail})
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
