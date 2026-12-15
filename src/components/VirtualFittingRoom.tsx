import { useEffect, useState } from 'react';
import { Bookmark, Check, RotateCcw, Ruler, Shuffle, Trash2 } from 'lucide-react';
import {
  FITTING_WARDROBE,
  GARMENT_COLORS,
  OUTFIT_PRESETS,
  STYLE_ARCHETYPES,
  analyzeOutfitProportion,
  type ArchetypeId,
  type GarmentCategory,
  type OutfitState,
} from '../data/editorialData';

interface SavedLook {
  id: string;
  name: string;
  savedAt: string;
  outfit: OutfitState;
}

interface VirtualFittingRoomProps {
  outfit: OutfitState;
  onChangeOutfit: (next: OutfitState) => void;
  savedArchetypeId: ArchetypeId | null;
}

const LOOKBOOK_STORAGE_KEY = 'the_edit_saved_lookbook_v1';

function AtelierFigureCanvas({
  outfit,
  showGrid,
}: {
  outfit: OutfitState;
  showGrid: boolean;
}) {
  const outerwear = FITTING_WARDROBE.find((g) => g.id === outfit.outerwearId);
  const top = FITTING_WARDROBE.find((g) => g.id === outfit.topId);
  const bottom = FITTING_WARDROBE.find((g) => g.id === outfit.bottomId);
  const footwear = FITTING_WARDROBE.find((g) => g.id === outfit.footwearId);
  const accessory = FITTING_WARDROBE.find((g) => g.id === outfit.accessoryId);

  const outColor = GARMENT_COLORS[outfit.outerwearColor] ?? GARMENT_COLORS.obsidian;
  const topColor = GARMENT_COLORS[outfit.topColor] ?? GARMENT_COLORS.ivory;
  const botColor = GARMENT_COLORS[outfit.bottomColor] ?? GARMENT_COLORS.ivory;
  const footColor = GARMENT_COLORS[outfit.footwearColor] ?? GARMENT_COLORS.obsidian;
  const accColor = GARMENT_COLORS[outfit.accessoryColor] ?? GARMENT_COLORS.oxblood;

  const analysis = analyzeOutfitProportion(outfit);

  // Visual breakline Y coordinate inside viewBox 0..560 (shoulder y=120, ankle/hem y=496)
  const breakLineY =
    outerwear?.lengthProfile === 'long'
      ? 375
      : outerwear?.lengthProfile === 'cropped'
        ? 244
        : outerwear?.lengthProfile === 'mid'
          ? outfit.tucked
            ? 272
            : 302
          : outfit.tucked || top?.lengthProfile === 'cropped'
            ? 244
            : 294;

  const topHemY = outfit.tucked || top?.lengthProfile === 'cropped' ? 248 : 296;
  const topDetailStroke = topColor.isLight ? '#BEB6A9' : 'rgba(255,255,255,0.22)';
  const outDetailStroke = outColor.isLight ? '#BEB6A9' : 'rgba(255,255,255,0.25)';
  const botDetailStroke = botColor.isLight ? '#C2B9AC' : 'rgba(255,255,255,0.22)';

  return (
    <div className="relative w-full h-full min-h-[500px] sm:min-h-[560px] bg-[#F6F3EC] border border-[#E2DDD8] flex flex-col items-center justify-center overflow-hidden p-4 sm:p-6">
      {/* Subtle Architectural Backdrop Lines */}
      <svg
        viewBox="0 0 360 560"
        className="w-full max-w-[340px] h-auto select-none"
        role="img"
        aria-label={`Styled atelier outfit: ${outerwear?.name ?? ''}, ${top?.name ?? ''}, ${bottom?.name ?? ''}, ${footwear?.name ?? ''}, ${accessory?.name ?? ''}`}
      >
        <defs>
          <pattern
            id="clutch-weave"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="4" height="8" fill={accColor.hex} />
            <rect x="4" width="4" height="8" fill={accColor.strokeHex} />
            <line x1="0" y1="4" x2="8" y2="4" stroke="rgba(0,0,0,0.22)" strokeWidth="0.7" />
          </pattern>
        </defs>

        {/* Minimalist Floor Shadow */}
        <ellipse cx="180" cy="524" rx="74" ry="8" fill="#DED8CE" />

        {/* --- BASE ATELIER FIGURE (Fashion Croquis) --- */}
        {/* Head & Neck */}
        <ellipse cx="180" cy="64" rx="18" ry="23" fill="#EAE2D6" stroke="#C5BBB0" strokeWidth="1" />
        <path d="M172 86 L172 114 L188 114 L188 86 Z" fill="#EAE2D6" />
        {/* Hair minimalist chignon */}
        <path
          d="M162 60 C162 42 198 42 198 60 C196 48 164 48 162 60 Z"
          fill="#262321"
        />
        <circle cx="180" cy="40" r="7" fill="#262321" />

        {/* Collarbone & Shoulders base */}
        <path
          d="M171 108 L138 122 L125 256 L136 258 L146 164 L154 244 L206 244 L214 164 L224 258 L235 256 L222 122 L189 108 Z"
          fill="#EAE2D6"
        />

        {/* Lower legs / ankles visible for cigarette & column skirt */}
        <path
          d="M158 380 L155 498 L168 498 L173 380 Z M187 380 L192 498 L205 498 L202 380 Z"
          fill="#E5DCCF"
        />

        {/* --- LAYER 1: FOOTWEAR --- */}
        {footwear?.silhouetteType === 'boot' && (
          <g>
            {/* Left Boot */}
            <path
              d="M153 472 L169 472 L170 512 L159 523 L146 523 L149 509 Z"
              fill={footColor.hex}
              stroke={footColor.strokeHex}
              strokeWidth="1"
            />
            {/* Right Boot */}
            <path
              d="M191 472 L207 472 L211 509 L214 523 L201 523 L190 512 Z"
              fill={footColor.hex}
              stroke={footColor.strokeHex}
              strokeWidth="1"
            />
          </g>
        )}

        {footwear?.silhouetteType === 'loafer' && (
          <g>
            <path
              d="M152 498 L169 498 L170 516 L156 523 L145 521 L148 507 Z"
              fill={footColor.hex}
              stroke={footColor.strokeHex}
              strokeWidth="1"
            />
            <line x1="150" y1="508" x2="167" y2="508" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
            <path
              d="M191 498 L208 498 L212 507 L215 521 L204 523 L190 516 Z"
              fill={footColor.hex}
              stroke={footColor.strokeHex}
              strokeWidth="1"
            />
            <line x1="193" y1="508" x2="210" y2="508" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          </g>
        )}

        {footwear?.silhouetteType === 'tabi' && (
          <g>
            <path
              d="M153 466 L169 466 L170 514 L161 522 L147 522 L149 508 Z"
              fill={footColor.hex}
              stroke={footColor.strokeHex}
              strokeWidth="1"
            />
            <line x1="155" y1="514" x2="155" y2="522" stroke="#FAF9F6" strokeOpacity="0.65" strokeWidth="1" />
            <path
              d="M191 466 L207 466 L211 508 L213 522 L199 522 L190 514 Z"
              fill={footColor.hex}
              stroke={footColor.strokeHex}
              strokeWidth="1"
            />
            <line x1="205" y1="514" x2="205" y2="522" stroke="#FAF9F6" strokeOpacity="0.65" strokeWidth="1" />
          </g>
        )}

        {/* --- LAYER 2: BOTTOMS --- */}
        {bottom?.silhouetteType === 'wide-trouser' && (
          <g>
            <path
              d="M150 242 L210 242 L222 308 L226 502 L185 502 L180 318 L175 502 L134 502 L138 308 Z"
              fill={botColor.hex}
              stroke={botColor.strokeHex}
              strokeWidth="1.1"
            />
            {/* High-rise waistband & pleats */}
            <line x1="150" y1="254" x2="210" y2="254" stroke={botDetailStroke} strokeWidth="0.9" />
            <line x1="164" y1="254" x2="155" y2="498" stroke={botDetailStroke} strokeWidth="0.8" />
            <line x1="196" y1="254" x2="205" y2="498" stroke={botDetailStroke} strokeWidth="0.8" />
          </g>
        )}

        {bottom?.silhouetteType === 'cigarette' && (
          <g>
            <path
              d="M150 242 L210 242 L216 306 L207 480 L187 480 L180 318 L173 480 L153 480 L144 306 Z"
              fill={botColor.hex}
              stroke={botColor.strokeHex}
              strokeWidth="1.1"
            />
            <line x1="150" y1="254" x2="210" y2="254" stroke={botDetailStroke} strokeWidth="0.9" />
            <line x1="166" y1="254" x2="162" y2="478" stroke={botDetailStroke} strokeWidth="0.75" />
            <line x1="194" y1="254" x2="198" y2="478" stroke={botDetailStroke} strokeWidth="0.75" />
          </g>
        )}

        {bottom?.silhouetteType === 'column-skirt' && (
          <g>
            <path
              d="M151 242 L209 242 L217 306 L211 434 L149 434 L143 306 Z"
              fill={botColor.hex}
              stroke={botColor.strokeHex}
              strokeWidth="1.1"
            />
            <line x1="151" y1="254" x2="209" y2="254" stroke={botDetailStroke} strokeWidth="0.9" />
            <line x1="180" y1="386" x2="180" y2="434" stroke={botDetailStroke} strokeWidth="0.9" />
          </g>
        )}

        {/* --- LAYER 3: TOP --- */}
        <g>
          {/* Sleeves (visible when no outerwear) */}
          {outerwear?.silhouetteType === 'none' && top?.silhouetteType !== 'boatneck' && (
            <>
              <path
                d="M138 122 L123 252 L137 254 L148 164 Z"
                fill={topColor.hex}
                stroke={topColor.strokeHex}
                strokeWidth="1"
              />
              <path
                d="M222 122 L237 252 L223 254 L212 164 Z"
                fill={topColor.hex}
                stroke={topColor.strokeHex}
                strokeWidth="1"
              />
            </>
          )}

          {/* Torso */}
          <path
            d={`M138 122 L166 112 L180 ${
              top?.silhouetteType === 'shirt' ? 142 : 122
            } L194 112 L222 122 L212 172 L209 ${topHemY} L151 ${topHemY} L148 172 Z`}
            fill={topColor.hex}
            stroke={topColor.strokeHex}
            strokeWidth="1.1"
          />

          {/* Turtleneck Collar */}
          {top?.silhouetteType === 'turtleneck' && (
            <rect
              x="167"
              y="96"
              width="26"
              height="20"
              rx="2"
              fill={topColor.hex}
              stroke={topColor.strokeHex}
              strokeWidth="1"
            />
          )}

          {/* Crisp Poplin Collar & Placket */}
          {top?.silhouetteType === 'shirt' && (
            <>
              <path
                d="M166 111 L157 128 L177 140 M194 111 L203 128 L183 140"
                fill="none"
                stroke={topDetailStroke}
                strokeWidth="1.1"
              />
              <line
                x1="180"
                y1="142"
                x2="180"
                y2={topHemY}
                stroke={topDetailStroke}
                strokeWidth="0.9"
              />
            </>
          )}
        </g>

        {/* --- ACCESSORY: BELT (Under open coats / on waist) --- */}
        {accessory?.silhouetteType === 'belt' && (
          <g>
            <rect
              x="148"
              y="241"
              width="64"
              height="7"
              fill={accColor.hex}
              stroke={accColor.strokeHex}
              strokeWidth="0.8"
            />
            <rect
              x="175"
              y="240"
              width="10"
              height="9"
              fill="none"
              stroke="#C9A86A"
              strokeWidth="1.3"
            />
          </g>
        )}

        {/* --- LAYER 4: OUTERWEAR --- */}
        {outerwear?.silhouetteType === 'spencer' && (
          <g>
            {/* Structured sleeves */}
            <path
              d="M134 119 L118 242 L134 244 L147 166 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            <path
              d="M226 119 L242 242 L226 244 L213 166 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            {/* Cropped Spencer Left & Right Panels */}
            <path
              d="M134 119 L165 110 L178 192 L174 242 L146 242 L145 168 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            <path
              d="M226 119 L195 110 L182 192 L186 242 L214 242 L215 168 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            {/* Sharp Peak Lapels */}
            <path
              d="M164 112 L149 144 L177 192 M196 112 L211 144 L183 192"
              fill="none"
              stroke={outDetailStroke}
              strokeWidth="1.1"
            />
          </g>
        )}

        {outerwear?.silhouetteType === 'blazer' && (
          <g>
            {/* Extended Shoulder Sleeves */}
            <path
              d="M131 118 L116 258 L133 260 L147 168 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            <path
              d="M229 118 L244 258 L227 260 L213 168 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            {/* Le Smoking Hip-Length Panels */}
            <path
              d="M131 118 L165 110 L177 204 L175 304 L142 302 L145 170 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            <path
              d="M229 118 L195 110 L183 204 L185 304 L218 302 L215 170 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            {/* Satin Peak Lapel Sheen */}
            <path
              d="M164 111 L147 148 L177 204 L165 110 Z"
              fill={outColor.isLight ? '#E7E1D6' : '#252527'}
              stroke={outDetailStroke}
              strokeWidth="0.9"
            />
            <path
              d="M196 111 L213 148 L183 204 L195 110 Z"
              fill={outColor.isLight ? '#E7E1D6' : '#252527'}
              stroke={outDetailStroke}
              strokeWidth="0.9"
            />
            {/* Welt pocket lines */}
            <line x1="149" y1="268" x2="168" y2="268" stroke={outDetailStroke} strokeWidth="0.9" />
            <line x1="192" y1="268" x2="211" y2="268" stroke={outDetailStroke} strokeWidth="0.9" />
          </g>
        )}

        {outerwear?.silhouetteType === 'long-coat' && (
          <g>
            {/* Kimono / generous sleeves */}
            <path
              d="M128 119 L111 260 L132 262 L146 178 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            <path
              d="M232 119 L249 260 L228 262 L214 178 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            {/* Sweeping Mid-Calf Coat Panels */}
            <path
              d="M128 119 L164 109 L179 208 L174 416 L130 412 L142 180 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.15"
            />
            <path
              d="M232 119 L196 109 L181 208 L186 416 L230 412 L218 180 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.15"
            />
            {/* Generous Pick-Stitched Lapels */}
            <path
              d="M162 111 L142 162 L178 212 M198 111 L218 162 L182 212"
              fill="none"
              stroke={outDetailStroke}
              strokeWidth="1.2"
            />
            {/* Tied Waist Belt */}
            <rect
              x="139"
              y="237"
              width="82"
              height="9"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1"
            />
            <path
              d="M192 246 L202 296 L192 299 L184 246 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="0.9"
            />
          </g>
        )}

        {outerwear?.silhouetteType === 'deconstructed-coat' && (
          <g>
            <path
              d="M126 122 L110 264 L132 266 L146 180 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            <path
              d="M234 122 L250 264 L228 266 L214 180 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            {/* Asymmetric Deconstructed Body */}
            <path
              d="M126 122 L164 111 L188 228 L182 404 L129 400 L141 182 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            <path
              d="M234 122 L196 111 L184 218 L190 398 L231 402 L219 182 Z"
              fill={outColor.hex}
              stroke={outColor.strokeHex}
              strokeWidth="1.1"
            />
            {/* Oversized Asymmetric Lapel & Raw Seam Basting */}
            <path
              d="M164 111 L138 168 L186 226"
              fill="none"
              stroke={outDetailStroke}
              strokeWidth="1.3"
            />
            <path
              d="M196 111 L216 154 L184 214"
              fill="none"
              stroke={outDetailStroke}
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            {/* Four delicate basting stitches motif */}
            <line x1="154" y1="138" x2="159" y2="140" stroke="#6B0F1A" strokeWidth="1.2" />
            <line x1="152" y1="146" x2="157" y2="148" stroke="#6B0F1A" strokeWidth="1.2" />
          </g>
        )}

        {/* --- LAYER 5: HAND-HELD ACCESSORIES --- */}
        {accessory?.silhouetteType === 'clutch' && (
          <g transform="translate(198, 250)">
            <rect
              x="0"
              y="0"
              width="52"
              height="28"
              rx="1"
              fill="url(#clutch-weave)"
              stroke={accColor.strokeHex}
              strokeWidth="1.1"
            />
            <rect
              x="21"
              y="10"
              width="10"
              height="6"
              fill="#C9A86A"
            />
          </g>
        )}

        {accessory?.silhouetteType === 'top-handle' && (
          <g transform="translate(218, 260)">
            <path
              d="M12 12 C12 -4 34 -4 34 12"
              fill="none"
              stroke={accColor.hex}
              strokeWidth="2.4"
            />
            <path
              d="M4 12 L42 12 L46 52 L0 52 Z"
              fill={accColor.hex}
              stroke={accColor.strokeHex}
              strokeWidth="1.1"
            />
            <line x1="6" y1="24" x2="40" y2="24" stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" />
          </g>
        )}

        {/* --- OPTIONAL 1/3 - 2/3 PROPORTION GRID OVERLAY --- */}
        {showGrid && (
          <g>
            {/* Shoulder Axis */}
            <line x1="20" y1="118" x2="340" y2="118" stroke="#111111" strokeOpacity="0.28" strokeDasharray="3 4" />
            <text x="24" y="112" fontSize="8.5" fill="#5C5752" fontFamily="Inter, sans-serif">
              SHOULDER AXIS
            </text>

            {/* Ideal 1/3 Reference */}
            <line x1="20" y1="244" x2="340" y2="244" stroke="#5C5752" strokeOpacity="0.35" strokeDasharray="2 3" />
            <text x="336" y="238" textAnchor="end" fontSize="8" fill="#5C5752" fontFamily="Inter, sans-serif">
              1/3 LINE
            </text>

            {/* Active Outfit Break Line */}
            <line x1="16" y1={breakLineY} x2="344" y2={breakLineY} stroke="#6B0F1A" strokeWidth="1.4" />
            <rect x="20" y={breakLineY - 17} width="108" height="15" fill="#6B0F1A" />
            <text x="26" y={breakLineY - 6.5} fontSize="8.5" fill="#FAF9F6" fontFamily="Inter, sans-serif">
              RATIO · {analysis.topRatio}% / {analysis.bottomRatio}%
            </text>

            {/* Floor Hem Axis */}
            <line x1="20" y1="502" x2="340" y2="502" stroke="#111111" strokeOpacity="0.28" strokeDasharray="3 4" />
            <text x="24" y="496" fontSize="8.5" fill="#5C5752" fontFamily="Inter, sans-serif">
              HEM LINE
            </text>
          </g>
        )}
      </svg>

      {/* Live Proportion Critique Bar at bottom of canvas */}
      <div className="w-full mt-4 pt-4 border-t border-[#E2DDD8] flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#6B0F1A] tabular-nums">
            {analysis.classification} · {analysis.topRatio}% / {analysis.bottomRatio}%
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#5C5752] max-w-md">
            {analysis.critique}
          </p>
        </div>
        <span className="text-xs font-serif italic text-[#111111] whitespace-nowrap shrink-0">
          {analysis.verdict}
        </span>
      </div>
    </div>
  );
}

export function VirtualFittingRoom({
  outfit,
  onChangeOutfit,
  savedArchetypeId,
}: VirtualFittingRoomProps) {
  const [activeCategory, setActiveCategory] = useState<GarmentCategory>('outerwear');
  const [showProportionGrid, setShowProportionGrid] = useState(true);
  const [lookTitle, setLookTitle] = useState('');
  const [justSaved, setJustSaved] = useState(false);
  const [curateIndex, setCurateIndex] = useState(0);

  const [savedLooks, setSavedLooks] = useState<SavedLook[]>(() => {
    try {
      const raw = localStorage.getItem(LOOKBOOK_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedLook[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOOKBOOK_STORAGE_KEY, JSON.stringify(savedLooks));
    } catch {
      // ignore storage errors
    }
  }, [savedLooks]);

  const categories: { id: GarmentCategory; label: string }[] = [
    { id: 'outerwear', label: 'Outerwear' },
    { id: 'top', label: 'Tops' },
    { id: 'bottom', label: 'Bottoms' },
    { id: 'footwear', label: 'Footwear' },
    { id: 'accessory', label: 'Accessories' },
  ];

  const categoryGarments = FITTING_WARDROBE.filter((g) => g.category === activeCategory);

  const getSelectedIdForCategory = (cat: GarmentCategory): string => {
    switch (cat) {
      case 'outerwear':
        return outfit.outerwearId;
      case 'top':
        return outfit.topId;
      case 'bottom':
        return outfit.bottomId;
      case 'footwear':
        return outfit.footwearId;
      case 'accessory':
        return outfit.accessoryId;
    }
  };

  const getSelectedColorForCategory = (cat: GarmentCategory): keyof typeof GARMENT_COLORS => {
    switch (cat) {
      case 'outerwear':
        return outfit.outerwearColor;
      case 'top':
        return outfit.topColor;
      case 'bottom':
        return outfit.bottomColor;
      case 'footwear':
        return outfit.footwearColor;
      case 'accessory':
        return outfit.accessoryColor;
    }
  };

  const handleSelectGarment = (garmentId: string) => {
    const garment = FITTING_WARDROBE.find((g) => g.id === garmentId);
    if (!garment) return;

    const currentColor = getSelectedColorForCategory(garment.category);
    const nextColor = garment.allowedColors.includes(currentColor)
      ? currentColor
      : garment.defaultColorKey;

    if (garment.category === 'outerwear') {
      onChangeOutfit({ ...outfit, outerwearId: garment.id, outerwearColor: nextColor });
    } else if (garment.category === 'top') {
      onChangeOutfit({ ...outfit, topId: garment.id, topColor: nextColor });
    } else if (garment.category === 'bottom') {
      onChangeOutfit({ ...outfit, bottomId: garment.id, bottomColor: nextColor });
    } else if (garment.category === 'footwear') {
      onChangeOutfit({ ...outfit, footwearId: garment.id, footwearColor: nextColor });
    } else {
      onChangeOutfit({ ...outfit, accessoryId: garment.id, accessoryColor: nextColor });
    }
  };

  const handleSelectColor = (colorKey: keyof typeof GARMENT_COLORS) => {
    if (activeCategory === 'outerwear') {
      onChangeOutfit({ ...outfit, outerwearColor: colorKey });
    } else if (activeCategory === 'top') {
      onChangeOutfit({ ...outfit, topColor: colorKey });
    } else if (activeCategory === 'bottom') {
      onChangeOutfit({ ...outfit, bottomColor: colorKey });
    } else if (activeCategory === 'footwear') {
      onChangeOutfit({ ...outfit, footwearColor: colorKey });
    } else {
      onChangeOutfit({ ...outfit, accessoryColor: colorKey });
    }
  };

  const handleCurate = () => {
    const presetList = Object.values(OUTFIT_PRESETS);
    if (savedArchetypeId && curateIndex === 0) {
      const dnaPresetId = STYLE_ARCHETYPES[savedArchetypeId].fittingPresetId;
      const dnaPreset = OUTFIT_PRESETS[dnaPresetId];
      if (dnaPreset) {
        onChangeOutfit({ ...dnaPreset.outfit });
        setCurateIndex(1);
        return;
      }
    }
    const nextPreset = presetList[curateIndex % presetList.length];
    onChangeOutfit({ ...nextPreset.outfit });
    setCurateIndex((prev) => prev + 1);
  };

  const handleSaveLook = () => {
    const analysis = analyzeOutfitProportion(outfit);
    const outerwear = FITTING_WARDROBE.find((g) => g.id === outfit.outerwearId);
    const bottom = FITTING_WARDROBE.find((g) => g.id === outfit.bottomId);
    const defaultName =
      outerwear && outerwear.id !== 'out-none'
        ? `${outerwear.maison} · ${analysis.topRatio}/${analysis.bottomRatio}`
        : `${bottom?.maison ?? 'Atelier'} Minimalist Look`;

    const newLook: SavedLook = {
      id: `look-${Date.now()}`,
      name: lookTitle.trim() || defaultName,
      savedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      outfit: { ...outfit },
    };

    setSavedLooks((prev) => [newLook, ...prev].slice(0, 8));
    setLookTitle('');
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  };

  const handleDeleteLook = (id: string) => {
    setSavedLooks((prev) => prev.filter((l) => l.id !== id));
  };

  const selectedGarmentId = getSelectedIdForCategory(activeCategory);
  const selectedColorKey = getSelectedColorForCategory(activeCategory);
  const selectedGarment = FITTING_WARDROBE.find((g) => g.id === selectedGarmentId);

  return (
    <section id="fitting-room" className="py-20 lg:py-28 border-t border-[#E2DDD8]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E2DDD8]">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.16em] text-[#6B0F1A] mb-3">
              04 · Interactive Atelier Studio
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#111111] font-normal tracking-tight">
              The Virtual Fitting Room
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5C5752] max-w-xl">
              Mix and match archival silhouettes across five categories, calibrate tonal fabric
              palettes, and test your 1/3–2/3 proportion line in real time.
            </p>
          </div>

          {/* Curated Preset Shortcuts */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCurate}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0D0D0D] hover:bg-[#262626] text-[#FAF9F6] text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              {savedArchetypeId ? 'Curate for My DNA' : 'Curate Look'}
            </button>
            <button
              type="button"
              onClick={() => onChangeOutfit({ ...OUTFIT_PRESETS['parisian-column'].outfit })}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#E2DDD8] hover:border-[#111111] text-xs font-medium text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {/* Preset Strip */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#5C5752] mr-2">Editorial Presets:</span>
          {Object.values(OUTFIT_PRESETS).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChangeOutfit({ ...preset.outfit })}
              className="px-3 py-1.5 bg-white border border-[#E2DDD8] hover:border-[#6B0F1A] hover:text-[#6B0F1A] text-xs text-[#111111] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {preset.name}
            </button>
          ))}
        </div>

        {/* Main 2-Column Fitting Studio */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Atelier Silhouette Canvas */}
          <div className="lg:col-span-5 flex flex-col">
            <AtelierFigureCanvas outfit={outfit} showGrid={showProportionGrid} />

            {/* Canvas Controls Bar */}
            <div className="mt-3 bg-white border border-[#E2DDD8] p-4 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onChangeOutfit({ ...outfit, tucked: !outfit.tucked })}
                aria-pressed={outfit.tucked}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  outfit.tucked
                    ? 'bg-[#0D0D0D] text-[#FAF9F6] border-[#0D0D0D]'
                    : 'bg-white text-[#111111] border-[#E2DDD8] hover:border-[#111111]'
                }`}
              >
                {outfit.tucked ? 'Top: Tucked (1/3 Waist)' : 'Top: Untucked'}
              </button>

              <button
                type="button"
                onClick={() => setShowProportionGrid((prev) => !prev)}
                aria-pressed={showProportionGrid}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  showProportionGrid
                    ? 'border-[#6B0F1A] text-[#6B0F1A] bg-[#FAF9F6]'
                    : 'border-[#E2DDD8] text-[#5C5752] hover:text-[#111111]'
                }`}
              >
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                {showProportionGrid ? 'Proportion Grid On' : 'Proportion Grid Off'}
              </button>
            </div>
          </div>

          {/* Right: Wardrobe Selector & Colorway Console */}
          <div className="lg:col-span-7 bg-white border border-[#E2DDD8] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Category Tabs */}
              <div
                role="tablist"
                aria-label="Fitting Room Garment Categories"
                className="flex flex-wrap items-center gap-1 border-b border-[#E2DDD8] pb-4"
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#6B0F1A] text-[#FAF9F6]'
                          : 'text-[#5C5752] hover:text-[#111111] bg-[#FAF9F6]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Garment Cards for Active Category */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {categoryGarments.map((item) => {
                  const isSelected = item.id === selectedGarmentId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectGarment(item.id)}
                      className={`text-left p-4 border transition-colors cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#6B0F1A] bg-[#FAF9F6]'
                          : 'border-[#E2DDD8] bg-white hover:border-[#111111]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C5752]">
                          <span>{item.maison}</span>
                          {isSelected && (
                            <span className="text-[#6B0F1A] font-medium">Selected</span>
                          )}
                        </div>
                        <p className="mt-1.5 font-serif text-lg text-[#111111]">{item.name}</p>
                        <p className="mt-1 text-xs text-[#6B0F1A]">{item.fabric}</p>
                        <p className="mt-2 text-xs leading-relaxed text-[#5C5752]">{item.note}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Colorway Picker for Selected Garment */}
              {selectedGarment && selectedGarment.id !== 'out-none' && (
                <div className="mt-6 pt-6 border-t border-[#E2DDD8]">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-xs font-medium text-[#111111]">
                      Textile Shade · {selectedGarment.name}
                    </span>
                    <span className="text-xs text-[#5C5752]">
                      {GARMENT_COLORS[selectedColorKey]?.name}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedGarment.allowedColors.map((colorKey) => {
                      const col = GARMENT_COLORS[colorKey];
                      const active = selectedColorKey === colorKey;
                      return (
                        <button
                          key={colorKey}
                          type="button"
                          onClick={() => handleSelectColor(colorKey)}
                          className={`inline-flex items-center gap-2 px-3 py-2 border text-xs transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'border-[#6B0F1A] bg-[#FAF9F6] text-[#111111] font-medium'
                              : 'border-[#E2DDD8] bg-white text-[#5C5752] hover:border-[#111111]'
                          }`}
                        >
                          <span
                            className="w-3.5 h-3.5 border border-[#C9C1B4] inline-block shrink-0"
                            style={{ backgroundColor: col.hex }}
                            aria-hidden="true"
                          />
                          {col.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Active Look Breakdown Summary */}
              <div className="mt-6 pt-6 border-t border-[#E2DDD8]">
                <p className="text-xs tracking-wider text-[#5C5752] mb-3">CURRENT ENSEMBLE</p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                  {(
                    [
                      ['Outerwear', outfit.outerwearId, outfit.outerwearColor],
                      ['Top', outfit.topId, outfit.topColor],
                      ['Bottom', outfit.bottomId, outfit.bottomColor],
                      ['Footwear', outfit.footwearId, outfit.footwearColor],
                      ['Accessory', outfit.accessoryId, outfit.accessoryColor],
                    ] as const
                  ).map(([label, gId, cKey]) => {
                    const g = FITTING_WARDROBE.find((w) => w.id === gId);
                    const c = GARMENT_COLORS[cKey];
                    return (
                      <div key={label} className="flex items-center justify-between gap-2 py-1 border-b border-[#E2DDD8]/70">
                        <dt className="text-[#5C5752]">{label}</dt>
                        <dd className="text-[#111111] font-medium truncate max-w-[200px]">
                          {g?.id === 'out-none' ? 'None' : `${c?.name ?? ''} ${g?.name ?? ''}`}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            {/* Save Lookbook Form */}
            <div className="mt-8 pt-6 border-t border-[#E2DDD8] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <label htmlFor="look-title-input" className="sr-only">
                Name this look
              </label>
              <input
                id="look-title-input"
                type="text"
                value={lookTitle}
                onChange={(e) => setLookTitle(e.target.value)}
                placeholder="Name this look (e.g., Gallery Opening Uniform)"
                className="flex-1 px-4 py-3 text-xs bg-[#FAF9F6] border border-[#E2DDD8] text-[#111111] placeholder:text-[#7A746E] focus:border-[#6B0F1A] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleSaveLook}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#6B0F1A] hover:bg-[#4A0810] text-[#FAF9F6] text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {justSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Saved to Lookbook
                  </>
                ) : (
                  <>
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    Save Look
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Saved Lookbook Strip */}
        <div className="mt-10 bg-white border border-[#E2DDD8] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E2DDD8]">
            <div>
              <h3 className="font-serif text-xl text-[#111111]">Personal Saved Lookbook</h3>
              <p className="text-xs text-[#5C5752] mt-0.5">
                Stored locally in your browser · Click any look to reload it onto the atelier form
              </p>
            </div>
            <span className="text-xs text-[#5C5752] tabular-nums">
              {savedLooks.length} Saved
            </span>
          </div>

          {savedLooks.length === 0 ? (
            <p className="mt-6 text-sm text-[#5C5752]">
              No saved outfits yet. Mix pieces above and select “Save Look” to archive your
              favorite proportions.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {savedLooks.map((look) => {
                const ratio = analyzeOutfitProportion(look.outfit);
                const swatches = [
                  GARMENT_COLORS[look.outfit.outerwearColor]?.hex,
                  GARMENT_COLORS[look.outfit.topColor]?.hex,
                  GARMENT_COLORS[look.outfit.bottomColor]?.hex,
                  GARMENT_COLORS[look.outfit.accessoryColor]?.hex,
                ].filter(Boolean);

                return (
                  <div
                    key={look.id}
                    className="border border-[#E2DDD8] bg-[#FAF9F6] p-4 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#5C5752] tabular-nums">
                        <span>{look.savedAt}</span>
                        <span className="text-[#6B0F1A]">
                          {ratio.topRatio}% / {ratio.bottomRatio}%
                        </span>
                      </div>
                      <p className="mt-1.5 font-serif text-base text-[#111111] truncate">
                        {look.name}
                      </p>
                      <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
                        {swatches.map((hex, i) => (
                          <span
                            key={`${look.id}-${i}`}
                            className="w-4 h-4 border border-[#C9C1B4]"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E2DDD8]">
                      <button
                        type="button"
                        onClick={() => onChangeOutfit({ ...look.outfit })}
                        className="text-xs font-medium text-[#111111] hover:text-[#6B0F1A] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Load Look
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteLook(look.id)}
                        className="p-1.5 text-[#5C5752] hover:text-[#6B0F1A] transition-colors cursor-pointer"
                        aria-label={`Delete ${look.name}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
