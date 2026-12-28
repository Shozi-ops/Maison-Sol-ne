import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { formatCurrency } from '../data/catalog';
import { Fragrance } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  fragrance: Fragrance | null;
  onClose: () => void;
  onAddToCart: (fragrance: Fragrance, sizeMl: number, unitPrice: number, quantity: number, monogram: string) => void;
  onBuyNow: (fragrance: Fragrance, sizeMl: number, unitPrice: number, quantity: number, monogram: string) => void;
}

export function ProductModal({
  fragrance,
  onClose,
  onAddToCart,
  onBuyNow,
}: ProductModalProps) {
  const [sizeIndex, setSizeIndex] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [monogram, setMonogram] = useState('');

  useEffect(() => {
    if (!fragrance) return;
    setSizeIndex(fragrance.defaultSizeIndex);
    setQuantity(1);
    setMonogram('');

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
  }, [fragrance, onClose]);

  if (!fragrance) return null;

  const selectedSize = fragrance.sizes[sizeIndex] ?? fragrance.sizes[0];
  const lineTotal = selectedSize.price * quantity;
  const cleanMonogram = monogram.trim().toUpperCase().slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="relative w-full max-w-5xl max-h-screen sm:max-h-[92vh] overflow-y-auto bg-[#161412] border border-[rgba(244,240,232,0.14)] animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="sticky sm:absolute top-4 right-4 ml-auto z-20 w-10 h-10 flex items-center justify-center bg-[#0E0D0C]/85 border border-[rgba(244,240,232,0.16)] text-[#F4F0E8] hover:border-[#C9A45C] hover:text-[#E0BF7C] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.5} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Gallery & Specs */}
          <div className="lg:col-span-6 bg-[#0E0D0C] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[rgba(244,240,232,0.1)]">
            <div className="relative aspect-[4/3] lg:aspect-auto lg:flex-1 min-h-[300px] overflow-hidden">
              <ResilientImage
                src={fragrance.image}
                alt={`${fragrance.name} — ${fragrance.concentration}`}
                objectPosition={fragrance.imagePosition}
                fallbackTitle={fragrance.name}
                className="w-full h-full object-cover"
              />
              {cleanMonogram && (
                <div className="absolute bottom-5 left-5 right-5 flex justify-center pointer-events-none">
                  <div className="px-4 py-2 bg-[#0E0D0C]/85 backdrop-blur-sm border border-[#C9A45C]/60 text-center">
                    <span className="block text-[10px] tracking-[0.14em] text-[#C9A45C]">
                      Complimentary Engraving Preview
                    </span>
                    <span className="font-display text-xl tracking-[0.22em] text-[#E0BF7C]">
                      {cleanMonogram}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Olfactory Pyramid Strip */}
            <div className="p-6 md:p-8 border-t border-[rgba(244,240,232,0.1)] bg-[#11100E]">
              <p className="text-xs tracking-[0.06em] text-[#C9A45C] mb-4">
                Olfactory Pyramid
              </p>
              <div className="grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block text-[#938A7C] mb-1.5">Top Notes</span>
                  <p className="text-[#F4F0E8] leading-relaxed">
                    {fragrance.notes.top.join(', ')}
                  </p>
                </div>
                <div>
                  <span className="block text-[#938A7C] mb-1.5">Heart Notes</span>
                  <p className="text-[#F4F0E8] leading-relaxed">
                    {fragrance.notes.heart.join(', ')}
                  </p>
                </div>
                <div>
                  <span className="block text-[#938A7C] mb-1.5">Base Notes</span>
                  <p className="text-[#F4F0E8] leading-relaxed">
                    {fragrance.notes.base.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs text-[#C5BDB0] tracking-[0.04em]">
                {fragrance.code} · {fragrance.family}
                {fragrance.editionNote ? ` · ${fragrance.editionNote}` : ''}
              </p>
              <h2
                id="pdp-title"
                className="font-display text-4xl md:text-[42px] font-normal text-[#F4F0E8] leading-[1.1] mt-2"
              >
                {fragrance.name}
              </h2>
              <p className="text-sm text-[#938A7C] mt-1">
                {fragrance.concentration} · In Stock
              </p>

              <p className="font-display text-3xl text-[#E0BF7C] tabular-nums mt-5">
                {formatCurrency(selectedSize.price)}
              </p>

              <p className="text-[14px] leading-[1.7] text-[#C5BDB0] mt-4">
                {fragrance.description}
              </p>

              {/* Size Selector */}
              <div className="mt-7">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-xs text-[#C5BDB0] tracking-[0.04em]">
                    Select Flacon Volume
                  </span>
                  <span className="text-xs text-[#938A7C] tabular-nums">
                    {(selectedSize.price / selectedSize.ml).toFixed(2)} / ml
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {fragrance.sizes.map((size, idx) => {
                    const active = idx === sizeIndex;
                    return (
                      <button
                        key={size.ml}
                        type="button"
                        onClick={() => setSizeIndex(idx)}
                        className={`py-3 px-3 border text-center transition-colors cursor-pointer ${
                          active
                            ? 'border-[#C9A45C] bg-[#C9A45C]/12 text-[#F4F0E8]'
                            : 'border-[rgba(244,240,232,0.14)] text-[#B8AFA2] hover:border-[rgba(244,240,232,0.34)] hover:text-[#F4F0E8]'
                        }`}
                      >
                        <span className="block text-sm font-medium tabular-nums">
                          {size.label}
                        </span>
                        <span className="block text-xs text-[#938A7C] tabular-nums mt-0.5">
                          {formatCurrency(size.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Optional Monogram Engraving */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="flacon-monogram"
                    className="text-xs text-[#C5BDB0] tracking-[0.04em]"
                  >
                    Bottle Engraving (Optional · Complimentary)
                  </label>
                  <span className="text-[11px] text-[#938A7C] tabular-nums">
                    {cleanMonogram.length}/3 initials
                  </span>
                </div>
                <input
                  id="flacon-monogram"
                  type="text"
                  maxLength={3}
                  value={monogram}
                  onChange={(e) => setMonogram(e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase())}
                  placeholder="e.g. MS"
                  className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm tracking-[0.18em] text-[#F4F0E8] placeholder:text-[#6B645A] placeholder:tracking-normal focus:border-[#C9A45C] focus:outline-none"
                />
              </div>

              {/* Craft Details Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-[rgba(244,240,232,0.08)] text-xs">
                <div>
                  <span className="block text-[#938A7C]">Perfumer</span>
                  <span className="text-[#F4F0E8] mt-0.5 block">{fragrance.perfumer}</span>
                </div>
                <div>
                  <span className="block text-[#938A7C]">Maceration</span>
                  <span className="text-[#F4F0E8] mt-0.5 block tabular-nums">
                    {fragrance.macerationWeeks} weeks
                  </span>
                </div>
                <div>
                  <span className="block text-[#938A7C]">Longevity</span>
                  <span className="text-[#F4F0E8] mt-0.5 block tabular-nums">
                    {fragrance.longevityHours}
                  </span>
                </div>
                <div>
                  <span className="block text-[#938A7C]">Sillage</span>
                  <span className="text-[#F4F0E8] mt-0.5 block">{fragrance.sillage}</span>
                </div>
              </div>
            </div>

            {/* Purchase Actions */}
            <div className="pt-5 border-t border-[rgba(244,240,232,0.1)] space-y-3">
              <div className="flex items-stretch gap-3">
                <div
                  className="inline-flex items-center border border-[rgba(244,240,232,0.16)] bg-[#0E0D0C]"
                  aria-label="Quantity selector"
                >
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-11 flex items-center justify-center text-[#C5BDB0] hover:text-[#F4F0E8] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center text-sm tabular-nums text-[#F4F0E8]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-11 flex items-center justify-center text-[#C5BDB0] hover:text-[#F4F0E8] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAddToCart(fragrance, selectedSize.ml, selectedSize.price, quantity, cleanMonogram)
                  }
                  className="flex-1 px-6 py-3 bg-[#C9A45C] text-[#0E0D0C] text-[13px] font-medium tracking-[0.04em] hover:bg-[#E0BF7C] transition-colors tabular-nums cursor-pointer whitespace-nowrap"
                >
                  Add to Bag · {formatCurrency(lineTotal)}
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onBuyNow(fragrance, selectedSize.ml, selectedSize.price, quantity, cleanMonogram)
                }
                className="w-full px-6 py-2.5 border border-[rgba(244,240,232,0.18)] text-[#F4F0E8] hover:border-[#C9A45C] hover:text-[#E0BF7C] text-[13px] tracking-[0.04em] transition-colors cursor-pointer"
              >
                Buy Now &amp; Proceed to Checkout
              </button>

              <p className="text-[11px] text-[#938A7C] text-center">
                Includes 2 complimentary 2 ml discovery vials · Free express delivery over $250
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
