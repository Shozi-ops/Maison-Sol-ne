import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, Check, CreditCard, Lock, Truck, X } from 'lucide-react';
import {
  COMPLIMENTARY_SAMPLES,
  FRAGRANCES,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  formatCurrency,
} from '../data/catalog';
import { CartItem, CheckoutFormData, CompletedOrder } from '../types';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  selectedSamples: string[];
  onClose: () => void;
  onOrderComplete: (order: CompletedOrder) => void;
}

const INITIAL_FORM: CheckoutFormData = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  country: 'United States',
  paymentMethod: 'card',
  cardNumber: '',
  cardExpiry: '',
  cardCvc: '',
  giftMessage: '',
};

function formatCardNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
}

export function CheckoutModal({
  open,
  items,
  selectedSamples,
  onClose,
  onOrderComplete,
}: CheckoutModalProps) {
  const [step, setStep] = useState<'shipping' | 'payment' | 'confirmed'>('shipping');
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<CompletedOrder | null>(null);

  useEffect(() => {
    if (!open) return;
    setStep('shipping');
    setError('');
    setCompletedOrder(null);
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
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;

  const updateField = <K extends keyof CheckoutFormData>(key: K, value: CheckoutFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const handleShippingNext = (e: FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.address.trim() || !form.city.trim()) {
      setError('Please complete all required shipping fields.');
      return;
    }
    setError('');
    setStep('payment');
  };

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (form.paymentMethod === 'card') {
      const digits = form.cardNumber.replace(/\D/g, '');
      if (digits.length < 12) {
        setError('Please enter a valid demo card number (12–16 digits).');
        return;
      }
      if (!form.cardExpiry.trim() || form.cardCvc.replace(/\D/g, '').length < 3) {
        setError('Please enter the demo expiry date and security code.');
        return;
      }
    }

    const orderNum = `MS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const cardDigits = form.cardNumber.replace(/\D/g, '');
    const sampleNames = selectedSamples
      .map((id) => COMPLIMENTARY_SAMPLES.find((s) => s.id === id)?.name)
      .filter((name): name is string => Boolean(name));

    const order: CompletedOrder = {
      orderNumber: orderNum,
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      estimatedDispatch: 'Ships within 1–2 business days',
      customerName: form.fullName.trim(),
      email: form.email.trim(),
      shippingAddress: `${form.address.trim()}, ${form.city.trim()} ${form.postalCode.trim()}, ${form.country}`,
      paymentMethod: form.paymentMethod,
      cardLastFour: form.paymentMethod === 'card' ? cardDigits.slice(-4) : undefined,
      items: [...items],
      samples: sampleNames,
      subtotal,
      shipping,
      total,
      giftMessage: form.giftMessage.trim() || undefined,
    };

    setCompletedOrder(order);
    setStep('confirmed');
    onOrderComplete(order);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6 bg-black/82 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
    >
      <div
        className="w-full max-w-5xl max-h-screen sm:max-h-[92vh] overflow-y-auto bg-[#161412] border border-[rgba(244,240,232,0.14)] animate-modal-enter"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-6 md:px-10 py-5 border-b border-[rgba(244,240,232,0.1)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <h2 id="checkout-title" className="font-display text-2xl md:text-3xl text-[#F4F0E8]">
              {step === 'confirmed' ? 'Order Confirmed' : 'Checkout'}
            </h2>
            {step !== 'confirmed' && (
              <div className="hidden sm:flex items-center gap-3 text-xs">
                <span className={step === 'shipping' ? 'text-[#E0BF7C]' : 'text-[#938A7C]'}>
                  01. Shipping
                </span>
                <span className="text-[#6B645A]">/</span>
                <span className={step === 'payment' ? 'text-[#E0BF7C]' : 'text-[#938A7C]'}>
                  02. Payment
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 inline-flex items-center justify-center text-[#938A7C] hover:text-[#F4F0E8] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {step === 'confirmed' && completedOrder ? (
          <div className="p-6 md:p-12 max-w-2xl mx-auto">
            <div className="text-center pb-8 border-b border-[rgba(244,240,232,0.1)]">
              <div className="w-12 h-12 mx-auto rounded-full border border-[#C9A45C] text-[#C9A45C] flex items-center justify-center mb-4">
                <Check className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <p className="text-xs tracking-[0.06em] text-[#C9A45C] tabular-nums">
                Order #{completedOrder.orderNumber} Confirmed — Preparing Shipment
              </p>
              <h3 className="font-display text-4xl text-[#F4F0E8] mt-2">
                Thank you, {completedOrder.customerName}
              </h3>
              <p className="text-sm text-[#C5BDB0] mt-3 leading-relaxed">
                A demo receipt summary for {completedOrder.email} is displayed below.
                No real charge was processed.
              </p>
            </div>

            <div className="py-6 space-y-5 text-sm border-b border-[rgba(244,240,232,0.1)]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="block text-[#938A7C] mb-1">Shipping Destination</span>
                  <p className="text-[#F4F0E8] leading-relaxed">{completedOrder.shippingAddress}</p>
                </div>
                <div>
                  <span className="block text-[#938A7C] mb-1">Payment &amp; Dispatch</span>
                  <p className="text-[#F4F0E8]">
                    {completedOrder.paymentMethod === 'card'
                      ? `Demo Card ending in ${completedOrder.cardLastFour}`
                      : 'Cash on Delivery'}
                  </p>
                  <p className="text-[#938A7C] mt-0.5">{completedOrder.estimatedDispatch}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[rgba(244,240,232,0.08)] space-y-2.5">
                {completedOrder.items.map((item) => {
                  const fragrance = FRAGRANCES.find((f) => f.id === item.fragranceId);
                  return (
                    <div key={item.key} className="flex justify-between text-xs">
                      <span className="text-[#C5BDB0]">
                        {fragrance?.name ?? 'Fragrance'} ({item.sizeMl} ml) × {item.quantity}
                        {item.monogram ? ` · Engraved ${item.monogram}` : ''}
                      </span>
                      <span className="tabular-nums text-[#F4F0E8]">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  );
                })}
                {completedOrder.samples.length > 0 && (
                  <p className="text-xs text-[#938A7C]">
                    Complimentary vials: {completedOrder.samples.join(', ')}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[rgba(244,240,232,0.08)] space-y-1.5 text-xs">
                <div className="flex justify-between text-[#C5BDB0]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#F4F0E8]">
                    {formatCurrency(completedOrder.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-[#C5BDB0]">
                  <span>Express Delivery</span>
                  <span className="tabular-nums text-[#F4F0E8]">
                    {completedOrder.shipping === 0
                      ? 'Complimentary'
                      : formatCurrency(completedOrder.shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-medium text-[#F4F0E8] pt-2">
                  <span>Total</span>
                  <span className="tabular-nums text-[#E0BF7C]">
                    {formatCurrency(completedOrder.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-8 text-center">
              <button
                type="button"
                onClick={onClose}
                className="px-8 py-3 bg-[#C9A45C] text-[#0E0D0C] text-[13px] font-medium tracking-[0.04em] hover:bg-[#E0BF7C] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Form Column */}
            <div className="lg:col-span-7 p-6 md:p-10 border-b lg:border-b-0 lg:border-r border-[rgba(244,240,232,0.1)]">
              {error && (
                <div
                  role="alert"
                  className="mb-5 px-4 py-3 border border-[#C9A45C]/60 bg-[#C9A45C]/10 text-xs text-[#E0BF7C]"
                >
                  {error}
                </div>
              )}

              {step === 'shipping' ? (
                <form onSubmit={handleShippingNext} className="space-y-4">
                  <h3 className="font-display text-2xl text-[#F4F0E8] mb-1">
                    Contact &amp; Shipping Address
                  </h3>
                  <p className="text-xs text-[#938A7C] mb-4">
                    Demo storefront checkout — no real payment or shipping will occur.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="co-name" className="block text-xs text-[#C5BDB0] mb-1.5">
                        Full name *
                      </label>
                      <input
                        id="co-name"
                        required
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Claire Laurent"
                        className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="co-email" className="block text-xs text-[#C5BDB0] mb-1.5">
                        Email address *
                      </label>
                      <input
                        id="co-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="claire@example.com"
                        className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="co-phone" className="block text-xs text-[#C5BDB0] mb-1.5">
                      Phone number
                    </label>
                    <input
                      id="co-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none tabular-nums"
                    />
                  </div>

                  <div>
                    <label htmlFor="co-address" className="block text-xs text-[#C5BDB0] mb-1.5">
                      Street address *
                    </label>
                    <input
                      id="co-address"
                      required
                      value={form.address}
                      onChange={(e) => updateField('address', e.target.value)}
                      placeholder="420 Mercer Street, Apt 4B"
                      className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="co-city" className="block text-xs text-[#C5BDB0] mb-1.5">
                        City *
                      </label>
                      <input
                        id="co-city"
                        required
                        value={form.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        placeholder="New York"
                        className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="co-postal" className="block text-xs text-[#C5BDB0] mb-1.5">
                        Postal code
                      </label>
                      <input
                        id="co-postal"
                        value={form.postalCode}
                        onChange={(e) => updateField('postalCode', e.target.value)}
                        placeholder="10012"
                        className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none tabular-nums"
                      />
                    </div>
                    <div>
                      <label htmlFor="co-country" className="block text-xs text-[#C5BDB0] mb-1.5">
                        Country
                      </label>
                      <select
                        id="co-country"
                        value={form.country}
                        onChange={(e) => updateField('country', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] focus:border-[#C9A45C] focus:outline-none"
                      >
                        <option>United States</option>
                        <option>France</option>
                        <option>United Kingdom</option>
                        <option>Japan</option>
                        <option>Canada</option>
                        <option>South Africa</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="co-gift" className="block text-xs text-[#C5BDB0] mb-1.5">
                      Complimentary gift card message (optional)
                    </label>
                    <input
                      id="co-gift"
                      value={form.giftMessage}
                      onChange={(e) => updateField('giftMessage', e.target.value)}
                      placeholder="Handwritten on cotton cream stationery"
                      className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#C9A45C] text-[#0E0D0C] text-[13px] font-medium tracking-[0.04em] hover:bg-[#E0BF7C] transition-colors cursor-pointer"
                    >
                      Continue to Payment
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handlePlaceOrder} className="space-y-5">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="inline-flex items-center gap-2 text-xs text-[#C5BDB0] hover:text-[#E0BF7C] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Back to shipping details
                  </button>

                  <div>
                    <h3 className="font-display text-2xl text-[#F4F0E8]">
                      Payment Method
                    </h3>
                    <p className="text-xs text-[#938A7C] mt-1">
                      Simulated checkout — enter any placeholder digits to test confirmation.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => updateField('paymentMethod', 'card')}
                      className={`p-4 border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                        form.paymentMethod === 'card'
                          ? 'border-[#C9A45C] bg-[#C9A45C]/12 text-[#F4F0E8]'
                          : 'border-[rgba(244,240,232,0.14)] text-[#B8AFA2] hover:border-[rgba(244,240,232,0.3)]'
                      }`}
                    >
                      <CreditCard className="w-4 h-4 shrink-0 text-[#C9A45C]" strokeWidth={1.6} />
                      <span className="text-xs font-medium">Card Payment</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateField('paymentMethod', 'cod')}
                      className={`p-4 border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                        form.paymentMethod === 'cod'
                          ? 'border-[#C9A45C] bg-[#C9A45C]/12 text-[#F4F0E8]'
                          : 'border-[rgba(244,240,232,0.14)] text-[#B8AFA2] hover:border-[rgba(244,240,232,0.3)]'
                      }`}
                    >
                      <Truck className="w-4 h-4 shrink-0 text-[#C9A45C]" strokeWidth={1.6} />
                      <span className="text-xs font-medium">Cash on Delivery</span>
                    </button>
                  </div>

                  {form.paymentMethod === 'card' ? (
                    <div className="space-y-4 pt-2">
                      <div>
                        <label htmlFor="co-card" className="block text-xs text-[#C5BDB0] mb-1.5">
                          Demo card number
                        </label>
                        <input
                          id="co-card"
                          inputMode="numeric"
                          value={form.cardNumber}
                          onChange={(e) => updateField('cardNumber', formatCardNumber(e.target.value))}
                          placeholder="4242 4242 4242 4242"
                          className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none tabular-nums"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="co-expiry" className="block text-xs text-[#C5BDB0] mb-1.5">
                            Expiry (MM / YY)
                          </label>
                          <input
                            id="co-expiry"
                            inputMode="numeric"
                            value={form.cardExpiry}
                            onChange={(e) => updateField('cardExpiry', formatExpiry(e.target.value))}
                            placeholder="08 / 29"
                            className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none tabular-nums"
                          />
                        </div>
                        <div>
                          <label htmlFor="co-cvc" className="block text-xs text-[#C5BDB0] mb-1.5">
                            Security code
                          </label>
                          <input
                            id="co-cvc"
                            inputMode="numeric"
                            maxLength={4}
                            value={form.cardCvc}
                            onChange={(e) =>
                              updateField('cardCvc', e.target.value.replace(/\D/g, '').slice(0, 4))
                            }
                            placeholder="482"
                            className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none tabular-nums"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 bg-[#11100E] border border-[rgba(244,240,232,0.1)] text-xs text-[#C5BDB0] leading-relaxed">
                      Pay <span className="text-[#E0BF7C] tabular-nums">{formatCurrency(total)}</span> upon
                      courier arrival. Please ensure your phone number and street address are accurate
                      for courier confirmation.
                    </div>
                  )}

                  <div className="pt-3 space-y-2.5">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-[#C9A45C] text-[#0E0D0C] text-[13px] font-medium tracking-[0.04em] hover:bg-[#E0BF7C] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer tabular-nums"
                    >
                      <Lock className="w-3.5 h-3.5" strokeWidth={1.8} />
                      Place Demo Order · {formatCurrency(total)}
                    </button>
                    <p className="text-[11px] text-[#938A7C] text-center">
                      No real payment is processed in this demo storefront.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Order Summary Column */}
            <aside className="lg:col-span-5 p-6 md:p-10 bg-[#12100E] flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.06em] text-[#C9A45C] mb-5">
                  Order Summary
                </p>
                <ul className="space-y-4 pb-6 border-b border-[rgba(244,240,232,0.1)]">
                  {items.map((item) => {
                    const fragrance = FRAGRANCES.find((f) => f.id === item.fragranceId);
                    if (!fragrance) return null;
                    return (
                      <li key={item.key} className="flex justify-between gap-4 text-xs">
                        <div>
                          <p className="font-display text-lg text-[#F4F0E8] leading-tight">
                            {fragrance.name}
                          </p>
                          <p className="text-[#938A7C] mt-0.5 tabular-nums">
                            {item.sizeMl} ml · Qty {item.quantity}
                            {item.monogram ? ` · ${item.monogram}` : ''}
                          </p>
                        </div>
                        <span className="text-[#F4F0E8] tabular-nums shrink-0 pt-1">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {selectedSamples.length > 0 && (
                  <div className="py-4 border-b border-[rgba(244,240,232,0.1)]">
                    <p className="text-xs text-[#938A7C] mb-1">Complimentary Discovery Vials</p>
                    <p className="text-xs text-[#C5BDB0]">
                      {selectedSamples
                        .map((id) => COMPLIMENTARY_SAMPLES.find((s) => s.id === id)?.name)
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                )}

                <div className="pt-5 space-y-2 text-xs">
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
                  <div className="flex justify-between text-base font-medium text-[#F4F0E8] pt-3 mt-3 border-t border-[rgba(244,240,232,0.1)]">
                    <span>Total</span>
                    <span className="font-display text-2xl text-[#E0BF7C] tabular-nums">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-[#938A7C] mt-8 leading-relaxed">
                Presented in hand-wrapped obsidian linen coffrets sealed with gold foil wax.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
