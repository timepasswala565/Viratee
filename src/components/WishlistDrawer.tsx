import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { Product } from '../types';
import { formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  onClose,
  onRemove,
  onAddToCart,
  onQuickView,
}: WishlistDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-chocolate-brown/60 flex justify-end animate-backdrop-in"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your Saved Favourites"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-warm-cream text-chocolate-brown h-full flex flex-col shadow-2xl animate-drawer-in"
      >
        <div className="px-6 py-5 border-b border-light-outline-variant flex items-center justify-between">
          <div>
            <h2 className="font-headline text-[22px] font-semibold text-chocolate-brown">
              Saved Favourites
            </h2>
            <p className="font-body text-[14px] text-light-on-surface-variant tabular-nums">
              {products.length} {products.length === 1 ? 'creation' : 'creations'} saved
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full bg-pure-white border border-light-outline-variant flex items-center justify-center hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          {products.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-12">
              <div className="w-16 h-16 rounded-full bg-light-surface-container flex items-center justify-center text-deep-burgundy">
                <Heart className="w-8 h-8" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[22px] font-semibold text-chocolate-brown">
                No favourites yet
              </h3>
              <p className="font-body text-[15px] text-light-on-surface-variant max-w-xs">
                Tap the heart on any cake, brownie, or hamper to keep it handy for your next celebration.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 bg-pure-white p-3 rounded-[12px] border border-light-outline-variant"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onQuickView(product);
                  }}
                  className="w-16 h-16 rounded-[8px] overflow-hidden shrink-0 cursor-pointer"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    fallbackLabel={product.name}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(product);
                    }}
                    className="font-headline text-[17px] font-semibold text-chocolate-brown truncate block max-w-full text-left hover:text-deep-burgundy transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <div className="flex items-center gap-2 text-[14px]">
                    <span className="text-deep-burgundy tabular-nums font-semibold">
                      {formatINR(product.price)}
                    </span>
                    <span aria-hidden="true" className="text-light-outline-variant">·</span>
                    <span className={product.eggless ? 'text-success' : 'text-light-on-surface-variant'}>
                      {product.eggless ? 'Eggless' : 'Classic'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-deep-burgundy text-on-deep-burgundy px-3.5 py-1.5 text-[13px] font-semibold hover:bg-cherry-red transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Move to Box</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="p-1.5 text-light-on-surface-variant hover:text-cherry-red transition-colors cursor-pointer"
                >
                  <Trash2 className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
