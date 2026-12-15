import { useEffect, useState } from 'react';
import { ArrowRight, Check, Ruler, Layers } from 'lucide-react';
import {
  CAPSULE_ITEMS,
  EDITORIAL_IMAGES,
  PROPORTION_MODES,
  type CapsuleItem,
  type ProportionMode,
} from '../data/editorialData';
import { EditorialImage } from './EditorialImage';

interface StylingGuidesProps {
  onTryPreset: (presetId: string) => void;
}

const CAPSULE_STORAGE_KEY = 'the_edit_capsule_owned_v1';

export function StylingGuides({ onTryPreset }: StylingGuidesProps) {
  const [activeGuide, setActiveGuide] = useState<'proportion' | 'capsule'>('proportion');
  const [selectedModeId, setSelectedModeId] = useState<ProportionMode['id']>('one-third-two-thirds');
  const [showGridOverlay, setShowGridOverlay] = useState(true);
  const [capsuleCategory, setCapsuleCategory] = useState<'All' | CapsuleItem['category']>('All');
  const [ownedIds, setOwnedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(CAPSULE_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['cap-2', 'cap-4', 'cap-7'];
    } catch {
      return ['cap-2', 'cap-4', 'cap-7'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CAPSULE_STORAGE_KEY, JSON.stringify(ownedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [ownedIds]);

  const activeMode =
    PROPORTION_MODES.find((m) => m.id === selectedModeId) ?? PROPORTION_MODES[0];

  const toggleOwned = (id: string) => {
    setOwnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const filteredCapsule =
    capsuleCategory === 'All'
      ? CAPSULE_ITEMS
      : CAPSULE_ITEMS.filter((item) => item.category === capsuleCategory);

  const capsuleCategories: ('All' | CapsuleItem['category'])[] = [
    'All',
    'Tailoring',
    'Knitwear & Tops',
    'Bottoms',
    'Leather & Footwear',
  ];

  // Visual breakline vertical position for the lookbook overlay (mapped roughly shoulder-to-ankle)
  const breakLinePercent =
    activeMode.id === 'one-third-two-thirds'
      ? 43
      : activeMode.id === 'two-thirds-one-third'
        ? 67
        : 54;

  return (
    <section id="styling-guides" className="py-20 lg:py-28 border-t border-[#E2DDD8]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Heading & Guide Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E2DDD8]">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.16em] text-[#6B0F1A] mb-3">
              01 · Practical Styling Manuals
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#111111] font-normal tracking-tight">
              The Grammar of Quiet Luxury
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5C5752] max-w-xl">
              Dressing well is an exercise in calibrated geometry and cloth longevity. Study our
              two foundational manuals: the 1/3–2/3 proportion system and the 12-piece interlocking
              capsule.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Styling Guide Manuals"
            className="flex items-center gap-1 bg-white border border-[#E2DDD8] p-1 self-start lg:self-end"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeGuide === 'proportion'}
              onClick={() => setActiveGuide('proportion')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeGuide === 'proportion'
                  ? 'bg-[#0D0D0D] text-[#FAF9F6]'
                  : 'text-[#5C5752] hover:text-[#111111]'
              }`}
            >
              <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
              1/3–2/3 Proportion Rule
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeGuide === 'capsule'}
              onClick={() => setActiveGuide('capsule')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeGuide === 'capsule'
                  ? 'bg-[#0D0D0D] text-[#FAF9F6]'
                  : 'text-[#5C5752] hover:text-[#111111]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              12-Piece Capsule Wardrobe
            </button>
          </div>
        </div>

        {/* GUIDE 1: 1/3 - 2/3 PROPORTION RULE */}
        {activeGuide === 'proportion' ? (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Visual Plate with Live Ratio Overlay */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative bg-white border border-[#E2DDD8] overflow-hidden aspect-[3/4] w-full flex-1">
                <EditorialImage
                  src={EDITORIAL_IMAGES.proportionGuide}
                  alt="Editorial silhouette illustrating the 1/3 to 2/3 styling proportion rule"
                  fallbackTitle="Proportion Plate"
                  fallbackSubtitle="1/3–2/3 Tailoring Ratio"
                  className="w-full h-full object-cover object-top"
                />

                {/* Optional Hairline Proportion Drafting Lines */}
                {showGridOverlay && (
                  <div
                    className="absolute inset-0 pointer-events-none transition-opacity duration-200"
                    aria-hidden="true"
                  >
                    {/* Top Reference Line (Shoulder) */}
                    <div
                      className="absolute left-4 right-4 border-t border-dashed border-[#111111]/45"
                      style={{ top: '22%' }}
                    >
                      <span className="inline-block bg-[#FAF9F6]/90 px-2 py-0.5 text-[10px] tracking-wider text-[#111111] tabular-nums">
                        SHOULDER AXIS
                      </span>
                    </div>

                    {/* Dynamic Break Line */}
                    <div
                      className="absolute left-3 right-3 border-t-2 border-[#6B0F1A] transition-all duration-300"
                      style={{ top: `${breakLinePercent}%` }}
                    >
                      <div className="flex items-center justify-between -mt-6">
                        <span className="bg-[#6B0F1A] text-[#FAF9F6] px-2.5 py-0.5 text-[11px] font-medium tracking-wider tabular-nums">
                          VISUAL BREAK · {activeMode.ratioDisplay}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Hem Line */}
                    <div
                      className="absolute left-4 right-4 border-t border-dashed border-[#111111]/45"
                      style={{ top: '91%' }}
                    >
                      <span className="inline-block bg-[#FAF9F6]/90 px-2 py-0.5 text-[10px] tracking-wider text-[#111111] tabular-nums -mt-5">
                        HEM FLOOR LINE
                      </span>
                    </div>
                  </div>
                )}

                {/* Overlay Toggle Control */}
                <button
                  type="button"
                  onClick={() => setShowGridOverlay((prev) => !prev)}
                  className="absolute bottom-4 right-4 bg-[#0D0D0D]/90 hover:bg-[#0D0D0D] text-[#FAF9F6] px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                >
                  {showGridOverlay ? 'Hide Ratio Lines' : 'Show Ratio Lines'}
                </button>
              </div>
              <p className="mt-3 text-xs font-serif italic text-[#5C5752]">
                Fig. 02 — Cropped obsidian wool spencer paired with ultra-high-waisted ivory wide
                trousers to anchor the upper third.
              </p>
            </div>

            {/* Right Interactive Proportion Lab */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-[#E2DDD8] p-6 sm:p-8 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-6 border-b border-[#E2DDD8]">
                  <span className="text-xs tracking-[0.14em] text-[#5C5752]">
                    INTERACTIVE RATIO STUDY
                  </span>
                  <span className="text-xs font-medium text-[#6B0F1A] tabular-nums">
                    {activeMode.ratioDisplay} · {activeMode.verdict}
                  </span>
                </div>

                {/* Ratio Mode Selector Buttons */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {PROPORTION_MODES.map((mode) => {
                    const isSelected = mode.id === activeMode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSelectedModeId(mode.id)}
                        className={`text-left p-4 border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#6B0F1A] bg-[#FAF9F6]'
                            : 'border-[#E2DDD8] bg-white hover:border-[#111111]'
                        }`}
                      >
                        <p className="text-xs text-[#5C5752] tabular-nums">{mode.ratioDisplay}</p>
                        <p className="mt-1 font-serif text-base text-[#111111] font-medium">
                          {mode.label}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Visual Ratio Bar Diagram */}
                <div className="mt-8">
                  <div className="flex items-center justify-between text-xs text-[#5C5752] mb-2 tabular-nums">
                    <span>Upper Garment Zone ({activeMode.topPercent}%)</span>
                    <span>Lower Garment Zone ({activeMode.bottomPercent}%)</span>
                  </div>
                  <div className="h-3 w-full bg-[#FAF9F6] border border-[#E2DDD8] flex overflow-hidden">
                    <div
                      className="h-full bg-[#0D0D0D] transition-all duration-300"
                      style={{ width: `${activeMode.topPercent}%` }}
                    />
                    <div
                      className="h-full bg-[#6B0F1A]/20 border-l-2 border-[#6B0F1A] transition-all duration-300"
                      style={{ width: `${activeMode.bottomPercent}%` }}
                    />
                  </div>
                </div>

                {/* Detailed Guidance */}
                <div className="mt-8 space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#111111]">
                    {activeMode.label}: {activeMode.verdict}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#2C2A28]">{activeMode.summary}</p>
                  <p className="text-sm leading-relaxed text-[#5C5752]">
                    <span className="font-medium text-[#111111]">Atelier Execution:</span>{' '}
                    {activeMode.silhouetteNote}
                  </p>
                </div>

                {/* Tailoring Spec Table */}
                <dl className="mt-8 border-t border-b border-[#E2DDD8] divide-y divide-[#E2DDD8]">
                  {activeMode.tailoringSpecs.map((spec) => (
                    <div key={spec.metric} className="py-3.5 flex items-center justify-between gap-4">
                      <dt className="text-xs text-[#5C5752]">{spec.metric}</dt>
                      <dd className="text-sm font-medium text-[#111111] text-right tabular-nums">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Action Footer */}
              <div className="mt-8 pt-6 border-t border-[#E2DDD8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#5C5752]">Reference Uniform</p>
                  <p className="text-sm font-medium text-[#111111] mt-0.5">
                    {activeMode.formulaExample}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onTryPreset(activeMode.presetId)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#6B0F1A] hover:bg-[#4A0810] text-[#FAF9F6] text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Test in Fitting Room
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* GUIDE 2: 12-PIECE CAPSULE WARDROBE */
          <div className="mt-12 space-y-10">
            {/* Editorial Top Spread */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch bg-white border border-[#E2DDD8]">
              <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto">
                <EditorialImage
                  src={EDITORIAL_IMAGES.capsuleWardrobe}
                  alt="Overhead editorial flatlay of a quiet luxury capsule wardrobe on travertine stone"
                  fallbackTitle="The 12-Piece Capsule"
                  fallbackSubtitle="Cloth Weight Over Closet Volume"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#5C5752] tabular-nums pb-4 border-b border-[#E2DDD8]">
                    <span>WARDROBE ARCHITECTURE</span>
                    <span className="text-[#6B0F1A] font-medium">
                      {ownedIds.length} / {CAPSULE_ITEMS.length} PIECES IN YOUR CLOSET
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-2xl sm:text-3xl text-[#111111]">
                    Twelve Interlocking Pieces. Four Disciplined Tones.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#5C5752]">
                    Built around Obsidian, Warm Ivory, Camel, and Oxblood leather, each piece
                    below is chosen for multi-season drape and effortless pairing. Check off what
                    you already own to audit your personal quiet luxury foundation.
                  </p>
                </div>

                {/* Progress Meter */}
                <div className="mt-6 pt-6 border-t border-[#E2DDD8] space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#111111] font-medium">Capsule Completion</span>
                    <span className="text-[#5C5752] tabular-nums">
                      {Math.round((ownedIds.length / CAPSULE_ITEMS.length) * 100)}% Complete
                    </span>
                  </div>
                  <div className="h-2 w-full bg-[#FAF9F6] border border-[#E2DDD8]">
                    <div
                      className="h-full bg-[#6B0F1A] transition-all duration-300"
                      style={{ width: `${(ownedIds.length / CAPSULE_ITEMS.length) * 100}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-xs text-[#5C5752]">
                      Estimated combinations: <strong className="text-[#111111] tabular-nums">36+ looks</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => onTryPreset('milanese-drape')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B0F1A] hover:text-[#4A0810] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                    >
                      Style Capsule in Fitting Room
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Category Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter capsule pieces by category"
                className="flex flex-wrap items-center gap-1 bg-white border border-[#E2DDD8] p-1"
              >
                {capsuleCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={capsuleCategory === cat}
                    onClick={() => setCapsuleCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      capsuleCategory === cat
                        ? 'bg-[#0D0D0D] text-[#FAF9F6]'
                        : 'text-[#5C5752] hover:text-[#111111]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              {ownedIds.length > 0 && (
                <button
                  type="button"
                  onClick={() => setOwnedIds([])}
                  className="text-xs text-[#5C5752] hover:text-[#6B0F1A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Reset Checklist
                </button>
              )}
            </div>

            {/* 12-Piece Checklist Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCapsule.map((item) => {
                const isOwned = ownedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className={`bg-white border p-6 flex flex-col justify-between transition-colors ${
                      isOwned ? 'border-[#6B0F1A]' : 'border-[#E2DDD8]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-[#5C5752]">
                        <span className="tabular-nums">
                          {item.number} · {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            className="w-3 h-3 border border-[#E2DDD8] inline-block"
                            style={{ backgroundColor: item.colorHex }}
                            aria-hidden="true"
                          />
                          {item.color}
                        </span>
                      </div>

                      <h4 className="mt-3 font-serif text-xl text-[#111111] font-medium">
                        {item.name}
                      </h4>

                      <p className="mt-1.5 text-xs text-[#6B0F1A]">
                        {item.fabric} · {item.maisonReference}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#5C5752]">
                        {item.stylingNote}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#E2DDD8] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => toggleOwned(item.id)}
                        aria-pressed={isOwned}
                        className={`inline-flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          isOwned
                            ? 'text-[#6B0F1A]'
                            : 'text-[#5C5752] hover:text-[#111111]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 border flex items-center justify-center transition-colors ${
                            isOwned
                              ? 'bg-[#6B0F1A] border-[#6B0F1A] text-[#FAF9F6]'
                              : 'border-[#C9C1B4] bg-white'
                          }`}
                        >
                          {isOwned && <Check className="w-3 h-3" aria-hidden="true" />}
                        </span>
                        {isOwned ? 'In My Wardrobe' : 'Mark as Owned'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
