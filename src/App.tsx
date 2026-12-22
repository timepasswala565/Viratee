import { useEffect, useState } from 'react';
import { CATALOGUE, JOURNAL_ARTICLES } from './data/catalog';
import {
  CartItem,
  FilterCategory,
  JournalArticle,
  OrderReceipt,
  PageView,
  Product,
} from './types';
import { loadFromStorage, saveToStorage } from './utils/format';
import { applyBlogSEO, applyHomeSEO, applyMenuSEO } from './utils/seo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { PolicyModal } from './components/PolicyModal';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { BlogPage } from './pages/BlogPage';

const STORAGE_KEYS = {
  cart: 'crumb_co_cart_v1',
  wishlist: 'crumb_co_wishlist_v1',
  newsletter: 'crumb_co_newsletter_v1',
};

interface RouteState {
  page: PageView;
  blogSlug: string | null;
}

function parseCurrentRoute(): RouteState {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash;

  if (path.startsWith('/blog/')) {
    const slug = path.slice('/blog/'.length);
    if (JOURNAL_ARTICLES.some((a) => a.slug === slug)) {
      return { page: 'blog', blogSlug: slug };
    }
  }

  if (path === '/menu' || hash === '#menu') {
    return { page: 'menu', blogSlug: null };
  }

  return { page: 'home', blogSlug: null };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseCurrentRoute());
  const [menuCategory, setMenuCategory] = useState<FilterCategory>('All');
  const [focusSearchTrigger, setFocusSearchTrigger] = useState(0);

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    loadFromStorage<string | null>(STORAGE_KEYS.newsletter, null)
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [policyModal, setPolicyModal] = useState<'privacy' | 'terms' | null>(null);
  const [lastReceipt, setLastReceipt] = useState<OrderReceipt | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const activeArticle: JournalArticle | null =
    route.page === 'blog' && route.blogSlug
      ? JOURNAL_ARTICLES.find((a) => a.slug === route.blogSlug) ?? null
      : null;

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.wishlist, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.newsletter, subscribedEmail);
  }, [subscribedEmail]);

  // Apply per-URL SEO metadata, canonical link, OpenGraph, and JSON-LD schema
  useEffect(() => {
    if (route.page === 'blog' && activeArticle) {
      applyBlogSEO(activeArticle);
    } else if (route.page === 'menu') {
      applyMenuSEO();
    } else {
      applyHomeSEO();
    }
  }, [route.page, activeArticle]);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(parseCurrentRoute());
      if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setWishlistOpen(false);
        setSearchOpen(false);
        setQuickViewProduct(null);
        setPolicyModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (message: string) => {
    setToastMsg(message);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === message ? null : prev));
    }, 2400);
  };

  const handleNavigate = (page: PageView, sectionId?: string) => {
    if (page === 'menu') {
      setRoute({ page: 'menu', blogSlug: null });
      window.history.pushState(null, '', '/menu');
      if (sectionId) {
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const switchingPage = route.page !== 'home';
    setRoute({ page: 'home', blogSlug: null });
    const targetUrl = sectionId && sectionId !== 'top' ? `/#${sectionId}` : '/';
    window.history.pushState(null, '', targetUrl);

    if (sectionId && sectionId !== 'top') {
      setTimeout(
        () => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        },
        switchingPage ? 80 : 0
      );
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenMenu = (category: FilterCategory = 'All') => {
    setMenuCategory(category);
    setRoute({ page: 'menu', blogSlug: null });
    window.history.pushState(null, '', '/menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticle = (article: JournalArticle) => {
    setRoute({ page: 'blog', blogSlug: article.slug });
    window.history.pushState(null, '', `/blog/${article.slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeaderSearch = () => {
    if (route.page === 'menu') {
      setFocusSearchTrigger((n) => n + 1);
    } else {
      setSearchOpen(true);
    }
  };

  const handleAddToCart = (product: Product, qty = 1) => {
    setLastReceipt(null);
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    setWishlistOpen(false);
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleToggleWishlist = (productId: string) => {
    const product = CATALOGUE.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (product) {
        showToast(
          exists
            ? `Removed ${product.name} from favourites`
            : `Saved ${product.name} to favourites`
        );
      }
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handlePlaceOrder = (details: {
    customerName: string;
    phone: string;
    address: string;
    postalCode: string;
    subtotal: number;
    deliveryFee: number;
    total: number;
  }) => {
    const orderNumber = `#CC-${Math.floor(1000 + Math.random() * 9000)}`;
    const receipt: OrderReceipt = {
      orderNumber,
      customerName: details.customerName,
      phone: details.phone,
      address: details.address,
      postalCode: details.postalCode,
      items: cart,
      subtotal: details.subtotal,
      deliveryFee: details.deliveryFee,
      total: details.total,
      placedAt: new Date().toISOString(),
    };
    setLastReceipt(receipt);
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const wishlistProducts = CATALOGUE.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen flex flex-col bg-warm-cream text-chocolate-brown">
      <Header
        currentPage={route.page}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        onNavigate={handleNavigate}
        onOpenSearch={handleHeaderSearch}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
      />

      {route.page === 'blog' && activeArticle ? (
        <BlogPage
          article={activeArticle}
          onGoHome={(sectionId) => handleNavigate('home', sectionId)}
          onOpenArticle={handleOpenArticle}
          onOpenMenu={() => handleOpenMenu('All')}
        />
      ) : route.page === 'menu' ? (
        <MenuPage
          initialCategory={menuCategory}
          focusSearchTrigger={focusSearchTrigger}
          wishlistIds={wishlistIds}
          onGoHome={() => handleNavigate('home', 'top')}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
        />
      ) : (
        <HomePage
          wishlistIds={wishlistIds}
          onAddToCart={(product) => handleAddToCart(product, 1)}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={setQuickViewProduct}
          onOpenMenu={handleOpenMenu}
          onOpenArticle={handleOpenArticle}
          subscribedEmail={subscribedEmail}
          onSubscribe={(email) => {
            setSubscribedEmail(email);
            showToast('Welcome to the Crumb & Co. Pastry Club!');
          }}
        />
      )}

      <Footer
        onNavigate={handleNavigate}
        onSelectCategory={handleOpenMenu}
        onOpenPolicy={setPolicyModal}
      />

      {/* Overlays & Drawers */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        lastReceipt={lastReceipt}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onPlaceOrder={handlePlaceOrder}
        onClearReceipt={() => setLastReceipt(null)}
        onExploreMenu={() => handleOpenMenu('All')}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={wishlistProducts}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onAddToCart={(product) => handleAddToCart(product, 1)}
        onQuickView={setQuickViewProduct}
      />

      <QuickViewModal
        product={quickViewProduct}
        isWished={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <SearchModal
        open={searchOpen}
        products={CATALOGUE}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={setQuickViewProduct}
        onViewAllMenu={() => handleOpenMenu('All')}
      />

      <PolicyModal type={policyModal} onClose={() => setPolicyModal(null)} />

      {/* Subtle Toast Feedback */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-full bg-chocolate-brown text-warm-cream px-5 py-2.5 text-[14px] font-semibold shadow-xl border border-soft-beige/25 whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
