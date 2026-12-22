import { useState } from 'react';
import { Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { Product } from '../types';
import { formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface QuickViewModalProps {
  product: Product | null;
  isWished: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
  onToggleWishlist: (productId: string) => void;
}

export function QuickViewModal({
  product,
  isWished,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: QuickViewModalProps) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleClose = () => {
    setQty(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-chocolate-brown/60 flex items-center justify-center p-4 animate-backdrop-in"
      onClick={handleClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="qv-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-warm-cream text-chocolate-brown rounded-[24px] max-w-2xl w-full overflow-hidden shadow-2xl border border-soft-beige grid grid-cols-1 md:grid-cols-2 animate-modal-in"
      >
        <div className="aspect-square bg-pure-white overflow-hidden">
          <SafeImage
            src={product.image}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[13px] font-semibold">
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    product.eggless ? 'text-success' : 'text-deep-burgundy'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      product.eggless ? 'bg-success' : 'bg-deep-burgundy'
                    }`}
                    aria-hidden="true"
                  />
                  {product.eggless ? 'Eggless' : 'Classic'}
                </span>
                <span aria-hidden="true" className="text-light-outline-variant">·</span>
                <span className="text-light-on-surface-variant">{product.category}</span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close product details"
                className="w-8 h-8 rounded-full bg-pure-white border border-light-outline-variant flex items-center justify-center hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <h3
              id="qv-title"
              className="font-headline text-[28px] font-semibold text-chocolate-brown leading-tight"
            >
              {product.name}
            </h3>
            <span className="font-body text-[24px] font-semibold text-deep-burgundy tabular-nums">
              {formatINR(product.price)}
            </span>
            <p className="font-body text-[16px] leading-relaxed text-light-on-surface-variant">
              {product.desc}
            </p>
            <p className="font-body text-[14px] leading-relaxed text-chocolate-brown/80 pt-3 border-t border-light-outline-variant">
              {product.ingredients}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 bg-pure-white border border-light-outline-variant rounded-full px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  aria-label="Decrease quantity"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-[15px] font-semibold tabular-nums w-6 text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((prev) => prev + 1)}
                  aria-label="Increase quantity"
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWished ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
                  isWished
                    ? 'bg-deep-burgundy border-deep-burgundy text-pure-white'
                    : 'bg-pure-white border-light-outline-variant text-deep-burgundy hover:bg-light-primary-container'
                }`}
              >
                <Heart
                  className="w-[18px] h-[18px]"
                  fill={isWished ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product, qty);
                handleClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-deep-burgundy text-on-deep-burgundy py-3.5 text-[15px] font-semibold hover:bg-cherry-red transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>
                Add to Cart · <span className="tabular-nums">{formatINR(product.price * qty)}</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
