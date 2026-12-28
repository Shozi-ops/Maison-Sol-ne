import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FRAGRANCES, NOTE_PROFILES, formatCurrency } from '../data/catalog';
import { Fragrance } from '../types';
import { ResilientImage } from './ResilientImage';

interface OlfactoryExplorerProps {
  onSelectFragrance: (fragrance: Fragrance) => void;
}

const TIERS = ['All Notes', 'Top', 'Heart', 'Base'] as const;

export function OlfactoryExplorer({ onSelectFragrance }: OlfactoryExplorerProps) {
  const [selectedTier, setSelectedTier] = useState<(typeof TIERS)[number]>('All Notes');
  const [activeNoteId, setActiveNoteId] = useState<string>('saffron');

  const visibleNotes =
    selectedTier === 'All Notes'
      ? NOTE_PROFILES
      : NOTE_PROFILES.filter((note) => note.tier === selectedTier);

  const activeNote =
    NOTE_PROFILES.find((n) => n.id === activeNoteId) ?? visibleNotes[0] ?? NOTE_PROFILES[0];

  const matchingFragrances = FRAGRANCES.filter((f) => f.keyNoteIds.includes(activeNote.id));

  const handleTierChange = (tier: (typeof TIERS)[number]) => {
    setSelectedTier(tier);
    const nextNotes = tier === 'All Notes' ? NOTE_PROFILES : NOTE_PROFILES.filter((n) => n.tier === tier);
    if (!nextNotes.some((n) => n.id === activeNoteId) && nextNotes.length > 0) {
      setActiveNoteId(nextNotes[0].id);
    }
  };

  return (
    <section
      id="notes"
      className="border-t border-[rgba(244,240,232,0.1)] py-20 md:py-28 bg-[#12100E]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[rgba(244,240,232,0.1)]">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.06em] text-[#C9A45C] mb-3">
              02 · Olfactory Index
            </p>
            <h2
              className="font-display text-3xl md:text-[44px] font-normal leading-[1.12] text-[#F4F0E8]"
              style={{ textWrap: 'balance' }}
            >
              Raw materials gathered at peak harvest
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter notes by pyramid tier"
            className="inline-flex items-center gap-1 p-1 bg-[#1B1815] border border-[rgba(244,240,232,0.08)] self-start lg:self-auto"
          >
            {TIERS.map((tier) => {
              const active = selectedTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTierChange(tier)}
                  className={`px-3.5 py-2 text-xs font-medium tracking-[0.03em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#C9A45C] text-[#0E0D0C]'
                      : 'text-[#C5BDB0] hover:text-[#F4F0E8]'
                  }`}
                >
                  {tier}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split: Left Note Ledger / Right Matching Creations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 items-start">
          {/* Note selector list */}
          <div className="lg:col-span-6 divide-y divide-[rgba(244,240,232,0.08)] border-b border-[rgba(244,240,232,0.08)]">
            {visibleNotes.map((note) => {
              const isSelected = note.id === activeNote.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setActiveNoteId(note.id)}
                  className={`w-full text-left py-5 px-4 transition-colors duration-200 flex items-baseline justify-between gap-4 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1B1815]'
                      : 'hover:bg-[#181512]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-display text-2xl transition-colors ${
                          isSelected ? 'text-[#E0BF7C]' : 'text-[#F4F0E8]'
                        }`}
                      >
                        {note.name}
                      </span>
                      <span className="text-xs text-[#938A7C] whitespace-nowrap">
                        {note.tier} note
                      </span>
                    </div>
                    <p className="text-sm text-[#B8AFA2] mt-1 leading-relaxed">
                      {note.character}
                    </p>
                  </div>
                  <span className="text-xs text-[#938A7C] shrink-0 hidden sm:inline">
                    {note.origin}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right detail panel showing perfumes with this note */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="pb-6 mb-6 border-b border-[rgba(244,240,232,0.1)]">
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-xs tracking-[0.04em] text-[#C9A45C]">
                  {activeNote.tier} Accord · {activeNote.origin}
                </p>
                <span className="text-xs text-[#938A7C] tabular-nums">
                  {matchingFragrances.length}{' '}
                  {matchingFragrances.length === 1 ? 'creation' : 'creations'}
                </span>
              </div>
              <h3 className="font-display text-3xl text-[#F4F0E8] mt-2">
                Composed with {activeNote.name}
              </h3>
            </div>

            <div className="space-y-4">
              {matchingFragrances.map((fragrance) => (
                <button
                  key={fragrance.id}
                  type="button"
                  onClick={() => onSelectFragrance(fragrance)}
                  className="group w-full flex items-center gap-5 p-3 bg-[#161412] border border-[rgba(244,240,232,0.08)] hover:border-[#C9A45C]/50 transition-colors duration-200 text-left cursor-pointer"
                >
                  <div className="w-24 aspect-[4/3] shrink-0 overflow-hidden bg-[#0E0D0C]">
                    <ResilientImage
                      src={fragrance.image}
                      alt={`${fragrance.name} flacon`}
                      objectPosition={fragrance.imagePosition}
                      fallbackTitle={fragrance.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#938A7C] tracking-[0.02em]">
                      {fragrance.code} · {fragrance.family}
                    </p>
                    <p className="font-display text-2xl text-[#F4F0E8] group-hover:text-[#E0BF7C] transition-colors truncate">
                      {fragrance.name}
                    </p>
                    <p className="text-xs text-[#B8AFA2] mt-0.5 tabular-nums">
                      From {formatCurrency(fragrance.sizes[0].price)} · {fragrance.concentration}
                    </p>
                  </div>
                  <span className="pr-2 text-[#938A7C] group-hover:text-[#C9A45C] transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.6} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Atelier Craftsmanship Metrics Strip */}
        <div
          id="atelier"
          className="mt-20 pt-14 border-t border-[rgba(244,240,232,0.1)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.06em] text-[#C9A45C] mb-3">
              03 · The Grasse Atelier
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-normal leading-[1.15] text-[#F4F0E8]"
              style={{ textWrap: 'balance' }}
            >
              Slow maceration, bottled by hand in small numbered batches
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <p className="text-[15px] leading-[1.7] text-[#C5BDB0] max-w-[65ch]">
              Every Maison Solène composition rests in dark glass vats between eight and twenty weeks
              before cold filtration and bottling. Working directly with multi-generational growers in
              Grasse, Calabria, and Tuscany allows each harvest to express subtle seasonal character
              without synthetic colorants or fixative shortcuts.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[rgba(244,240,232,0.1)]">
              <div>
                <p className="font-display text-3xl md:text-[34px] text-[#E0BF7C] tabular-nums leading-none">
                  20–30%
                </p>
                <p className="text-xs text-[#938A7C] mt-2">Fragrance oil concentration</p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-[34px] text-[#E0BF7C] tabular-nums leading-none">
                  20 wks
                </p>
                <p className="text-xs text-[#938A7C] mt-2">Maximum vat maceration</p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-[34px] text-[#E0BF7C] tabular-nums leading-none">
                  400
                </p>
                <p className="text-xs text-[#938A7C] mt-2">Flacons per numbered batch</p>
              </div>
              <div>
                <p className="font-display text-3xl md:text-[34px] text-[#E0BF7C] tabular-nums leading-none">
                  100%
                </p>
                <p className="text-xs text-[#938A7C] mt-2">Refillable crystal glass</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
