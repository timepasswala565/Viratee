import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import {
  CATALOGUE,
  FEATURED_PICKS,
  MENU_FILTER_CATEGORIES,
} from '../data/catalog';
import { FilterCategory, Product, SortOption } from '../types';
import { formatINR } from '../utils/format';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

interface MenuPageProps {
  initialCategory: FilterCategory;
  focusSearchTrigger: number;
  wishlistIds: string[];
  onGoHome: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

export function MenuPage({
  initialCategory,
  focusSearchTrigger,
  wishlistIds,
  onGoHome,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>(initialCategory);
  const [egglessOnly, setEgglessOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (focusSearchTrigger > 0) {
      searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => searchInputRef.current?.focus(), 200);
    }
  }, [focusSearchTrigger]);

  const filteredProducts = useMemo(() => {
    let items = [...CATALOGUE];
    if (activeCategory !== 'All') {
      items = items.filter((p) => p.category === activeCategory);
    }
    if (egglessOnly) {
      items = items.filter((p) => p.eggless);
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === 'price-asc') {
      items.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      items.sort((a, b) => b.price - a.price);
    } else {
      items.sort((a, b) => b.popularity - a.popularity);
    }
    return items;
  }, [activeCategory, egglessOnly, searchQuery, sortBy]);

  const hasActiveFilters =
    activeCategory !== 'All' || egglessOnly || searchQuery.trim().length > 0;

  const clearFilters = () => {
    setActiveCategory('All');
    setEgglessOnly(false);
    setSearchQuery('');
    setSortBy('popular');
  };

  return (
    <main id="catalogue" className="flex-1">
      {/* EDITORIAL MENU HEADER */}
      <section className="bg-deep-burgundy pt-4 pb-10 sm:pt-6 sm:pb-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative rounded-[24px] bg-warm-cream text-chocolate-brown p-6 sm:p-10 lg:p-12 shadow-xl border border-soft-beige overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="flex flex-col items-start gap-3 max-w-2xl">
                <nav
                  aria-label="Breadcrumb"
                  className="flex items-center gap-2 text-[13px] font-semibold text-light-on-surface-variant"
                >
                  <button
                    type="button"
                    onClick={onGoHome}
                    className="hover:text-deep-burgundy transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                  <span aria-hidden="true">/</span>
                  <span className="text-deep-burgundy">Menu &amp; Catalogue</span>
                </nav>
                <span className="font-script text-[24px] text-cherry-red">
                  Freshly baked every morning
                </span>
                <h1 className="font-display font-bold text-[36px] md:text-[54px] leading-[1.08] text-chocolate-brown text-balance">
                  The Patisserie Catalogue
                </h1>
                <p className="font-body text-[18px] leading-relaxed text-light-on-surface-variant text-pretty">
                  Browse 24 handcrafted cakes, brownies, cheesecakes, pastries, and festive
                  hampers—made in small batches with pure butter and Belgian couverture.
                </p>
              </div>
              <div className="flex items-center gap-3 bg-pure-white px-5 py-3.5 rounded-[16px] border border-light-outline-variant shadow-sm shrink-0">
                <span className="w-3 h-3 rounded-full bg-success inline-block shrink-0" aria-hidden="true" />
                <span className="text-[15px] font-semibold text-chocolate-brown whitespace-nowrap">
                  Eggless Options Marked
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CHEF'S PICKS STRIP */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-soft-beige/50 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <span className="font-script text-[24px] text-deep-burgundy">
              This week&apos;s highlights
            </span>
            <h2 className="font-headline text-[28px] font-semibold text-chocolate-brown">
              Featured Creations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FEATURED_PICKS.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 bg-pure-white rounded-[16px] p-3.5 border border-light-outline-variant shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => onQuickView(item)}
                  className="w-20 h-20 rounded-[12px] overflow-hidden shrink-0 cursor-pointer"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <span className="text-[12px] font-semibold text-cherry-red uppercase tracking-[0.3px] block">
                    {item.featuredLabel || item.category}
                  </span>
                  <h3 className="font-headline text-[18px] font-semibold text-chocolate-brown truncate">
                    <button
                      type="button"
                      onClick={() => onQuickView(item)}
                      className="hover:text-deep-burgundy transition-colors truncate block max-w-full text-left cursor-pointer"
                    >
                      {item.name}
                    </button>
                  </h3>
                  <span className="font-body text-[16px] font-semibold text-deep-burgundy tabular-nums">
                    {formatINR(item.price)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(item)}
                  aria-label={`Add ${item.name} to cart`}
                  className="w-10 h-10 rounded-full bg-deep-burgundy text-on-deep-burgundy flex items-center justify-center hover:bg-cherry-red transition-colors shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEARCH, FILTERS, SORT & PRODUCT GRID */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-warm-cream">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          {/* Controls Row: Search, Dietary Toggle, Sort */}
          <div className="bg-pure-white rounded-[24px] p-5 border border-light-outline-variant shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search
                aria-hidden="true"
                className="w-[18px] h-[18px] absolute left-4 top-1/2 -translate-y-1/2 text-light-on-surface-variant"
              />
              <label htmlFor="menu-search" className="sr-only">
                Search menu products
              </label>
              <input
                ref={searchInputRef}
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cakes, brownies, croissants, hampers..."
                className="w-full rounded-full border border-light-outline bg-light-surface-container-low pl-11 pr-4 py-2.5 text-[16px] text-chocolate-brown placeholder:text-light-on-surface-variant focus:outline-none focus:border-deep-burgundy focus:ring-1 focus:ring-deep-burgundy"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                aria-pressed={egglessOnly}
                onClick={() => setEgglessOnly((prev) => !prev)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[15px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  egglessOnly
                    ? 'border-success bg-success text-on-success'
                    : 'border-light-outline-variant bg-light-surface-container-low text-chocolate-brown hover:border-success'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full inline-block ${
                    egglessOnly ? 'bg-warm-cream' : 'bg-success'
                  }`}
                  aria-hidden="true"
                />
                <span>Eggless Only</span>
              </button>

              <div className="flex items-center gap-2">
                <label
                  htmlFor="sort-select"
                  className="text-[13px] font-semibold text-light-on-surface-variant whitespace-nowrap"
                >
                  Sort by
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-full border border-light-outline bg-light-surface-container-low px-4 py-2.5 text-[14px] font-semibold text-chocolate-brown focus:outline-none focus:border-deep-burgundy focus:ring-1 focus:ring-deep-burgundy cursor-pointer"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* 13 Category Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter by category"
          >
            {MENU_FILTER_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const label =
                category === 'All' ? `All (${CATALOGUE.length})` : category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-[15px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-deep-burgundy text-on-deep-burgundy'
                      : 'bg-pure-white text-chocolate-brown border border-light-outline-variant hover:border-deep-burgundy'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Results Summary */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-body text-[16px] text-light-on-surface-variant tabular-nums">
              Showing {filteredProducts.length} of {CATALOGUE.length} creations
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-deep-burgundy hover:text-cherry-red transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Clear all filters</span>
              </button>
            )}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-14 px-6 bg-pure-white rounded-[24px] border border-light-outline-variant flex flex-col items-center gap-3">
              <p className="font-headline text-[24px] font-semibold text-chocolate-brown">
                No desserts matched those filters
              </p>
              <p className="font-body text-[16px] text-light-on-surface-variant">
                Try clearing your search or switching back to All categories.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-1 rounded-full bg-deep-burgundy text-on-deep-burgundy px-6 py-2.5 text-[15px] font-semibold hover:bg-cherry-red transition-colors cursor-pointer"
              >
                Show All 24 Creations
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {filteredProducts.map((product) => (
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
    </main>
  );
}
