import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { MAISON_ARCHIVES, type MaisonArchive } from '../data/editorialData';
import { EditorialImage } from './EditorialImage';

interface MaisonArchivesProps {
  selectedMaisonId: string | null;
  onSelectMaison: (id: string | null) => void;
  onTryPreset: (presetId: string) => void;
}

function CustomArchivalPlate({ type, maison }: { type: NonNullable<MaisonArchive['customPlate']>; maison: MaisonArchive }) {
  if (type === 'the-row') {
    return (
      <div className="w-full h-full bg-[#F4F1EA] flex flex-col justify-between p-7 relative overflow-hidden">
        <div className="flex items-center justify-between text-[11px] tracking-[0.14em] text-[#5C5752]">
          <span>PLATE III · NEW YORK</span>
          <span className="tabular-nums">EST. 2006</span>
        </div>

        {/* Architectural drape & proportion study */}
        <svg viewBox="0 0 260 300" className="w-full max-w-[230px] mx-auto my-2" aria-hidden="true">
          <line x1="20" y1="30" x2="240" y2="30" stroke="#D5CFC7" strokeWidth="0.75" />
          <line x1="20" y1="115" x2="240" y2="115" stroke="#6B0F1A" strokeWidth="0.75" strokeDasharray="3 4" />
          <line x1="20" y1="275" x2="240" y2="275" stroke="#D5CFC7" strokeWidth="0.75" />
          {/* Minimalist garment architectural lines */}
          <path
            d="M84 44 L176 44 L196 112 L176 115 L178 272 L134 272 L130 156 L126 272 L82 272 L84 115 L64 112 Z"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.2"
          />
          <path d="M108 44 Q130 62 152 44" fill="none" stroke="#111111" strokeWidth="1" />
          <line x1="84" y1="115" x2="176" y2="115" stroke="#111111" strokeWidth="0.9" />
          <line x1="106" y1="115" x2="104" y2="272" stroke="#D5CFC7" strokeWidth="0.8" />
          <line x1="154" y1="115" x2="156" y2="272" stroke="#D5CFC7" strokeWidth="0.8" />
          <text x="236" y="109" textAnchor="end" fontSize="9" fill="#6B0F1A" fontFamily="Inter, sans-serif">
            1/3 WAIST
          </text>
          <text x="236" y="268" textAnchor="end" fontSize="9" fill="#5C5752" fontFamily="Inter, sans-serif">
            2/3 COLUMN
          </text>
        </svg>

        <div className="border-t border-[#E2DDD8] pt-3 flex items-center justify-between text-xs text-[#5C5752]">
          <span className="font-serif italic text-[#111111]">{maison.iconicPiece}</span>
          <span className="tabular-nums">01:02</span>
        </div>
      </div>
    );
  }

  if (type === 'bottega-veneta') {
    return (
      <div className="w-full h-full bg-[#141414] text-[#FAF9F6] flex flex-col justify-between p-7 relative overflow-hidden">
        <div className="flex items-center justify-between text-[11px] tracking-[0.14em] text-[#B8B1A8]">
          <span>PLATE IV · VICENZA</span>
          <span className="tabular-nums">EST. 1966</span>
        </div>

        {/* Geometric Intrecciato leather weave study */}
        <svg viewBox="0 0 260 280" className="w-full max-w-[235px] mx-auto my-2" aria-hidden="true">
          <defs>
            <pattern id="intrecciato" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="15" height="32" fill="#6B0F1A" />
              <rect x="16" width="15" height="32" fill="#4A0810" />
              <rect y="16" width="32" height="15" fill="#7D1420" fillOpacity="0.85" />
              <line x1="0" y1="15.5" x2="32" y2="15.5" stroke="#141414" strokeWidth="1.2" />
              <line x1="15.5" y1="0" x2="15.5" y2="32" stroke="#141414" strokeWidth="1.2" />
            </pattern>
          </defs>
          <rect x="24" y="20" width="212" height="240" fill="url(#intrecciato)" stroke="#E2DDD8" strokeOpacity="0.25" strokeWidth="1" />
          <rect x="38" y="34" width="184" height="212" fill="none" stroke="#FAF9F6" strokeOpacity="0.22" strokeWidth="0.75" />
        </svg>

        <div className="border-t border-white/15 pt-3 flex items-center justify-between text-xs text-[#C7C1B8]">
          <span className="font-serif italic text-[#FAF9F6]">Intrecciato Fettucce Study</span>
          <span className="tabular-nums">45° WEAVE</span>
        </div>
      </div>
    );
  }

  // Alexander McQueen: Savile Row Tailoring Chalk Pattern Study
  return (
    <div className="w-full h-full bg-[#0F0F0F] text-[#FAF9F6] flex flex-col justify-between p-7 relative overflow-hidden">
      <div className="flex items-center justify-between text-[11px] tracking-[0.14em] text-[#B8B1A8]">
        <span>PLATE VI · SAVILE ROW</span>
        <span className="tabular-nums">EST. 1992</span>
      </div>

      {/* Bespoke Savile Row chalk drafting diagram */}
      <svg viewBox="0 0 260 290" className="w-full max-w-[235px] mx-auto my-2" aria-hidden="true">
        {/* Drafting grid */}
        <line x1="130" y1="18" x2="130" y2="275" stroke="#FAF9F6" strokeOpacity="0.18" strokeDasharray="4 4" />
        <line x1="28" y1="74" x2="232" y2="74" stroke="#FAF9F6" strokeOpacity="0.15" />
        <line x1="28" y1="172" x2="232" y2="172" stroke="#961626" strokeWidth="0.9" strokeDasharray="3 3" />
        {/* Sculpted Spencer bodice drafting lines */}
        <path
          d="M54 58 L104 38 L130 96 L156 38 L206 58 L186 118 L166 172 L182 222 L130 208 L78 222 L94 172 L74 118 Z"
          fill="none"
          stroke="#FAF9F6"
          strokeWidth="1.25"
        />
        {/* Sharp peak lapels */}
        <path d="M104 38 L78 86 L130 132 L182 86 L156 38" fill="none" stroke="#961626" strokeWidth="1.4" />
        {/* Princess darts */}
        <path d="M98 76 Q106 144 96 214" fill="none" stroke="#FAF9F6" strokeOpacity="0.45" strokeWidth="0.85" />
        <path d="M162 76 Q154 144 164 214" fill="none" stroke="#FAF9F6" strokeOpacity="0.45" strokeWidth="0.85" />
        <circle cx="130" cy="148" r="2.5" fill="#FAF9F6" />
        <circle cx="130" cy="172" r="2.5" fill="#961626" />
        <text x="32" y="166" fontSize="8.5" fill="#C7C1B8" fontFamily="Inter, sans-serif">
          WAIST SUPPRESSION
        </text>
      </svg>

      <div className="border-t border-white/15 pt-3 flex items-center justify-between text-xs text-[#C7C1B8]">
        <span className="font-serif italic text-[#FAF9F6]">Bespoke Barathea Pattern</span>
        <span className="tabular-nums">DRAFT 06</span>
      </div>
    </div>
  );
}

export function MaisonArchives({
  selectedMaisonId,
  onSelectMaison,
  onTryPreset,
}: MaisonArchivesProps) {
  const [regionFilter, setRegionFilter] = useState<'All' | 'Paris' | 'Italy' | 'New York' | 'London'>('All');

  const filteredMaisons =
    regionFilter === 'All'
      ? MAISON_ARCHIVES
      : MAISON_ARCHIVES.filter((m) => m.regionFilter === regionFilter);

  const activeMaison = selectedMaisonId
    ? MAISON_ARCHIVES.find((m) => m.id === selectedMaisonId) ?? null
    : null;

  const filterRegions: ('All' | 'Paris' | 'Italy' | 'New York' | 'London')[] = [
    'All',
    'Paris',
    'Italy',
    'New York',
    'London',
  ];

  return (
    <section id="maison-archives" className="py-20 lg:py-28 border-t border-[#E2DDD8]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E2DDD8]">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.16em] text-[#6B0F1A] mb-3">
              02 · Permanent Collection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#111111] font-normal tracking-tight">
              The Maison Archives
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5C5752] max-w-xl">
              Six foundational houses that defined modern restraint—catalogued by silhouette
              architecture, signature fabric weight, and transferable daily styling codes.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter Maisons by city"
            className="flex flex-wrap items-center gap-1 bg-white border border-[#E2DDD8] p-1 self-start lg:self-end"
          >
            {filterRegions.map((region) => {
              const active = regionFilter === region;
              return (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRegionFilter(region)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0D0D0D] text-[#FAF9F6]'
                      : 'text-[#5C5752] hover:text-[#111111]'
                  }`}
                >
                  {region === 'All' ? 'All Houses' : region}
                </button>
              );
            })}
          </div>
        </div>

        {/* Archive Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMaisons.map((maison) => (
            <article
              key={maison.id}
              className="group bg-white border border-[#E2DDD8] flex flex-col transition-colors duration-200 hover:border-[#6B0F1A]"
            >
              {/* Visual Plate */}
              <button
                type="button"
                onClick={() => onSelectMaison(maison.id)}
                className="block w-full aspect-[3/4] overflow-hidden bg-[#F4F1EA] text-left cursor-pointer relative"
                aria-label={`Open ${maison.name} archival monograph`}
              >
                {maison.image ? (
                  <EditorialImage
                    src={maison.image}
                    alt={`${maison.name} archival silhouette — ${maison.iconicPiece}`}
                    fallbackTitle={maison.name}
                    fallbackSubtitle={maison.accessionCode}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                ) : maison.customPlate ? (
                  <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                    <CustomArchivalPlate type={maison.customPlate} maison={maison} />
                  </div>
                ) : null}
              </button>

              {/* Editorial Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5C5752] tabular-nums">
                    <span>{maison.accessionCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{maison.city}</span>
                    <span aria-hidden="true">·</span>
                    <span>Est. {maison.founded}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl text-[#111111] font-medium">
                    <button
                      type="button"
                      onClick={() => onSelectMaison(maison.id)}
                      className="text-left hover:text-[#6B0F1A] transition-colors cursor-pointer"
                    >
                      {maison.name}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5752]">
                    {maison.ethos}
                  </p>

                  <div className="mt-4 pt-4 border-t border-[#E2DDD8] text-xs text-[#5C5752] space-y-1">
                    <p>
                      <span className="text-[#111111] font-medium">Key Archive:</span>{' '}
                      {maison.iconicPiece} ({maison.iconicYear})
                    </p>
                  </div>
                </div>

                {/* Action Row */}
                <div className="mt-6 pt-4 border-t border-[#E2DDD8] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectMaison(maison.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] hover:text-[#6B0F1A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Read Monograph
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onTryPreset(maison.fittingPresetId)}
                    className="text-xs font-medium text-[#6B0F1A] hover:text-[#4A0810] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Try Silhouette
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Monograph Accession Detail Modal */}
      {activeMaison && (
        <div
          className="fixed inset-0 z-50 bg-[#0D0D0D]/70 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="maison-modal-title"
          onClick={() => onSelectMaison(null)}
        >
          <div
            className="bg-[#FAF9F6] border border-[#E2DDD8] w-full max-w-4xl max-h-[90vh] overflow-y-auto my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-10 bg-[#0D0D0D] text-[#FAF9F6] px-6 sm:px-8 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs tracking-wider text-[#C7C1B8] tabular-nums">
                <span>{activeMaison.accessionCode}</span>
                <span aria-hidden="true">·</span>
                <span>{activeMaison.city}</span>
              </div>
              <button
                type="button"
                onClick={() => onSelectMaison(null)}
                className="p-2 text-[#FAF9F6] hover:text-[#E2DDD8] transition-colors cursor-pointer"
                aria-label="Close monograph"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Visual Column */}
              <div className="md:col-span-5 bg-[#F4F1EA] border-b md:border-b-0 md:border-r border-[#E2DDD8]">
                <div className="aspect-[3/4] md:h-full w-full">
                  {activeMaison.image ? (
                    <EditorialImage
                      src={activeMaison.image}
                      alt={activeMaison.name}
                      fallbackTitle={activeMaison.name}
                      fallbackSubtitle={activeMaison.accessionCode}
                      className="w-full h-full object-cover"
                    />
                  ) : activeMaison.customPlate ? (
                    <CustomArchivalPlate type={activeMaison.customPlate} maison={activeMaison} />
                  ) : null}
                </div>
              </div>

              {/* Monograph Content */}
              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6">
                <div>
                  <p className="text-xs text-[#6B0F1A] tracking-[0.14em]">
                    House Monograph · Founded {activeMaison.founded}
                  </p>
                  <h3
                    id="maison-modal-title"
                    className="mt-2 font-serif text-3xl sm:text-4xl text-[#111111]"
                  >
                    {activeMaison.name}
                  </h3>
                  <p className="mt-2 font-serif italic text-base text-[#5C5752]">
                    {activeMaison.ethos}
                  </p>
                </div>

                {/* Accession Metadata List */}
                <dl className="border-t border-b border-[#E2DDD8] divide-y divide-[#E2DDD8] text-sm">
                  <div className="py-3 grid grid-cols-3 gap-4">
                    <dt className="text-xs text-[#5C5752]">Founders</dt>
                    <dd className="col-span-2 text-[#111111]">{activeMaison.founder}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-4">
                    <dt className="text-xs text-[#5C5752]">Iconic Piece</dt>
                    <dd className="col-span-2 text-[#111111]">
                      {activeMaison.iconicPiece} ({activeMaison.iconicYear})
                    </dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-4">
                    <dt className="text-xs text-[#5C5752]">Signature Cloth</dt>
                    <dd className="col-span-2 text-[#111111]">{activeMaison.signatureFabric}</dd>
                  </div>
                  <div className="py-3 grid grid-cols-3 gap-4">
                    <dt className="text-xs text-[#5C5752]">Proportion Code</dt>
                    <dd className="col-span-2 text-[#111111]">{activeMaison.proportionSignature}</dd>
                  </div>
                </dl>

                {/* Essay Prose */}
                <div className="space-y-4 text-sm leading-relaxed text-[#2C2A28]">
                  {activeMaison.monograph.map((para, idx) => (
                    <p key={idx} className={idx === 0 ? 'editorial-drop-cap' : ''}>
                      {para}
                    </p>
                  ))}
                </div>

                {/* House Palette & Practical Takeaway */}
                <div className="bg-white border border-[#E2DDD8] p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-medium text-[#111111]">House Tonal Palette</span>
                    <div className="flex items-center gap-4">
                      {activeMaison.palette.map((swatch) => (
                        <div key={swatch.name} className="flex items-center gap-2 text-xs text-[#5C5752]">
                          <span
                            className="w-3.5 h-3.5 border border-[#E2DDD8] inline-block shrink-0"
                            style={{ backgroundColor: swatch.hex }}
                            aria-hidden="true"
                          />
                          <span>{swatch.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-[#E2DDD8] pt-3">
                    <p className="text-xs text-[#6B0F1A] font-medium mb-1">Styling Takeaway</p>
                    <p className="text-sm text-[#111111]">{activeMaison.stylingTakeaway}</p>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      const preset = activeMaison.fittingPresetId;
                      onSelectMaison(null);
                      onTryPreset(preset);
                    }}
                    className="px-6 py-3 bg-[#6B0F1A] hover:bg-[#4A0810] text-[#FAF9F6] text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Dress Fitting Room in {activeMaison.name} Silhouette
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectMaison(null)}
                    className="px-4 py-3 text-xs font-medium text-[#5C5752] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Return to Archives
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
