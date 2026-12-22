import { FormEvent, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, OrderReceipt } from '../types';
import { formatINR } from '../utils/format';
import { SafeImage } from './SafeImage';

const FREE_DELIVERY_THRESHOLD = 1000;
const STANDARD_DELIVERY_FEE = 80;

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  lastReceipt: OrderReceipt | null;
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onPlaceOrder: (details: {
    customerName: string;
    phone: string;
    address: string;
    postalCode: string;
    subtotal: number;
    deliveryFee: number;
    total: number;
  }) => void;
  onClearReceipt: () => void;
  onExploreMenu: () => void;
}

export function CartDrawer({
  open,
  items,
  lastReceipt,
  onClose,
  onUpdateQty,
  onRemove,
  onPlaceOrder,
  onClearReceipt,
  onExploreMenu,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee =
    items.length === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleClose = () => {
    setStep('bag');
    onClose();
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      return;
    }
    onPlaceOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      postalCode: postalCode.trim(),
      subtotal,
      deliveryFee,
      total,
    });
    setStep('bag');
    setCustomerName('');
    setPhone('');
    setAddress('');
    setPostalCode('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-chocolate-brown/60 flex justify-end animate-backdrop-in"
      onClick={handleClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your Dessert Box"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-warm-cream text-chocolate-brown h-full flex flex-col shadow-2xl animate-drawer-in"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-light-outline-variant flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {step === 'checkout' && !lastReceipt && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to dessert box"
                className="w-9 h-9 rounded-full bg-pure-white border border-light-outline-variant flex items-center justify-center hover:bg-light-surface-container transition-colors shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <div className="min-w-0">
              <h2 className="font-headline text-[22px] font-semibold text-chocolate-brown truncate">
                {lastReceipt
                  ? 'Order Confirmed'
                  : step === 'checkout'
                  ? 'Delivery Details'
                  : 'Your Dessert Box'}
              </h2>
              <p className="font-body text-[14px] text-light-on-surface-variant truncate">
                {lastReceipt
                  ? `Receipt ${lastReceipt.orderNumber}`
                  : step === 'checkout'
                  ? 'Pay on delivery · Freshly boxed'
                  : 'Freshly baked & packed to order'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full bg-pure-white border border-light-outline-variant flex items-center justify-center hover:bg-light-primary-container transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        {lastReceipt ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
            <div className="rounded-[16px] bg-pure-white border border-light-outline-variant p-6 flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-success/10 text-success flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-[24px] font-semibold text-chocolate-brown">
                Thank you, {lastReceipt.customerName}
              </h3>
              <p className="font-body text-[15px] text-light-on-surface-variant max-w-xs">
                Order <strong className="text-chocolate-brown">{lastReceipt.orderNumber}</strong> is
                confirmed and being prepared in our Bandra West kitchen.
              </p>
            </div>

            <div className="rounded-[16px] bg-pure-white border border-light-outline-variant p-5 flex flex-col gap-3">
              <h4 className="font-headline text-[18px] font-semibold text-chocolate-brown">
                Summary
              </h4>
              <ul className="flex flex-col gap-2 text-[14px] text-light-on-surface-variant">
                {lastReceipt.items.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-2">
                    <span className="truncate">
                      {item.qty} × {item.name}
                    </span>
                    <span className="tabular-nums font-semibold text-chocolate-brown shrink-0">
                      {formatINR(item.price * item.qty)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-light-outline-variant pt-3 flex flex-col gap-1.5 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">Subtotal</span>
                  <span className="tabular-nums">{formatINR(lastReceipt.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-light-on-surface-variant">Delivery</span>
                  <span className="tabular-nums">
                    {lastReceipt.deliveryFee === 0
                      ? 'Free'
                      : formatINR(lastReceipt.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between text-[16px] font-semibold text-deep-burgundy pt-1">
                  <span>Total (Pay on Delivery)</span>
                  <span className="tabular-nums">{formatINR(lastReceipt.total)}</span>
                </div>
              </div>
              <div className="border-t border-light-outline-variant pt-3 text-[14px] text-light-on-surface-variant">
                <p className="font-semibold text-chocolate-brown mb-0.5">Delivering to</p>
                <p>{lastReceipt.address}</p>
                <p>
                  {lastReceipt.postalCode} · {lastReceipt.phone}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClearReceipt();
                handleClose();
                onExploreMenu();
              }}
              className="w-full rounded-full bg-deep-burgundy text-on-deep-burgundy py-3.5 text-[15px] font-semibold hover:bg-cherry-red transition-colors cursor-pointer"
            >
              Continue Exploring Menu
            </button>
          </div>
        ) : step === 'checkout' ? (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              <div className="rounded-[12px] bg-pure-white border border-light-outline-variant p-4 text-[14px] flex items-center justify-between">
                <span className="text-light-on-surface-variant">
                  {items.reduce((s, i) => s + i.qty, 0)} items · Cash on Delivery
                </span>
                <span className="font-semibold text-deep-burgundy tabular-nums">
                  {formatINR(total)}
                </span>
              </div>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-chocolate-brown">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="rounded-[12px] border border-light-outline bg-pure-white px-4 py-2.5 text-[15px] text-chocolate-brown placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-deep-burgundy focus:ring-1 focus:ring-deep-burgundy"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-chocolate-brown">
                  Phone Number
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98200 00000"
                  className="rounded-[12px] border border-light-outline bg-pure-white px-4 py-2.5 text-[15px] text-chocolate-brown placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-deep-burgundy focus:ring-1 focus:ring-deep-burgundy"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-chocolate-brown">
                  Delivery Address
                </span>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Apartment, street, landmark"
                  className="rounded-[12px] border border-light-outline bg-pure-white px-4 py-2.5 text-[15px] text-chocolate-brown placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-deep-burgundy focus:ring-1 focus:ring-deep-burgundy resize-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-chocolate-brown">
                  Postal Code
                </span>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="400050"
                  className="rounded-[12px] border border-light-outline bg-pure-white px-4 py-2.5 text-[15px] text-chocolate-brown placeholder:text-light-on-surface-variant/70 focus:outline-none focus:border-deep-burgundy focus:ring-1 focus:ring-deep-burgundy tabular-nums"
                />
              </label>
            </div>

            <div className="p-6 border-t border-light-outline-variant bg-pure-white flex flex-col gap-3">
              <div className="flex items-center justify-between text-[15px]">
                <span className="text-light-on-surface-variant">Total Payable</span>
                <span className="font-headline text-[22px] font-semibold text-deep-burgundy tabular-nums">
                  {formatINR(total)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-deep-burgundy text-on-deep-burgundy py-3.5 text-[15px] font-semibold hover:bg-cherry-red transition-colors cursor-pointer"
              >
                Place Order (Pay on Delivery)
              </button>
            </div>
          </form>
        ) : (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3 bg-light-surface-container-low border-b border-light-outline-variant text-[13px] font-semibold text-chocolate-brown">
                {remainingForFree === 0 ? (
                  <span className="text-success">
                    Complimentary chilled delivery unlocked on this order.
                  </span>
                ) : (
                  <span>
                    Add <span className="tabular-nums text-deep-burgundy">{formatINR(remainingForFree)}</span> more for free chilled delivery (orders {formatINR(FREE_DELIVERY_THRESHOLD)}+).
                  </span>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-12">
                  <div className="w-16 h-16 rounded-full bg-light-surface-container flex items-center justify-center text-deep-burgundy">
                    <ShoppingBag className="w-8 h-8" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-[22px] font-semibold text-chocolate-brown">
                    Your dessert box is empty
                  </h3>
                  <p className="font-body text-[15px] text-light-on-surface-variant max-w-xs">
                    Add a slice of Belgian Truffle or a box of Fudge Brownies to begin.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      onExploreMenu();
                    }}
                    className="mt-2 rounded-full bg-deep-burgundy text-on-deep-burgundy px-6 py-2.5 text-[15px] font-semibold hover:bg-cherry-red transition-colors cursor-pointer"
                  >
                    Browse Full Menu
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 bg-pure-white p-3 rounded-[12px] border border-light-outline-variant"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackLabel={item.name}
                      className="w-16 h-16 rounded-[8px] object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-headline text-[17px] font-semibold text-chocolate-brown truncate">
                        {item.name}
                      </h4>
                      <span className="font-body text-[14px] text-deep-burgundy tabular-nums">
                        {formatINR(item.price)}
                      </span>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 rounded-full border border-light-outline-variant flex items-center justify-center text-chocolate-brown hover:bg-light-surface-container transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="text-[14px] font-semibold tabular-nums w-6 text-center">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 rounded-full border border-light-outline-variant flex items-center justify-center text-chocolate-brown hover:bg-light-surface-container transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="p-1.5 text-light-on-surface-variant hover:text-cherry-red transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-[18px] h-[18px]" aria-hidden="true" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-light-outline-variant bg-pure-white flex flex-col gap-3">
              <div className="flex items-center justify-between text-[14px] text-light-on-surface-variant">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {items.length === 0
                    ? '—'
                    : deliveryFee === 0
                    ? 'Free'
                    : formatINR(deliveryFee)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body text-[16px] text-light-on-surface-variant">
                  Subtotal
                </span>
                <span className="font-headline text-[22px] font-semibold text-deep-burgundy tabular-nums">
                  {formatINR(subtotal)}
                </span>
              </div>
              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => {
                  onClearReceipt();
                  setStep('checkout');
                }}
                className="w-full rounded-full bg-deep-burgundy text-on-deep-burgundy py-3.5 text-[15px] font-semibold hover:bg-cherry-red disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
