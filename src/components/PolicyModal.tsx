import { X } from 'lucide-react';

interface PolicyModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function PolicyModal({ type, onClose }: PolicyModalProps) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 bg-chocolate-brown/60 flex items-center justify-center p-4 animate-backdrop-in"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="bg-warm-cream text-chocolate-brown rounded-[24px] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-soft-beige flex flex-col gap-4 animate-modal-in"
      >
        <div className="flex items-center justify-between gap-4">
          <h2
            id="policy-modal-title"
            className="font-headline text-[24px] font-semibold text-chocolate-brown"
          >
            {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-pure-white border border-light-outline-variant flex items-center justify-center hover:bg-light-primary-container transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-3 font-body text-[15px] leading-relaxed text-light-on-surface-variant">
          {isPrivacy ? (
            <>
              <p>
                Your dessert box, saved favourites, and pastry club preferences are stored
                locally on your device so your selections remain ready whenever you return.
              </p>
              <p>
                Delivery details entered during checkout are used only to generate your order
                confirmation receipt within this storefront.
              </p>
            </>
          ) : (
            <>
              <p>
                All cakes, cheesecakes, and hampers are handcrafted in small batches. Same-day
                availability may vary by flavour and dietary selection.
              </p>
              <p>
                Prices are listed in Indian Rupees (INR). Orders of ₹1,000 or more qualify for
                complimentary chilled delivery across Bandra West and neighbouring pin codes.
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="self-end rounded-full bg-deep-burgundy text-on-deep-burgundy px-6 py-2.5 text-[14px] font-semibold hover:bg-cherry-red transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
}
