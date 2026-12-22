import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  isWished: boolean;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
}

export function ProductCard({
  product,
  isWished,
  onAddToCart,
  onToggleWishlist,
  onQuickView,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-[16px] bg-pure-white border border-light-outline-variant p-4 gap-4 shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-md">
      <div className="flex flex-col gap-3">
        <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-light-surface-container">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="w-full h-full block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-deep-burgundy"
            aria-label={`Quick view ${product.name}`}
          >
            <SafeImage
              src={product.image}
              alt={product.name}
              fallbackLabel={product.name}
              className="w-full h-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          </button>
          <button
            type="button"
            onClick={() => onToggleWishlist(product.id)}
            aria-label={
              isWished
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            aria-pressed={isWished}
            className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-colors duration-200 cursor-pointer ${
              isWished
                ? 'bg-deep-burgundy text-pure-white'
                : 'bg-pure-white/95 text-deep-burgundy hover:bg-deep-burgundy hover:text-pure-white'
            }`}
          >
            <Heart
              className="w-[18px] h-[18px]"
              fill={isWished ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.3px] ${
              product.eggless ? 'text-success' : 'text-deep-burgundy'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full inline-block ${
                product.eggless ? 'bg-success' : 'bg-deep-burgundy'
              }`}
              aria-hidden="true"
            />
            {product.eggless ? 'Eggless' : 'Classic'}
          </span>
          <span className="font-body text-[18px] font-semibold text-deep-burgundy tabular-nums">
            {formatINR(product.price)}
          </span>
        </div>

        <h3 className="font-headline text-[20px] font-semibold text-chocolate-brown leading-snug">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left hover:text-deep-burgundy transition-colors cursor-pointer"
          >
            {product.name}
          </button>
        </h3>
        <p className="font-body text-[14px] leading-relaxed text-light-on-surface-variant">
          {product.desc}
        </p>
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-light-outline-variant">
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-deep-burgundy text-on-deep-burgundy px-4 py-2.5 text-[15px] font-semibold hover:bg-cherry-red transition-colors duration-200 cursor-pointer whitespace-nowrap"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Add to Cart</span>
        </button>
        <button
          type="button"
          onClick={() => onQuickView(product)}
          aria-label={`View details for ${product.name}`}
          className="w-10 h-10 rounded-full border border-light-outline-variant text-chocolate-brown flex items-center justify-center hover:bg-light-surface-container transition-colors duration-200 shrink-0 cursor-pointer"
        >
          <Eye className="w-[18px] h-[18px]" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
