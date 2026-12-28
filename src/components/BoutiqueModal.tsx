import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { Boutique } from '../types';

interface BoutiqueModalProps {
  boutique: Boutique | null;
  onClose: () => void;
}

const TIME_SLOTS = ['11:00 AM', '1:30 PM', '3:30 PM', '5:00 PM'];

export function BoutiqueModal({ boutique, onClose }: BoutiqueModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('2027-01-12');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!boutique) return;
    setConfirmed(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [boutique, onClose]);

  if (!boutique) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setConfirmed(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="boutique-modal-title"
    >
      <div
        className="w-full max-w-lg bg-[#161412] border border-[rgba(244,240,232,0.14)] p-6 md:p-8 animate-modal-enter max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgba(244,240,232,0.1)]">
          <div>
            <p className="text-xs tracking-[0.05em] text-[#C9A45C]">
              Private Consultation · {boutique.district}
            </p>
            <h3
              id="boutique-modal-title"
              className="font-display text-3xl text-[#F4F0E8] mt-1"
            >
              {boutique.city} Salon
            </h3>
            <p className="text-xs text-[#938A7C] mt-1">{boutique.address}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 inline-flex items-center justify-center text-[#938A7C] hover:text-[#F4F0E8] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {confirmed ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-11 h-11 mx-auto rounded-full border border-[#C9A45C] text-[#C9A45C] flex items-center justify-center">
              <Check className="w-5 h-5" strokeWidth={1.8} />
            </div>
            <h4 className="font-display text-2xl text-[#F4F0E8]">
              Appointment Requested
            </h4>
            <p className="text-sm text-[#C5BDB0] max-w-sm mx-auto leading-relaxed">
              Thank you, {name}. Our {boutique.city} specialist will confirm your private
              consultation for{' '}
              <span className="text-[#F4F0E8] tabular-nums">
                {date} at {timeSlot}
              </span>{' '}
              via {email}.
            </p>
            <p className="text-xs text-[#938A7C]">
              Demo booking — no external invitation was sent.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 bg-[#C9A45C] text-[#0E0D0C] text-xs font-medium tracking-[0.04em] hover:bg-[#E0BF7C] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-[#C5BDB0] mb-1.5" htmlFor="consult-name">
                  Full name
                </label>
                <input
                  id="consult-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Camille Moreau"
                  className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-[#C5BDB0] mb-1.5" htmlFor="consult-email">
                  Email address
                </label>
                <input
                  id="consult-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camille@example.com"
                  className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#C5BDB0] mb-1.5" htmlFor="consult-date">
                Preferred date
              </label>
              <input
                id="consult-date"
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] focus:border-[#C9A45C] focus:outline-none tabular-nums"
              />
            </div>

            <div>
              <span className="block text-xs text-[#C5BDB0] mb-2">Preferred time</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`py-2 px-2 text-xs tabular-nums border transition-colors cursor-pointer ${
                      timeSlot === slot
                        ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#E0BF7C]'
                        : 'border-[rgba(244,240,232,0.12)] text-[#C5BDB0] hover:border-[rgba(244,240,232,0.3)]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#C5BDB0] mb-1.5" htmlFor="consult-note">
                Fragrance preferences (optional)
              </label>
              <textarea
                id="consult-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Woody accords, gifting, or engraving inquiry"
                className="w-full px-3.5 py-2.5 bg-[#0E0D0C] border border-[rgba(244,240,232,0.14)] text-sm text-[#F4F0E8] placeholder:text-[#6B645A] focus:border-[#C9A45C] focus:outline-none resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs text-[#C5BDB0] hover:text-[#F4F0E8] transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#C9A45C] text-[#0E0D0C] text-xs font-medium tracking-[0.04em] hover:bg-[#E0BF7C] transition-colors cursor-pointer"
              >
                Request Appointment
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
