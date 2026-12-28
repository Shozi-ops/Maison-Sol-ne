import { useEffect } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  COMPLIMENTARY_SAMPLES,
  FRAGRANCES,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatCurrency,
} from '../data/catalog';
import { CartItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  selectedSamples: string[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onToggleSample: (sampleId: string) => void;
  onProceedToCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  selectedSamples,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onToggleSample,
  onProceedToCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const shipping = items.length === 0 ? 0 : qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <aside
        className="w-full max-w-md h-full bg-[#141210] border-l border-[rgba(244,240,232,0.12)] flex flex-col animate-drawer-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[rgba(244,240,232,0.1)] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl text-[#F4F0E8]">
              Your Bag
            </h2>
            <p className="text-xs text-[#938A7C] tabular-nums">
              {totalItems} {totalItems === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-9 h-9 inline-flex items-center justify-center text-[#938A7C] hover:text-[#F4F0E8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Shipping progress */}
        {items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#191613] border-b border-[rgba(244,240,232,0.08)]">
            <p className="text-xs text-[#C5BDB0] tabular-nums">
              {qualifiesFreeShipping ? (
                <span className="text-[#E0BF7C]">
                  Complimentary express delivery unlocked
                </span>
              ) : (
                <>
                  Add <span className="text-[#F4F0E8]">{formatCurrency(remainingForFreeShipping)}</span> more for complimentary express delivery
                </>
              )}
            </p>
            <div className="w-full h-1 bg-[rgba(244,240,232,0.08)] mt-2.5 overflow-hidden">
              <div
                className="h-full bg-[#C9A45C] transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${progressPercent / 100})` }}
              />
            </div>
          </div>
        )}

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <p className="font-display text-2xl text-[#F4F0E8]">
                Your bag is currently empty
              </p>
              <p className="text-sm text-[#938A7C] mt-2 max-w-xs leading-relaxed">
                Explore our Grasse extraits de parfum to select a flacon and two complimentary discovery vials.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 px-6 py-2.5 border border-[#C9A45C] text-[#E0BF7C] hover:bg-[#C9A45C] hover:text-[#0E0D0C] text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-[rgba(244,240,232,0.08)]">
                {items.map((item) => {
                  const fragrance = FRAGRANCES.find((f) => f.id === item.fragranceId);
                  if (!fragrance) return null;
                  return (
                    <li key={item.key} className="py-4 first:pt-0 flex gap-4">
                      <div className="w-20 h-20 shrink-0 overflow-hidden bg-[#0E0D0C]">
                        <ResilientImage
                          src={fragrance.image}
                          alt={fragrance.name}
                          objectPosition={fragrance.imagePosition}
                          fallbackTitle={fragrance.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-display text-xl text-[#F4F0E8] leading-tight truncate">
                              {fragrance.name}
                            </p>
                            <p className="text-xs text-[#938A7C] mt-0.5 tabular-nums">
                              {item.sizeMl} ml
                              {item.monogram ? ` · Engraved: ${item.monogram}` : ''}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${fragrance.name}`}
                            className="text-[#938A7C] hover:text-[#F4F0E8] p-1 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[rgba(244,240,232,0.14)] bg-[#0E0D0C]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label={`Decrease quantity of ${fragrance.name}`}
                              className="w-7 h-7 flex items-center justify-center text-[#C5BDB0] hover:text-[#F4F0E8] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-xs tabular-nums text-[#F4F0E8]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label={`Increase quantity of ${fragrance.name}`}
                              className="w-7 h-7 flex items-center justify-center text-[#C5BDB0] hover:text-[#F4F0E8] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-sm font-medium text-[#F4F0E8] tabular-nums">
                            {formatCurrency(item.unitPrice * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Complimentary Discovery Samples */}
              <div className="pt-5 border-t border-[rgba(244,240,232,0.1)]">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-[#C5BDB0] tracking-[0.03em]">
                    Complimentary 2 ml Samples
                  </p>
                  <span className="text-xs text-[#938A7C] tabular-nums">
                    {selectedSamples.length}/2 selected
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {COMPLIMENTARY_SAMPLES.map((sample) => {
                    const isSelected = selectedSamples.includes(sample.id);
                    const isDisabled = !isSelected && selectedSamples.length >= 2;
                    return (
                      <button
                        key={sample.id}
                        type="button"
                        onClick={() => onToggleSample(sample.id)}
                        disabled={isDisabled}
                        className={`flex items-center justify-between gap-2 px-3 py-2 text-left text-xs border transition-colors ${
                          isSelected
                            ? 'border-[#C9A45C] bg-[#C9A45C]/12 text-[#E0BF7C] cursor-pointer'
                            : isDisabled
                              ? 'border-[rgba(244,240,232,0.06)] text-[#6B645A] cursor-not-allowed'
                              : 'border-[rgba(244,240,232,0.12)] text-[#C5BDB0] hover:border-[rgba(244,240,232,0.3)] cursor-pointer'
                        }`}
                      >
                        <span className="truncate">{sample.name}</span>
                        {isSelected && <Check className="w-3 h-3 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer totals & CTA */}
        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-[rgba(244,240,232,0.1)] bg-[#11100E] space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#C5BDB0]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#F4F0E8]">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#C5BDB0]">
                <span>Express Delivery</span>
                <span className="tabular-nums text-[#F4F0E8]">
                  {shipping === 0 ? 'Complimentary' : formatCurrency(shipping)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-medium text-[#F4F0E8] pt-2.5 mt-2 border-t border-[rgba(244,240,232,0.08)]">
                <span>Estimated Total</span>
                <span className="tabular-nums text-[#E0BF7C]">{formatCurrency(total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full py-3.5 bg-[#C9A45C] text-[#0E0D0C] text-[13px] font-medium tracking-[0.04em] hover:bg-[#E0BF7C] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
