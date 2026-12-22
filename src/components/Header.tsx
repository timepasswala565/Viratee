import { useState } from 'react';
import { Cake, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { PageView } from '../types';

interface HeaderProps {
  currentPage: PageView;
  cartCount: number;
  wishlistCount: number;
  onNavigate: (page: PageView, sectionId?: string) => void;
  onOpenSearch: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
}

export function Header({
  currentPage,
  cartCount,
  wishlistCount,
  onNavigate,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-deep-burgundy text-on-deep-burgundy border-b border-soft-beige/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home', 'top')}
          className="flex items-center gap-3 group text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-cream rounded-md shrink-0 cursor-pointer"
        >
          <span className="w-10 h-10 rounded-full bg-warm-cream text-deep-burgundy flex items-center justify-center shadow-sm transition-transform duration-200 group-hover:scale-105 shrink-0">
            <Cake className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="flex flex-col">
            <span className="font-headline text-[22px] tracking-tight text-warm-cream leading-none whitespace-nowrap font-semibold">
              Crumb &amp; Co.
            </span>
            <span className="hidden sm:block font-script text-[15px] text-soft-beige leading-none mt-0.5 whitespace-nowrap">
              A Little Sweetness. A Lot of Love.
            </span>
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() => handleNav('home', 'top')}
            className={`nav-link-underline text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              currentPage === 'home' ? 'is-active text-warm-cream' : 'text-soft-beige hover:text-warm-cream'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('menu')}
            className={`nav-link-underline text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              currentPage === 'menu' ? 'is-active text-warm-cream' : 'text-soft-beige hover:text-warm-cream'
            }`}
          >
            Menu
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'our-story')}
            className="nav-link-underline text-[15px] font-semibold text-soft-beige hover:text-warm-cream transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'blogs')}
            className={`nav-link-underline text-[15px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              currentPage === 'blog' ? 'is-active text-warm-cream' : 'text-soft-beige hover:text-warm-cream'
            }`}
          >
            Blogs
          </button>
          <button
            type="button"
            onClick={() => handleNav(currentPage, 'contact-footer')}
            className="nav-link-underline text-[15px] font-semibold text-soft-beige hover:text-warm-cream transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>
        </nav>

        {/* Action Icons: Search, Wishlist, Cart, Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search desserts"
            className="inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-warm-cream/10 text-warm-cream hover:bg-warm-cream hover:text-deep-burgundy transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-cream"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="View wishlist"
            className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-warm-cream/10 text-warm-cream hover:bg-warm-cream hover:text-deep-burgundy transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-cream"
          >
            <Heart className="w-[18px] h-[18px]" aria-hidden="true" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-cherry-red text-on-cherry-red text-xs font-semibold tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-warm-cream text-deep-burgundy hover:bg-soft-beige transition-colors duration-200 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-cream"
          >
            <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1 rounded-full bg-cherry-red text-on-cherry-red text-xs font-semibold tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close mobile navigation' : 'Open mobile navigation'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-warm-cream/10 text-warm-cream hover:bg-warm-cream hover:text-deep-burgundy transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-chocolate-brown text-warm-cream border-t border-soft-beige/20 px-6 py-5">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNav('home', 'top')}
              className={`text-left text-[16px] font-semibold py-1.5 cursor-pointer ${
                currentPage === 'home' ? 'text-warm-cream' : 'text-soft-beige'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('menu')}
              className={`text-left text-[16px] font-semibold py-1.5 cursor-pointer ${
                currentPage === 'menu' ? 'text-warm-cream' : 'text-soft-beige'
              }`}
            >
              Menu &amp; Catalogue
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'our-story')}
              className="text-left text-[16px] font-semibold text-soft-beige py-1.5 cursor-pointer"
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'blogs')}
              className="text-left text-[16px] font-semibold text-soft-beige py-1.5 cursor-pointer"
            >
              Blogs
            </button>
            <button
              type="button"
              onClick={() => handleNav(currentPage, 'contact-footer')}
              className="text-left text-[16px] font-semibold text-soft-beige py-1.5 cursor-pointer"
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
