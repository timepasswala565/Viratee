import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Product } from '../types';
import { formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

interface SearchModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onViewAllMenu: () => void;
}

export function SearchModal({
  open,
  products,
  onClose,
  onSelectProduct,
  onViewAllMenu,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.desc.toLowerCase().includes(trimmed)
      )
    : products.slice(0, 5);

  return (
    <div
      className="fixed inset-0 z-50 bg-chocolate-brown/60 flex items-start justify-center pt-16 sm:pt-24 p-4 animate-backdrop-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search desserts"
        onClick={(e) => e.stopPropagation()}
        className="bg-warm-cream rounded-[24px] max-w-lg w-full p-6 shadow-2xl border border-soft-beige flex flex-col gap-4 animate-modal-in"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-headline text-[22px] font-semibold text-chocolate-brown">
            Search Crumb &amp; Co.
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-full bg-pure-white border border-light-outline-variant flex items-center justify-center hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative">
          <Search
            className="w-[18px] h-[18px] absolute left-4 top-1/2 -translate-y-1/2 text-light-on-surface-variant"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try 'Belgian', 'Brownie', 'Cheesecake'..."
            className="w-full rounded-full border border-light-outline bg-pure-white pl-11 pr-4 py-2.5 text-[16px] text-chocolate-brown placeholder:text-light-on-surface-variant/75 focus:outline-none focus:border-deep-burgundy focus:ring-1 focus:ring-deep-burgundy"
          />
        </div>

        <div className="flex flex-col gap-2 max-h-72 overflow-y-auto pr-1">
          <span className="text-[12px] font-semibold text-light-on-surface-variant px-1">
            {trimmed
              ? `${matches.length} matching ${matches.length === 1 ? 'creation' : 'creations'}`
              : 'Popular Picks'}
          </span>

          {matches.length === 0 ? (
            <p className="font-body text-[15px] text-light-on-surface-variant py-6 text-center">
              No desserts matched "{query}".
            </p>
          ) : (
            matches.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProduct(item);
                }}
                className="flex items-center gap-3 p-2.5 rounded-[12px] bg-pure-white border border-light-outline-variant hover:border-deep-burgundy hover:bg-light-surface-container-low text-left transition-colors cursor-pointer"
              >
                <SafeImage
                  src={item.image}
                  alt={item.name}
                  fallbackLabel={item.name}
                  className="w-12 h-12 rounded-[8px] object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <span className="font-headline text-[17px] font-semibold text-chocolate-brown block truncate">
                    {item.name}
                  </span>
                  <span className="text-[13px] text-light-on-surface-variant">
                    {item.category} · {item.eggless ? 'Eggless' : 'Classic'}
                  </span>
                </div>
                <span className="font-body text-[15px] font-semibold text-deep-burgundy tabular-nums shrink-0">
                  {formatINR(item.price)}
                </span>
              </button>
            ))
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            onViewAllMenu();
          }}
          className="text-center text-[14px] font-semibold text-deep-burgundy hover:text-cherry-red transition-colors pt-1 cursor-pointer"
        >
          Browse all 24 items in the catalogue →
        </button>
      </div>
    </div>
  );
}
