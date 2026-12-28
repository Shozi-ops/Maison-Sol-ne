import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { BoutiqueModal } from './components/BoutiqueModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { Header } from './components/Header';
import { OlfactoryExplorer } from './components/OlfactoryExplorer';
import { ProductModal } from './components/ProductModal';
import { ResilientImage } from './components/ResilientImage';
import {
  BOUTIQUES,
  FRAGRANCES,
  HERO_IMAGE,
  SCENT_FAMILIES,
  formatCurrency,
} from './data/catalog';
import { Boutique, CartItem, CompletedOrder, Fragrance, FragranceFamily } from './types';

const CART_STORAGE_KEY = 'maison_solene_cart_v1';
const SAMPLES_STORAGE_KEY = 'maison_solene_samples_v1';

export default function App() {
  const [selectedFamily, setSelectedFamily] = useState<FragranceFamily>('All');
  const [activeProduct, setActiveProduct] = useState<Fragrance | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeBoutique, setActiveBoutique] = useState<Boutique | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedSamples, setSelectedSamples] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(SAMPLES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['ambre-dore', 'oud-nocturne'];
    } catch {
      return ['ambre-dore', 'oud-nocturne'];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(SAMPLES_STORAGE_KEY, JSON.stringify(selectedSamples));
    } catch {
      // Ignore storage quota errors
    }
  }, [selectedSamples]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredFragrances = useMemo(() => {
    if (selectedFamily === 'All') return FRAGRANCES;
    return FRAGRANCES.filter((f) => f.family === selectedFamily);
  }, [selectedFamily]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const addItemToCart = (
    fragrance: Fragrance,
    sizeMl: number,
    unitPrice: number,
    quantity: number,
    monogram = ''
  ) => {
    const cleanMono = monogram.trim().toUpperCase().slice(0, 3);
    const key = `${fragrance.id}_${sizeMl}_${cleanMono}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: Math.min(10, item.quantity + quantity) } : item
        );
      }
      return [
        ...prev,
        {
          key,
          fragranceId: fragrance.id,
          sizeMl,
          unitPrice,
          quantity,
          monogram: cleanMono,
        },
      ];
    });
    setToast(`Added ${fragrance.name} (${sizeMl} ml) to bag`);
  };

  const handleQuickAdd = (fragrance: Fragrance) => {
    const defaultSize = fragrance.sizes[fragrance.defaultSizeIndex];
    addItemToCart(fragrance, defaultSize.ml, defaultSize.price, 1);
  };

  const handleModalAdd = (
    fragrance: Fragrance,
    sizeMl: number,
    unitPrice: number,
    quantity: number,
    monogram: string
  ) => {
    addItemToCart(fragrance, sizeMl, unitPrice, quantity, monogram);
    setActiveProduct(null);
    setCartOpen(true);
  };

  const handleBuyNow = (
    fragrance: Fragrance,
    sizeMl: number,
    unitPrice: number,
    quantity: number,
    monogram: string
  ) => {
    addItemToCart(fragrance, sizeMl, unitPrice, quantity, monogram);
    setActiveProduct(null);
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleSample = (sampleId: string) => {
    setSelectedSamples((prev) => {
      if (prev.includes(sampleId)) return prev.filter((id) => id !== sampleId);
      if (prev.length >= 2) return prev;
      return [...prev, sampleId];
    });
  };

  const handleProceedToCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handleOrderComplete = (_order: CompletedOrder) => {
    setCartItems([]);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  const flagship = FRAGRANCES[0];

  return (
    <div id="top" className="min-h-screen bg-[#0E0D0C] text-[#F4F0E8] flex flex-col">
      <Header cartCount={totalCartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1">
        {/* SECTION 1: HERO */}
        <section className="relative pt-20 min-h-[82vh] md:min-h-[88vh] flex flex-col justify-between overflow-hidden">
          {/* Full-bleed campaign image with measured scrim for WCAG AA contrast */}
          <div className="absolute inset-0">
            <ResilientImage
              src={HERO_IMAGE}
              alt="Ambre Doré crystalline perfume flacon with antique brass cap on dark obsidian stone"
              objectPosition="68% 48%"
              fallbackTitle="Ambre Doré"
              loading="eager"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(14,13,12,0.92) 0%, rgba(14,13,12,0.74) 44%, rgba(14,13,12,0.28) 100%)',
              }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-36"
              style={{
                background: 'linear-gradient(to top, #0E0D0C 0%, transparent 100%)',
              }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 py-16 md:py-24 my-auto">
            <div className="max-w-xl">
              <p className="text-xs tracking-[0.08em] text-[#C9A45C] mb-5">
                Grasse · Haute Parfumerie
              </p>
              <h1
                className="font-display font-normal text-[#F4F0E8] leading-[1.06] tracking-[-0.01em]"
                style={{
                  fontSize: 'clamp(2.75rem, 5vw, 4.5rem)',
                  textWrap: 'balance',
                }}
              >
                Fragrance composed for quiet permanence
              </h1>
              <p className="text-[15px] md:text-base leading-[1.7] text-[#D1C9BC] mt-6 max-w-[46ch]">
                Small-batch extraits de parfum macerated up to twenty weeks in dark glass,
                anchored by rare resins, wild oud, and May-harvested Grasse roses.
              </p>

              <div className="flex flex-wrap items-center gap-6 mt-9">
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C9A45C] text-[#0E0D0C] text-[13px] font-medium tracking-[0.04em] hover:bg-[#E0BF7C] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Collection
                  <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                </a>
                <button
                  type="button"
                  onClick={() => setActiveProduct(flagship)}
                  className="py-2 text-[13px] tracking-[0.04em] text-[#F4F0E8] border-b border-[#C9A45C]/60 hover:border-[#E0BF7C] hover:text-[#E0BF7C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Inspect Ambre Doré
                </button>
              </div>
            </div>
          </div>

          {/* Full-width quiet 4-column hairline strip */}
          <div className="relative z-10 border-t border-[rgba(244,240,232,0.1)] bg-[#0E0D0C]/75 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="font-display text-xl text-[#E0BF7C]">Harvested in Grasse</p>
                <p className="text-xs text-[#938A7C] mt-0.5">Direct grower partnerships</p>
              </div>
              <div>
                <p className="font-display text-xl text-[#E0BF7C]">Up to 30% Extrait</p>
                <p className="text-xs text-[#938A7C] mt-0.5">Extended skin longevity</p>
              </div>
              <div>
                <p className="font-display text-xl text-[#E0BF7C]">Bespoke Engraving</p>
                <p className="text-xs text-[#938A7C] mt-0.5">Complimentary 3-initial plaque</p>
              </div>
              <div>
                <p className="font-display text-xl text-[#E0BF7C]">Two Free Vials</p>
                <p className="text-xs text-[#938A7C] mt-0.5">With every flacon order</p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: SIGNATURE COLLECTION */}
        <section id="collection" className="py-20 md:py-28 bg-[#0E0D0C]">
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[rgba(244,240,232,0.1)]">
              <div className="max-w-xl">
                <p className="text-xs tracking-[0.06em] text-[#C9A45C] mb-3">
                  01 · Signature Collection
                </p>
                <h2
                  className="font-display text-3xl md:text-[44px] font-normal leading-[1.12] text-[#F4F0E8]"
                  style={{ textWrap: 'balance' }}
                >
                  Six numbered extraits &amp; eaux de parfum
                </h2>
              </div>

              {/* Interactive Scent Family Filter */}
              <div
                role="tablist"
                aria-label="Filter collection by fragrance family"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#161412] border border-[rgba(244,240,232,0.08)] self-start lg:self-auto"
              >
                {SCENT_FAMILIES.map((family) => {
                  const active = selectedFamily === family;
                  return (
                    <button
                      key={family}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedFamily(family)}
                      className={`px-3.5 py-2 text-xs font-medium tracking-[0.03em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#C9A45C] text-[#0E0D0C]'
                          : 'text-[#C5BDB0] hover:text-[#F4F0E8]'
                      }`}
                    >
                      {family}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Uniform 3-column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 pt-12">
              {filteredFragrances.map((fragrance) => {
                const defaultSize = fragrance.sizes[fragrance.defaultSizeIndex];
                return (
                  <article
                    key={fragrance.id}
                    className="group flex flex-col h-full bg-[#141210] border border-[rgba(244,240,232,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9A45C]/40"
                  >
                    {/* Clickable 4:3 studio image */}
                    <button
                      type="button"
                      onClick={() => setActiveProduct(fragrance)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0D0C] text-left cursor-pointer focus-visible:outline-offset-0"
                      aria-label={`View details for ${fragrance.name}`}
                    >
                      <ResilientImage
                        src={fragrance.image}
                        alt={`${fragrance.name} luxury perfume flacon`}
                        objectPosition={fragrance.imagePosition}
                        fallbackTitle={fragrance.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                      />
                    </button>

                    {/* Clean unboxed metadata & aligned purchase baseline */}
                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-xs text-[#938A7C] tracking-[0.03em]">
                        {fragrance.code} · {fragrance.family}
                      </p>

                      <button
                        type="button"
                        onClick={() => setActiveProduct(fragrance)}
                        className="text-left mt-2 cursor-pointer"
                      >
                        <h3 className="font-display text-[28px] font-normal leading-tight text-[#F4F0E8] group-hover:text-[#E0BF7C] transition-colors">
                          {fragrance.name}
                        </h3>
                      </button>

                      <p className="text-[13px] leading-[1.65] text-[#B8AFA2] mt-2.5 flex-1">
                        {fragrance.tagline}
                      </p>

                      <p className="text-xs text-[#938A7C] mt-4">
                        {fragrance.notes.top[0]} · {fragrance.notes.heart[0]} ·{' '}
                        {fragrance.notes.base[0]}
                      </p>

                      <div className="mt-5 pt-4 border-t border-[rgba(244,240,232,0.08)] flex items-center justify-between gap-4">
                        <div>
                          <span className="block text-[15px] font-medium text-[#F4F0E8] tabular-nums">
                            {formatCurrency(defaultSize.price)}
                          </span>
                          <span className="block text-[11px] text-[#938A7C] tabular-nums">
                            {defaultSize.label} · {fragrance.concentration.split('·')[1]?.trim() ?? 'Extrait'}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setActiveProduct(fragrance)}
                            className="px-3 py-2 text-xs text-[#C5BDB0] hover:text-[#F4F0E8] border border-[rgba(244,240,232,0.14)] hover:border-[rgba(244,240,232,0.34)] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQuickAdd(fragrance)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#C9A45C] text-[#0E0D0C] hover:bg-[#E0BF7C] transition-colors whitespace-nowrap cursor-pointer"
                            aria-label={`Add ${fragrance.name} ${defaultSize.label} to bag`}
                          >
                            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE OLFACTORY NOTES & ATELIER */}
        <OlfactoryExplorer onSelectFragrance={setActiveProduct} />

        {/* SECTION 4: BOUTIQUES & PRIVATE CONSULTATIONS */}
        <section
          id="boutiques"
          className="border-t border-[rgba(244,240,232,0.1)] py-20 md:py-24 bg-[#0E0D0C]"
        >
          <div className="max-w-7xl mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[rgba(244,240,232,0.1)]">
              <div className="max-w-xl">
                <p className="text-xs tracking-[0.06em] text-[#C9A45C] mb-3">
                  04 · Flagship Salons
                </p>
                <h2
                  className="font-display text-3xl md:text-[40px] font-normal leading-[1.12] text-[#F4F0E8]"
                  style={{ textWrap: 'balance' }}
                >
                  Private olfactory consultations &amp; refill bars
                </h2>
              </div>
              <p className="text-sm text-[#938A7C] max-w-sm leading-relaxed">
                Visit a salon for guided discovery, complimentary flacon engraving, and refill
                pricing on returning crystal bottles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[rgba(244,240,232,0.1)] pt-4 md:pt-10">
              {BOUTIQUES.map((boutique) => (
                <div
                  key={boutique.id}
                  className="py-8 md:py-0 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
                >
                  <div>
                    <p className="text-xs text-[#938A7C] tracking-[0.03em]">
                      {boutique.district}
                    </p>
                    <h3 className="font-display text-3xl text-[#F4F0E8] mt-1">
                      {boutique.city}
                    </h3>
                    <p className="text-sm text-[#C5BDB0] mt-3 leading-relaxed">
                      {boutique.address}
                    </p>
                    <p className="text-xs text-[#938A7C] mt-2 tabular-nums">
                      {boutique.hours}
                    </p>
                    <p className="text-xs text-[#938A7C] mt-1 tabular-nums">
                      {boutique.phone}
                    </p>
                    <p className="text-xs text-[#C9A45C]/90 mt-4">
                      {boutique.services}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveBoutique(boutique)}
                      className="inline-flex items-center gap-2 py-2 text-xs font-medium tracking-[0.04em] text-[#F4F0E8] border-b border-[#C9A45C]/60 hover:border-[#E0BF7C] hover:text-[#E0BF7C] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Book Private Visit
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-[rgba(244,240,232,0.1)] bg-[#0A0908] py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-[rgba(244,240,232,0.08)]">
            <div className="lg:col-span-5 space-y-4">
              <a
                href="#top"
                className="font-display text-3xl font-medium tracking-[0.06em] text-[#F4F0E8] inline-block"
              >
                Maison Solène
              </a>
              <p className="text-sm text-[#938A7C] leading-relaxed max-w-sm">
                Independent haute parfumerie founded between Paris and Grasse. Demo storefront
                showcasing fragrance discovery, engraving preview, bag, and checkout flows.
              </p>
            </div>

            <div className="lg:col-span-3 grid grid-cols-2 gap-6 text-xs">
              <div className="space-y-3">
                <p className="text-[#F4F0E8] font-medium tracking-[0.04em]">Maison</p>
                <ul className="space-y-2.5 text-[#938A7C]">
                  <li>
                    <a href="#collection" className="hover:text-[#E0BF7C] transition-colors">
                      Signature Collection
                    </a>
                  </li>
                  <li>
                    <a href="#notes" className="hover:text-[#E0BF7C] transition-colors">
                      Olfactory Index
                    </a>
                  </li>
                  <li>
                    <a href="#atelier" className="hover:text-[#E0BF7C] transition-colors">
                      Grasse Atelier
                    </a>
                  </li>
                  <li>
                    <a href="#boutiques" className="hover:text-[#E0BF7C] transition-colors">
                      Flagship Salons
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <p className="text-[#F4F0E8] font-medium tracking-[0.04em]">Client Care</p>
                <ul className="space-y-2.5 text-[#938A7C]">
                  <li>
                    <button
                      type="button"
                      onClick={() => setCartOpen(true)}
                      className="hover:text-[#E0BF7C] transition-colors cursor-pointer"
                    >
                      Shopping Bag
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveBoutique(BOUTIQUES[0])}
                      className="hover:text-[#E0BF7C] transition-colors cursor-pointer"
                    >
                      Book Consultation
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveProduct(FRAGRANCES[1])}
                      className="hover:text-[#E0BF7C] transition-colors cursor-pointer"
                    >
                      Bottle Engraving
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <p className="text-xs text-[#F4F0E8] font-medium tracking-[0.04em]">
                Seasonal Dispatch
              </p>
              <p className="text-xs text-[#938A7C] leading-relaxed">
                Receive notes on new harvest releases and private salon invitations.
              </p>
              {newsletterSubscribed ? (
                <div className="inline-flex items-center gap-2 py-2.5 text-xs text-[#E0BF7C]">
                  <Check className="w-4 h-4" strokeWidth={1.8} />
                  Thank you — you are on the private dispatch list.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2 pt-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="flex-1 min-w-0 px-3.5 py-2.5 bg-[#141210] border border-[rgba(244,240,232,0.14)] text-xs text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 bg-[#C9A45C] text-[#0E0D0C] text-xs font-medium tracking-[0.04em] hover:bg-[#E0BF7C] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#938A7C]">
            <p>© 2026 Maison Solène Parfums. All rights reserved.</p>
            <p>Demo storefront · Complimentary delivery over $250</p>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <ProductModal
        fragrance={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleModalAdd}
        onBuyNow={handleBuyNow}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        selectedSamples={selectedSamples}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onToggleSample={handleToggleSample}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cartItems}
        selectedSamples={selectedSamples}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={handleOrderComplete}
      />

      <BoutiqueModal boutique={activeBoutique} onClose={() => setActiveBoutique(null)} />

      {/* Subtle Add-to-Bag Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 px-5 py-3 bg-[#1A1714] border border-[#C9A45C]/65 text-xs text-[#F4F0E8] shadow-2xl flex items-center gap-4 animate-toast-enter"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => {
              setToast(null);
              setCartOpen(true);
            }}
            className="text-[#E0BF7C] underline underline-offset-4 hover:text-[#F4F0E8] transition-colors whitespace-nowrap cursor-pointer"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
