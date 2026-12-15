export const EDITORIAL_IMAGES = {
  hero: '/src/assets/images/hero_quiet_luxury_editorial_1796722784798.jpg',
  proportionGuide: '/src/assets/images/guide_proportion_silhouette_1796722786032.jpg',
  capsuleWardrobe: '/src/assets/images/guide_capsule_wardrobe_1796722788064.jpg',
  saintLaurent: '/src/assets/images/maison_saint_laurent_archive_1796722786635.jpg',
  maxMara: '/src/assets/images/maison_max_mara_archive_1796722789544.jpg',
  maisonMargiela: '/src/assets/images/maison_margiela_archive_1796722789555.jpg',
} as const;

export interface EditorialArticle {
  id: string;
  department: string;
  title: string;
  deck: string;
  author: string;
  date: string;
  readTime: string;
  figureCaption: string;
  image?: string;
  pullQuote: string;
  paragraphs: string[];
  marginNotes: { ref: string; note: string }[];
  relatedMaisonId?: string;
}

export const EDITORIAL_ARTICLES: EditorialArticle[] = [
  {
    id: 'architecture-of-restraint',
    department: 'Cover Essay',
    title: 'The Architecture of Restraint: Why Proportion Outlasts Trend',
    deck: 'Inside the quiet discipline of modern dressing—where seam placement, cloth weight, and the 1/3–2/3 ratio replace ornament as the primary language of elegance.',
    author: 'Camille Delacroix',
    date: 'Autumn / Winter Monograph',
    readTime: '6 min read',
    figureCaption: 'Fig. 1 — Double-faced camel cashmere overcoat paired with fluid ivory wool trousers and oxblood box-calf clutch, Palais Galliera gallery study.',
    image: EDITORIAL_IMAGES.hero,
    pullQuote: 'True luxury never announces itself at twenty paces; it reveals itself at the seam, the drape of the shoulder, and the calm certainty of an unbroken vertical line.',
    paragraphs: [
      'Across Paris, Milan, and New York, the most persuasive wardrobes share a single governing instinct: subtraction. When loud logos and seasonal theatrics recede, what remains is geometry—the exact meeting point of a cropped jacket hem against a high-waisted trouser, or the weight of a 620-gram double-faced wool coat falling cleanly from an unpadded shoulder.',
      'Quiet luxury is frequently misread as mere neutrality. In practice, it is an exacting technical discipline. Wearing monochrome ivory or obsidian strips away visual distraction, placing full scrutiny on fabric density, sleeve pitch, and collar roll. A single inch of excess trouser pooling or a lapel cut half a centimeter too narrow immediately disrupts the composition.',
      'This issue of THE EDIT examines dressing as spatial design. From Yves Saint Laurent’s architectural Le Smoking to the hushed precision of The Row and the tactile leathercraft of Bottega Veneta, we trace how six foundational houses codified modern minimalism—and translate their archival principles into daily proportion rules you can test directly in our Virtual Fitting Room.',
    ],
    marginNotes: [
      {
        ref: 'Note 01',
        note: 'Double-faced wool is woven as two separate layers invisibly joined by fine binder threads, eliminating the need for heavy lining while creating clean architectural edges.',
      },
      {
        ref: 'Note 02',
        note: 'Adding a single oxblood leather accent—loafer, belt, or structured clutch—anchors neutral ivory and camel palettes without breaking tonal calm.',
      },
    ],
    relatedMaisonId: 'max-mara',
  },
  {
    id: 'golden-ratio-tailoring',
    department: 'Styling Theory',
    title: 'Mastering the 1/3–2/3 Silhouette Without Tailoring Fatigue',
    deck: 'How dividing the body unevenly elongates posture, clarifies structure, and turns five wardrobe staples into twenty effortless uniforms.',
    author: 'Hélène Vance',
    date: 'Issue No. 14',
    readTime: '4 min read',
    figureCaption: 'Fig. 2 — Cropped obsidian wool spencer over high-rise ivory wide-leg trousers demonstrating a 34% / 66% vertical cadence.',
    image: EDITORIAL_IMAGES.proportionGuide,
    pullQuote: 'The eye looks for visual rhythm, not symmetry. Bisecting the torso evenly halts momentum; shifting the waist upward creates quiet authority.',
    paragraphs: [
      'Most wardrobe dissatisfaction stems not from owning the wrong garments, but from combining them at a stagnant 50/50 split. A hip-length sweater worn untucked over straight-leg trousers cuts the silhouette directly in half, compressing height and flattening the natural line of the waist.',
      'By adopting the 1/3–2/3 principle—either anchoring one-third on top with a cropped jacket or tucked fine-gauge knit above two-thirds of uninterrupted leg, or inverting the formula with a sweeping knee-length coat over slim ankle trousers—you introduce classical proportion effortlessly.',
      'Crucially, proportion works in tandem with color breaks. Matching footwear to your trouser hem extends the lower two-thirds continuously to the floor, whereas contrasting an obsidian blazer over ivory trousers sharpens the architectural waist point.',
    ],
    marginNotes: [
      {
        ref: 'Rule of Thumb',
        note: 'A high-rise trouser with a 29–31 cm front rise naturally places the visual break at the upper third of the frame.',
      },
    ],
    relatedMaisonId: 'saint-laurent',
  },
  {
    id: 'twelve-piece-wardrobe',
    department: 'Wardrobe Systems',
    title: 'The 12-Piece Discipline: Cloth Weight Over Closet Volume',
    deck: 'A pragmatic framework for editing down to twelve interlocking garments in virgin wool, mulberry silk, cashmere, and vegetable-tanned calfskin.',
    author: 'Matteo Bellini',
    date: 'Issue No. 14',
    readTime: '5 min read',
    figureCaption: 'Fig. 3 — Essential tonal matrix on travertine: Super 130s obsidian blazer, 2-ply camel cashmere, ivory silk poplin, and oxblood calf loafers.',
    image: EDITORIAL_IMAGES.capsuleWardrobe,
    pullQuote: 'Twelve pieces in three disciplined neutrals and one deep accent yield more genuine versatility than eighty impulse garments fighting for harmony.',
    paragraphs: [
      'An enduring capsule wardrobe begins with fabric honesty rather than trend checklists. Select pieces whose fibers age with dignity: unbrushed worsted wool that holds a trouser crease, four-ply Scottish cashmere that resists pilling, and full-grain box calfskin that develops a rich patina in deep oxblood or obsidian.',
      'Limit your structural foundation to three anchoring neutrals—Obsidian, Warm Ivory, and Camel—then introduce Burgundy/Oxblood strictly as your sculptural leather or knit accent. Because every undertone shares a calm, restrained warmth, every top, jacket, and trouser in the collection pairs cleanly without friction.',
    ],
    marginNotes: [
      {
        ref: 'Fabric Benchmark',
        note: 'Look for 280–340 gsm wool for year-round tailoring and 19–22 momme silk for shirts that drape fluidly without sheer stiffness.',
      },
    ],
    relatedMaisonId: 'the-row',
  },
  {
    id: 'anatomy-of-deconstruction',
    department: 'Archive Study',
    title: 'White Basting & Hidden Architecture in Belgian Minimalism',
    deck: 'Why exposing the interior labor of tailoring reshaped how contemporary minimalists think about polish and imperfection.',
    author: 'Soren Lindqvist',
    date: 'Archival Note',
    readTime: '4 min read',
    figureCaption: 'Fig. 4 — Raw-edged ivory double wool coat showing intentional basting lines and sculptural dropped lapels.',
    image: EDITORIAL_IMAGES.maisonMargiela,
    pullQuote: 'Deconstruction is not disorder; it is x-ray tailoring that honors the pattern-maker’s hand.',
    paragraphs: [
      'When Martin Margiela replaced gilded house labels with four quiet white basting stitches on the exterior back yoke, he proposed a radical definition of luxury: clothing valued strictly for its cut, provenance, and conceptual clarity.',
      'Even within a restrained quiet luxury wardrobe, a single slightly deconstructed piece—an unlined raw-edge coat, an asymmetric lapel, or sculptural split-toe footwear—prevents minimalism from feeling overly corporate or sterile.',
    ],
    marginNotes: [
      {
        ref: 'Archive Code',
        note: 'Margiela’s numbered label system circles "0" for Artisanal haute couture and "1" or "10" for core women’s and men’s ready-to-wear collections.',
      },
    ],
    relatedMaisonId: 'maison-margiela',
  },
];

export interface ProportionMode {
  id: 'one-third-two-thirds' | 'two-thirds-one-third' | 'half-half';
  label: string;
  ratioDisplay: string;
  verdict: string;
  topPercent: number;
  bottomPercent: number;
  summary: string;
  silhouetteNote: string;
  tailoringSpecs: { metric: string; value: string }[];
  formulaExample: string;
  presetId: string;
}

export const PROPORTION_MODES: ProportionMode[] = [
  {
    id: 'one-third-two-thirds',
    label: '1/3 Top — 2/3 Bottom',
    ratioDisplay: '33% / 67%',
    verdict: 'Golden Elongation',
    topPercent: 33,
    bottomPercent: 67,
    summary:
      'The cornerstone of quiet luxury tailoring. Raising the visual waist to the upper third creates an unbroken lower column that lengthens the legs and lends crisp authority to minimalist pieces.',
    silhouetteNote:
      'Pair a cropped spencer jacket or fully tucked fine-gauge knit with high-rise wide-leg wool trousers that graze the top of the shoe.',
    tailoringSpecs: [
      { metric: 'Jacket Hem', value: '50–54 cm (high hip / natural waist)' },
      { metric: 'Trouser Front Rise', value: '29–32 cm (true high waist)' },
      { metric: 'Hem Break', value: '0.5 cm clean skim over vamp' },
    ],
    formulaExample: 'Obsidian Cropped Spencer + Tucked Ivory Knit + High-Rise Ivory Trousers',
    presetId: 'parisian-column',
  },
  {
    id: 'two-thirds-one-third',
    label: '2/3 Top — 1/3 Bottom',
    ratioDisplay: '66% / 34%',
    verdict: 'Architectural Drape',
    topPercent: 66,
    bottomPercent: 34,
    summary:
      'Inverting the ratio shifts gravitas to sumptuous outerwear. A sweeping calf-length overcoat or sculpted tunic becomes the sculptural centerpiece while narrow tailoring anchors the lower third.',
    silhouetteNote:
      'Keep the lower silhouette sleek—cigarette wool trousers or a narrow column skirt with sharp leather boots—so generous coat volume feels intentional rather than heavy.',
    tailoringSpecs: [
      { metric: 'Coat Length', value: '116–124 cm (mid-calf sweep)' },
      { metric: 'Lower Silhouette', value: '17–19 cm ankle opening' },
      { metric: 'Shoulder Line', value: 'Extended soft-drop or roped shoulder' },
    ],
    formulaExample: 'Max Mara Camel Icon Coat + Charcoal Cashmere + Slim Obsidian Trousers',
    presetId: 'milanese-drape',
  },
  {
    id: 'half-half',
    label: '1/2 Top — 1/2 Bottom',
    ratioDisplay: '50% / 50%',
    verdict: 'Balanced Split (Use Tonal Blending)',
    topPercent: 50,
    bottomPercent: 50,
    summary:
      'Dividing the frame equally at mid-hip can feel static when worn in high-contrast colors. To make an equal split look editorial, unify top and bottom in a single monochromatic shade or belt cleanly at the waist.',
    silhouetteNote:
      'If wearing an untucked hip-length blazer over mid-rise trousers, keep both garments in tonal obsidian or warm ivory so the eye reads one vertical column.',
    tailoringSpecs: [
      { metric: 'Blazer Length', value: '70–74 cm (mid-seat cover)' },
      { metric: 'Color Strategy', value: 'Monochrome or low-contrast tonal' },
      { metric: 'Waist Cue', value: 'Single-button suppression or slim leather belt' },
    ],
    formulaExample: 'Monochrome Obsidian Tuxedo Blazer + Matching Tailored Trousers + Oxblood Clutch',
    presetId: 'nocturnal-smoking',
  },
];

export interface CapsuleItem {
  id: string;
  number: string;
  name: string;
  category: 'Tailoring' | 'Knitwear & Tops' | 'Bottoms' | 'Leather & Footwear';
  fabric: string;
  color: string;
  colorHex: string;
  maisonReference: string;
  stylingNote: string;
}

export const CAPSULE_ITEMS: CapsuleItem[] = [
  {
    id: 'cap-1',
    number: '01',
    name: 'Double-Faced Camel Overcoat',
    category: 'Tailoring',
    fabric: '620gsm Virgin Wool & Cashmere',
    color: 'Warm Camel',
    colorHex: '#B48D63',
    maisonReference: 'Max Mara 101801 lineage',
    stylingNote: 'Wear belted for hourglass architecture or open over monochrome ivory to establish a 2/3 drape.',
  },
  {
    id: 'cap-2',
    number: '02',
    name: 'Sharp-Shoulder Obsidian Blazer',
    category: 'Tailoring',
    fabric: 'Super 130s Grain de Poudre Wool',
    color: 'Obsidian Black',
    colorHex: '#141414',
    maisonReference: 'Saint Laurent Le Smoking',
    stylingNote: 'The daytime-to-evening anchor; structured shoulders frame the collarbone and refine casual knits.',
  },
  {
    id: 'cap-3',
    number: '03',
    name: 'Cropped Architectural Spencer',
    category: 'Tailoring',
    fabric: '340gsm Barathea Wool',
    color: 'Obsidian Black',
    colorHex: '#141414',
    maisonReference: 'Alexander McQueen / YSL',
    stylingNote: 'Instant 1/3–2/3 proportion calibrator when paired with pleated high-rise trousers.',
  },
  {
    id: 'cap-4',
    number: '04',
    name: 'Crisp Ivory Silk-Cotton Poplin Shirt',
    category: 'Knitwear & Tops',
    fabric: '22-Momme Silk & Long-Staple Cotton',
    color: 'Warm Ivory',
    colorHex: '#F4F1EA',
    maisonReference: 'The Row atelier shirting',
    stylingNote: 'Leave two collar buttons undone and French-tuck to reveal the trouser waistband cleanly.',
  },
  {
    id: 'cap-5',
    number: '05',
    name: 'Fine-Gauge Cashmere Turtleneck',
    category: 'Knitwear & Tops',
    fabric: '2-Ply Scottish Cashmere',
    color: 'Warm Camel',
    colorHex: '#B48D63',
    maisonReference: 'Max Mara / The Row',
    stylingNote: 'Slim rib silhouette layers effortlessly under structured wool blazers without adding sleeve bulk.',
  },
  {
    id: 'cap-6',
    number: '06',
    name: 'Sculpted Heavyweight Silk Shell',
    category: 'Knitwear & Tops',
    fabric: 'Matte Double Crêpe de Chine',
    color: 'Obsidian Black',
    colorHex: '#141414',
    maisonReference: 'The Row',
    stylingNote: 'Minimalist boatneck line acts as a silent canvas beneath coats or dramatic tailoring.',
  },
  {
    id: 'cap-7',
    number: '07',
    name: 'High-Rise Pleated Ivory Trousers',
    category: 'Bottoms',
    fabric: '310gsm Fluid Tropical Wool',
    color: 'Warm Ivory',
    colorHex: '#F4F1EA',
    maisonReference: 'The Row / Max Mara',
    stylingNote: 'Tailor hem to kiss the vamp of your shoe so the leg reads as a continuous 2/3 vertical line.',
  },
  {
    id: 'cap-8',
    number: '08',
    name: 'Tailored Cigarette Wool Trousers',
    category: 'Bottoms',
    fabric: 'High-Twist Obsidian Worsted Wool',
    color: 'Obsidian Black',
    colorHex: '#141414',
    maisonReference: 'Saint Laurent',
    stylingNote: 'Balances oversized coats and architectural tunics with crisp ankle-grazing precision.',
  },
  {
    id: 'cap-9',
    number: '09',
    name: 'Architectural Wool Column Skirt',
    category: 'Bottoms',
    fabric: 'Double-Knit Merino Compact Wool',
    color: 'Deep Charcoal',
    colorHex: '#3A3938',
    maisonReference: 'Maison Margiela / The Row',
    stylingNote: 'Mid-calf length with a clean rear vent transitions smoothly from loafer to sculpted ankle boot.',
  },
  {
    id: 'cap-10',
    number: '10',
    name: 'Oxblood Box-Calfskin Loafers',
    category: 'Leather & Footwear',
    fabric: 'Vegetable-Tanned Full-Grain Calf',
    color: 'Oxblood Burgundy',
    colorHex: '#6B0F1A',
    maisonReference: 'The Row / Bottega Veneta',
    stylingNote: 'Introduces quiet chromatic depth against ivory, camel, and black without competing with tailoring.',
  },
  {
    id: 'cap-11',
    number: '11',
    name: 'Sculpted Obsidian Ankle Boots',
    category: 'Leather & Footwear',
    fabric: 'Supple Nappa Calfskin, 55mm Heel',
    color: 'Obsidian Black',
    colorHex: '#141414',
    maisonReference: 'Maison Margiela / Saint Laurent',
    stylingNote: 'Sleek vamp slips seamlessly beneath wide-leg hems to add invisible height.',
  },
  {
    id: 'cap-12',
    number: '12',
    name: 'Woven Oxblood Structured Clutch',
    category: 'Leather & Footwear',
    fabric: 'Intrecciato Lambskin & Calf',
    color: 'Oxblood Burgundy',
    colorHex: '#6B0F1A',
    maisonReference: 'Bottega Veneta',
    stylingNote: 'Logo-free woven texture signals heritage craftsmanship through touch and shadow rather than hardware.',
  },
];

export interface MaisonArchive {
  id: string;
  accessionCode: string;
  name: string;
  city: string;
  regionFilter: 'Paris' | 'Italy' | 'New York' | 'London';
  founded: string;
  founder: string;
  ethos: string;
  iconicPiece: string;
  iconicYear: string;
  signatureFabric: string;
  proportionSignature: string;
  stylingTakeaway: string;
  monograph: string[];
  palette: { name: string; hex: string }[];
  image?: string;
  customPlate?: 'the-row' | 'bottega-veneta' | 'alexander-mcqueen';
  fittingPresetId: string;
}

export const MAISON_ARCHIVES: MaisonArchive[] = [
  {
    id: 'saint-laurent',
    accessionCode: 'ARC. YSL. 1966',
    name: 'Saint Laurent',
    city: 'Paris',
    regionFilter: 'Paris',
    founded: '1961',
    founder: 'Yves Saint Laurent & Pierre Bergé',
    ethos: 'Razor-sharp nocturnal tailoring and liberated masculine-feminine architecture.',
    iconicPiece: 'Le Smoking Tuxedo Suit',
    iconicYear: '1966',
    signatureFabric: 'Grain de poudre virgin wool with silk-satin peak lapels',
    proportionSignature: 'Strong extended shoulder tapering to an elongated, slender trouser column.',
    stylingTakeaway: 'Anchor an evening or daytime monochrome look with crisp lapels and bare collarbone restraint.',
    monograph: [
      'Introduced in Autumn/Winter 1966, Le Smoking dismantled eveningwear conventions by translating Savile Row dinner tailoring into an unmistakably modern silhouette. Its enduring power lies in architectural clarity: high armholes, elongated peak lapels, and an unbroken obsidian line.',
      'In a quiet luxury wardrobe, the Saint Laurent code translates to disciplined dark neutrals, sharp shoulder construction, and high-contrast ivory shirting that requires minimal jewelry.',
    ],
    palette: [
      { name: 'Obsidian', hex: '#0D0D0D' },
      { name: 'Chalk Ivory', hex: '#F4F1EA' },
      { name: 'Noir Satin', hex: '#2B2B2B' },
    ],
    image: EDITORIAL_IMAGES.saintLaurent,
    fittingPresetId: 'nocturnal-smoking',
  },
  {
    id: 'max-mara',
    accessionCode: 'ARC. MM. 1981',
    name: 'Max Mara',
    city: 'Reggio Emilia / Milan',
    regionFilter: 'Italy',
    founded: '1951',
    founder: 'Achille Maramotti',
    ethos: 'Architectural Italian outerwear defined by sumptuous cloth weight and tonal calm.',
    iconicPiece: 'The 101801 Icon Overcoat',
    iconicYear: '1981',
    signatureFabric: 'Double-faced camel hair, cashmere, and beaver wool with hand pick-stitching',
    proportionSignature: 'Generous 2/3 cocooning coat volume balanced by fluid tonal layers beneath.',
    stylingTakeaway: 'Build warm tone-on-tone columns—camel over ecru and sand—punctuated by deep oxblood leather.',
    monograph: [
      'Designed in 1981 by Anne-Marie Beretta, the 101801 coat remains the purest benchmark of industrial-meets-artisanal coatmaking. Constructed from 73 precise operations with kimono sleeves designed to roll back effortlessly, it accommodates shifting decades without changing a single millimeter of pattern.',
      'Max Mara teaches the quiet luxury dresser that true presence comes from cloth drape and chromatic warmth rather than rigid ornamentation.',
    ],
    palette: [
      { name: 'Camel Hair', hex: '#B48D63' },
      { name: 'Warm Ivory', hex: '#F4F1EA' },
      { name: 'Oxblood Calf', hex: '#6B0F1A' },
    ],
    image: EDITORIAL_IMAGES.maxMara,
    fittingPresetId: 'milanese-drape',
  },
  {
    id: 'the-row',
    accessionCode: 'ARC. TR. 2006',
    name: 'The Row',
    city: 'New York',
    regionFilter: 'New York',
    founded: '2006',
    founder: 'Mary-Kate & Ashley Olsen',
    ethos: 'Hushed, museum-grade perfection of everyday forms, zero visible branding, peerless drape.',
    iconicPiece: 'The Fluid Tailored Wool Column & Margaux Silhouette',
    iconicYear: '2018',
    signatureFabric: 'Double-faced Italian cashmere, washed silk organza, and matte saddle calfskin',
    proportionSignature: 'Deliberately relaxed ease with razor-calibrated hems and unbroken monochrome elongation.',
    stylingTakeaway: 'Allow fabrics to hover slightly off the body; proportion and negative space carry the look.',
    monograph: [
      'Named in homage to London’s Savile Row, the house began with a single obsession: perfecting the white T-shirt. Over two decades, it has evolved into the global gold standard of serene minimalism—where seams vanish, linings rival exteriors, and silhouettes whisper rather than perform.',
      'Applying The Row’s discipline means sizing for graceful movement and trusting unhurried neutral pairings in chalk, slate, espresso, and obsidian.',
    ],
    palette: [
      { name: 'Alabaster', hex: '#F5F2EB' },
      { name: 'Obsidian', hex: '#141414' },
      { name: 'Espresso', hex: '#3B2820' },
    ],
    customPlate: 'the-row',
    fittingPresetId: 'parisian-column',
  },
  {
    id: 'bottega-veneta',
    accessionCode: 'ARC. BV. 1966',
    name: 'Bottega Veneta',
    city: 'Vicenza / Milan',
    regionFilter: 'Italy',
    founded: '1966',
    founder: 'Michele Taddei & Renzo Zengiaro',
    ethos: '“When your own initials are enough”—tactile woven craftsmanship in place of logos.',
    iconicPiece: 'Intrecciato Woven Leather Craft',
    iconicYear: '1975',
    signatureFabric: 'Hand-woven Intrecciato lambskin fettucce and sculpted bonded wool',
    proportionSignature: 'Clean sculptural tailoring offset by rich, three-dimensional leather accessories.',
    stylingTakeaway: 'Let texture act as pattern: a woven oxblood leather clutch elevates plain ivory wool instantly.',
    monograph: [
      'Born in Vicenza’s artisanal leather workshops, Bottega Veneta invented its signature Intrecciato weave originally to reinforce soft glove leather for sewing machines. The resulting diagonal lattice became fashion’s most recognizable anti-logo emblem.',
      'Within an editorial minimalist wardrobe, Bottega Veneta proves that restraint never means flatness—interplay between matte wool, smooth silk, and deep woven burgundy leather creates unmistakable richness.',
    ],
    palette: [
      { name: 'Barolo Oxblood', hex: '#6B0F1A' },
      { name: 'Fondant', hex: '#3B2820' },
      { name: 'Travertine', hex: '#E6DFD5' },
    ],
    customPlate: 'bottega-veneta',
    fittingPresetId: 'vicenza-craft',
  },
  {
    id: 'maison-margiela',
    accessionCode: 'ARC. MMG. 1988',
    name: 'Maison Margiela',
    city: 'Paris',
    regionFilter: 'Paris',
    founded: '1988',
    founder: 'Martin Margiela',
    ethos: 'Conceptual deconstruction, anonymous craftsmanship, and poetic raw-edge tailoring.',
    iconicPiece: 'Artisanal Deconstructed Overcoat & Tabi Boot',
    iconicYear: '1989',
    signatureFabric: 'Raw-selvedge ivory wool, basted canvas interlining, and vegetable-dyed nappa',
    proportionSignature: 'Intentional sculptural volume, elongated sleeves, and unexpected seam architecture.',
    stylingTakeaway: 'Introduce one cerebral, subtly deconstructed piece to keep quiet luxury sharp and modern.',
    monograph: [
      'Maison Margiela shifted contemporary minimalism from mere neatness into intellectual inquiry. By turning linings outward, celebrating basting stitches, and painting atelier furniture uniform matte white, the house focused total attention on form and material provenance.',
      'Even a subtle nod—such as an unlined ivory coat with raw lapel edges or a sculptural architectural ankle boot—gives a minimal capsule unmistakable editorial rigor.',
    ],
    palette: [
      { name: 'Atelier White', hex: '#F7F6F2' },
      { name: 'Graphite', hex: '#434345' },
      { name: 'Obsidian', hex: '#111111' },
    ],
    image: EDITORIAL_IMAGES.maisonMargiela,
    fittingPresetId: 'atelier-deconstruct',
  },
  {
    id: 'alexander-mcqueen',
    accessionCode: 'ARC. AMQ. 1992',
    name: 'Alexander McQueen',
    city: 'London',
    regionFilter: 'London',
    founded: '1992',
    founder: 'Lee Alexander McQueen',
    ethos: 'Savile Row bespoke precision infused with dark romantic tension and sculpted poise.',
    iconicPiece: 'The Sculpted Slash & Cinched Peplum Tailoring',
    iconicYear: '1996',
    signatureFabric: 'Heavyweight British barathea wool, horsehair canvas, and deep oxblood silk',
    proportionSignature: 'Razor-defined waist suppression paired with sculpted shoulders and dramatic trouser length.',
    stylingTakeaway: 'Use sharp waist definition and deep burgundy accents to bring quiet drama to classic black tailoring.',
    monograph: [
      'Trained on Savile Row at Anderson & Sheppard before founding his London house, Alexander McQueen understood garment anatomy from the internal horsehair canvas outward. His tailoring carves posture—lifting the shoulder, narrowing the waist, and framing movement with theatrical poise.',
      'Distilled into everyday quiet luxury, the McQueen archive informs our sharpest cropped blazers, obsidian-and-oxblood evening pairings, and crisp structured outerwear.',
    ],
    palette: [
      { name: 'Savile Obsidian', hex: '#0D0D0D' },
      { name: 'Oxblood Velvet', hex: '#6B0F1A' },
      { name: 'Bone Ivory', hex: '#F1ECE4' },
    ],
    customPlate: 'alexander-mcqueen',
    fittingPresetId: 'savile-sculptor',
  },
];

export type ArchetypeId =
  | 'parisian-architect'
  | 'milanese-minimalist'
  | 'conceptual-purist'
  | 'romantic-sculptor';

export interface QuizQuestion {
  id: string;
  kicker: string;
  question: string;
  options: {
    id: string;
    label: string;
    detail: string;
    archetype: ArchetypeId;
  }[];
}

export const STYLE_DNA_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    kicker: 'Silhouette Instinct',
    question: 'When you step into a room, which outline feels most effortlessly yours?',
    options: [
      {
        id: 'q1-a',
        label: 'Sharp shoulders and an unbroken narrow column',
        detail: 'Structured lapels, high-waisted tailoring, crisp 1/3–2/3 clarity.',
        archetype: 'parisian-architect',
      },
      {
        id: 'q1-b',
        label: 'Fluid, enveloping drape in tactile layers',
        detail: 'Belted cashmere coats, soft wide trousers, relaxed luxury ease.',
        archetype: 'milanese-minimalist',
      },
      {
        id: 'q1-c',
        label: 'Unconventional proportion with quiet raw edges',
        detail: 'Dropped shoulders, asymmetric lapels, architectural negative space.',
        archetype: 'conceptual-purist',
      },
      {
        id: 'q1-d',
        label: 'Sculpted waist definition with poised presence',
        detail: 'Tailored spencer jackets, structured lines, refined evening drama.',
        archetype: 'romantic-sculptor',
      },
    ],
  },
  {
    id: 'q2',
    kicker: 'Chromatic Discipline',
    question: 'Which tonal palette feels calmest and most authoritative to wear daily?',
    options: [
      {
        id: 'q2-a',
        label: 'Obsidian Black, Chalk Ivory & Cool Graphite',
        detail: 'High-contrast nocturnal precision.',
        archetype: 'parisian-architect',
      },
      {
        id: 'q2-b',
        label: 'Warm Camel, Alabaster & Barolo Oxblood',
        detail: 'Sunlit Italian warmth anchored by deep leather tones.',
        archetype: 'milanese-minimalist',
      },
      {
        id: 'q2-c',
        label: 'Atelier Ivory, Stone Slate & Raw Charcoal',
        detail: 'Gallery-quiet tonal restraint.',
        archetype: 'conceptual-purist',
      },
      {
        id: 'q2-d',
        label: 'Deep Obsidian, Oxblood Velvet & Bone',
        detail: 'Rich contrast with subtle sculptural intensity.',
        archetype: 'romantic-sculptor',
      },
    ],
  },
  {
    id: 'q3',
    kicker: 'Material Tactility',
    question: 'Which textile immediately draws your hand on a showroom rail?',
    options: [
      {
        id: 'q3-a',
        label: 'Crisp grain de poudre wool & silk satin',
        detail: 'Dry hand-feel that holds a razor trouser crease.',
        archetype: 'parisian-architect',
      },
      {
        id: 'q3-b',
        label: 'Double-faced camel cashmere & woven calfskin',
        detail: 'Weightless warmth and artisan leatherwork.',
        archetype: 'milanese-minimalist',
      },
      {
        id: 'q3-c',
        label: 'Unlined selvedge wool & washed matte linen',
        detail: 'Honest, exposed construction with natural texture.',
        archetype: 'conceptual-purist',
      },
      {
        id: 'q3-d',
        label: 'Heavyweight Savile Row barathea & box calf',
        detail: 'Dense, sculptural cloth that carves the silhouette.',
        archetype: 'romantic-sculptor',
      },
    ],
  },
  {
    id: 'q4',
    kicker: 'First Investment',
    question: 'If you could commission a single lifetime piece today, what would it be?',
    options: [
      {
        id: 'q4-a',
        label: 'A bespoke single-breasted obsidian tuxedo blazer',
        detail: 'Tailored to skim the shoulder and endure twenty seasons.',
        archetype: 'parisian-architect',
      },
      {
        id: 'q4-b',
        label: 'A sweeping belted double-faced camel overcoat',
        detail: 'An heirloom outer layer that elevates even a plain tee.',
        archetype: 'milanese-minimalist',
      },
      {
        id: 'q4-c',
        label: 'A raw-edged ivory architectural coat with minimal seams',
        detail: 'Understated intellectual design recognized only by insiders.',
        archetype: 'conceptual-purist',
      },
      {
        id: 'q4-d',
        label: 'A cinched cropped wool spencer with structured cuffs',
        detail: 'Precision tailoring that frames every high-rise silhouette.',
        archetype: 'romantic-sculptor',
      },
    ],
  },
  {
    id: 'q5',
    kicker: 'Evening Uniform',
    question: 'How do you interpret formal evening elegance?',
    options: [
      {
        id: 'q5-a',
        label: 'Silk shirt unbuttoned at the collar under sharp tailoring',
        detail: 'Unfussy, slightly rakish Left Bank polish.',
        archetype: 'parisian-architect',
      },
      {
        id: 'q5-b',
        label: 'Monochrome ivory wool trousers with an oxblood woven clutch',
        detail: 'Luminous tonal restraint instead of conventional black.',
        archetype: 'milanese-minimalist',
      },
      {
        id: 'q5-c',
        label: 'Sculptural ankle boots paired with a stark column skirt',
        detail: 'Modern gallery poise with unexpected silhouette geometry.',
        archetype: 'conceptual-purist',
      },
      {
        id: 'q5-d',
        label: 'Obsidian tailoring accented by deep burgundy leather and crisp gold',
        detail: 'Controlled drama rooted in classical craft.',
        archetype: 'romantic-sculptor',
      },
    ],
  },
  {
    id: 'q6',
    kicker: 'Styling Principle',
    question: 'What is your non-negotiable rule before leaving the house?',
    options: [
      {
        id: 'q6-a',
        label: 'Verify the 1/3–2/3 waist break and clean trouser hem',
        detail: 'Proportion discipline above all else.',
        archetype: 'parisian-architect',
      },
      {
        id: 'q6-b',
        label: 'Balance at least three tactile natural fibers in one look',
        detail: 'Cashmere, wool, and supple leather in quiet dialogue.',
        archetype: 'milanese-minimalist',
      },
      {
        id: 'q6-c',
        label: 'Remove one decorative element before walking out the door',
        detail: 'Subtraction creates visual clarity.',
        archetype: 'conceptual-purist',
      },
      {
        id: 'q6-d',
        label: 'Ensure strong posture through shoulder and waist structure',
        detail: 'Garments should frame the wearer like architecture.',
        archetype: 'romantic-sculptor',
      },
    ],
  },
];

export interface StyleArchetype {
  id: ArchetypeId;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  proportionFormula: string;
  palette: { name: string; hex: string }[];
  maisonIds: string[];
  starterCapsule: string[];
  fittingPresetId: string;
}

export const STYLE_ARCHETYPES: Record<ArchetypeId, StyleArchetype> = {
  'parisian-architect': {
    id: 'parisian-architect',
    code: 'DNA 01 — RIVE GAUCHE',
    title: 'The Parisian Architect',
    subtitle: 'Disciplined monochrome, razor shoulders, and crisp 1/3–2/3 clarity.',
    description:
      'Your instinct leans toward graphic restraint and effortless masculine-feminine tailoring. Rather than chasing ornament, you command attention through sharp lapels, elongated legs, and an unwavering commitment to obsidian, chalk ivory, and fine silk shirting.',
    proportionFormula: '1/3 Structured Top (Cropped Spencer or Tucked Silk) + 2/3 High-Rise Tailored Column',
    palette: [
      { name: 'Obsidian', hex: '#0D0D0D' },
      { name: 'Chalk Ivory', hex: '#F4F1EA' },
      { name: 'Charcoal', hex: '#434345' },
      { name: 'Oxblood Accent', hex: '#6B0F1A' },
    ],
    maisonIds: ['saint-laurent', 'the-row'],
    starterCapsule: [
      'Sharp-Shoulder Obsidian Tuxedo Blazer',
      'Ivory Silk-Cotton Poplin Shirt',
      'High-Rise Pleated Ivory Wool Trousers',
      'Sleek Obsidian Pointed Ankle Boots',
      'Structured Oxblood Leather Clutch',
    ],
    fittingPresetId: 'parisian-column',
  },
  'milanese-minimalist': {
    id: 'milanese-minimalist',
    code: 'DNA 02 — BRERA & VICENZA',
    title: 'The Milanese Minimalist',
    subtitle: 'Warm tonal harmony, heirloom cashmere coats, and tactile woven leather.',
    description:
      'You define luxury through hand-feel, drape, and sunlit warmth. Your strongest looks layer camel, alabaster, and warm espresso in serene 2/3 sweeping outerwear proportions, anchored by deeply saturated oxblood calfskin accessories.',
    proportionFormula: '2/3 Sculptural Belted Overcoat + 1/3 Sleek Tonal Trouser & Loafer Base',
    palette: [
      { name: 'Camel Hair', hex: '#B48D63' },
      { name: 'Warm Ivory', hex: '#FAF9F6' },
      { name: 'Espresso', hex: '#3B2820' },
      { name: 'Barolo Oxblood', hex: '#6B0F1A' },
    ],
    maisonIds: ['max-mara', 'bottega-veneta'],
    starterCapsule: [
      'Double-Faced Camel Icon Overcoat',
      '2-Ply Cashmere Turtleneck Knit',
      'Fluid Ivory Wide-Leg Trousers',
      'Oxblood Box-Calfskin Loafers',
      'Woven Intrecciato Burgundy Clutch',
    ],
    fittingPresetId: 'milanese-drape',
  },
  'conceptual-purist': {
    id: 'conceptual-purist',
    code: 'DNA 03 — ATELIER BLANC',
    title: 'The Conceptual Purist',
    subtitle: 'Gallery-quiet ivory minimalism, architectural volume, and intellectual edge.',
    description:
      'You view clothing as spatial sculpture. Drawn to raw-edged tailoring, serene tonal layering, and unexpected silhouette geometry, you reject predictable polish in favor of museum-calm restraint and deliberate negative space.',
    proportionFormula: '2/3 Deconstructed Ivory Overcoat + Clean Narrow Graphite Column',
    palette: [
      { name: 'Atelier Ivory', hex: '#F4F1EA' },
      { name: 'Stone Slate', hex: '#7A7F85' },
      { name: 'Graphite', hex: '#434345' },
      { name: 'Obsidian', hex: '#141414' },
    ],
    maisonIds: ['maison-margiela', 'the-row'],
    starterCapsule: [
      'Deconstructed Ivory Wool Overcoat',
      'Matte Charcoal Sculpted Knit',
      'Compact Wool Mid-Calf Column Skirt',
      'Architectural Split-Line Ankle Boots',
      'Minimalist Unbranded Leather Folio',
    ],
    fittingPresetId: 'atelier-deconstruct',
  },
  'romantic-sculptor': {
    id: 'romantic-sculptor',
    code: 'DNA 04 — SAVILE ROW',
    title: 'The Romantic Sculptor',
    subtitle: 'Carved waistlines, bespoke British structure, and deep oxblood tension.',
    description:
      'Your wardrobe balances strict editorial minimalism with dark, poetic structure. You gravitate toward cinched cropped tailoring, dense barathea wools, and high-impact pairings of obsidian and oxblood that feel regal yet intensely modern.',
    proportionFormula: '1/3 Cinched Cropped Spencer + 2/3 Elongated High-Waist Cigarette or Wide Column',
    palette: [
      { name: 'Savile Obsidian', hex: '#0D0D0D' },
      { name: 'Oxblood Burgundy', hex: '#6B0F1A' },
      { name: 'Bone Ivory', hex: '#EFECE6' },
      { name: 'Deep Espresso', hex: '#3B2820' },
    ],
    maisonIds: ['alexander-mcqueen', 'saint-laurent'],
    starterCapsule: [
      'Cinched Cropped Barathea Spencer',
      'High-Collar Ivory Silk Blouse',
      'High-Rise Obsidian Tailored Trousers',
      'Sculpted Heel Obsidian Boots',
      'Deep Oxblood Structured Box Bag',
    ],
    fittingPresetId: 'savile-sculptor',
  },
};

export type GarmentCategory = 'outerwear' | 'top' | 'bottom' | 'footwear' | 'accessory';

export interface GarmentColorOption {
  name: string;
  hex: string;
  strokeHex: string;
  isLight?: boolean;
}

export const GARMENT_COLORS: Record<string, GarmentColorOption> = {
  obsidian: { name: 'Obsidian', hex: '#161616', strokeHex: '#333333' },
  ivory: { name: 'Warm Ivory', hex: '#F3EFE6', strokeHex: '#C9C1B4', isLight: true },
  camel: { name: 'Camel', hex: '#B48D63', strokeHex: '#8C6944' },
  oxblood: { name: 'Oxblood', hex: '#6B0F1A', strokeHex: '#46080F' },
  charcoal: { name: 'Charcoal', hex: '#3F3E3D', strokeHex: '#262524' },
  espresso: { name: 'Espresso', hex: '#3E2A22', strokeHex: '#241712' },
  slate: { name: 'Stone Slate', hex: '#7D7E7A', strokeHex: '#595A56' },
};

export interface FittingGarment {
  id: string;
  name: string;
  category: GarmentCategory;
  maison: string;
  fabric: string;
  defaultColorKey: keyof typeof GARMENT_COLORS;
  allowedColors: (keyof typeof GARMENT_COLORS)[];
  silhouetteType: string;
  /** Used by proportion engine: 'cropped' | 'mid' | 'long' | 'none' */
  lengthProfile: 'cropped' | 'mid' | 'long' | 'none';
  note: string;
}

export const FITTING_WARDROBE: FittingGarment[] = [
  // OUTERWEAR
  {
    id: 'out-none',
    name: 'No Outerwear (Clean Base)',
    category: 'outerwear',
    maison: 'Atelier Base',
    fabric: 'Unlayered silhouette',
    defaultColorKey: 'ivory',
    allowedColors: ['ivory'],
    silhouetteType: 'none',
    lengthProfile: 'none',
    note: 'Highlights pure top-to-trouser proportion.',
  },
  {
    id: 'out-spencer',
    name: 'Cropped Wool Spencer Jacket',
    category: 'outerwear',
    maison: 'Alexander McQueen',
    fabric: '340gsm Barathea Wool',
    defaultColorKey: 'obsidian',
    allowedColors: ['obsidian', 'oxblood', 'ivory', 'charcoal'],
    silhouetteType: 'spencer',
    lengthProfile: 'cropped',
    note: 'Ends at the natural waist to lock in an unmistakable 1/3–2/3 ratio.',
  },
  {
    id: 'out-smoking',
    name: 'Le Smoking Tuxedo Blazer',
    category: 'outerwear',
    maison: 'Saint Laurent',
    fabric: 'Grain de Poudre & Satin Lapel',
    defaultColorKey: 'obsidian',
    allowedColors: ['obsidian', 'ivory', 'oxblood', 'espresso'],
    silhouetteType: 'blazer',
    lengthProfile: 'mid',
    note: 'Architectural peak lapel and sharp extended shoulder.',
  },
  {
    id: 'out-camel-coat',
    name: '101801 Belted Icon Overcoat',
    category: 'outerwear',
    maison: 'Max Mara',
    fabric: '620gsm Double-Faced Camel Wool',
    defaultColorKey: 'camel',
    allowedColors: ['camel', 'obsidian', 'espresso', 'ivory'],
    silhouetteType: 'long-coat',
    lengthProfile: 'long',
    note: 'Mid-calf drape establishing a commanding 2/3–1/3 Milanese line.',
  },
  {
    id: 'out-margiela-coat',
    name: 'Deconstructed Raw-Edge Coat',
    category: 'outerwear',
    maison: 'Maison Margiela',
    fabric: 'Unlined Selvedge Atelier Wool',
    defaultColorKey: 'ivory',
    allowedColors: ['ivory', 'charcoal', 'obsidian', 'slate'],
    silhouetteType: 'deconstructed-coat',
    lengthProfile: 'long',
    note: 'Asymmetric folded lapel with exposed white basting detail.',
  },

  // TOPS
  {
    id: 'top-poplin',
    name: 'Crisp Silk-Poplin Shirt',
    category: 'top',
    maison: 'The Row',
    fabric: '22-Momme Silk Cotton',
    defaultColorKey: 'ivory',
    allowedColors: ['ivory', 'obsidian', 'slate'],
    silhouetteType: 'shirt',
    lengthProfile: 'mid',
    note: 'Open collar V-line elongates the neck beneath blazers.',
  },
  {
    id: 'top-turtleneck',
    name: 'Fine-Gauge Cashmere Turtleneck',
    category: 'top',
    maison: 'Max Mara',
    fabric: '2-Ply Scottish Cashmere',
    defaultColorKey: 'camel',
    allowedColors: ['camel', 'obsidian', 'ivory', 'oxblood', 'charcoal'],
    silhouetteType: 'turtleneck',
    lengthProfile: 'mid',
    note: 'Sleek column neckline built for seamless tonal layering.',
  },
  {
    id: 'top-shell',
    name: 'Sculpted Matte Silk Shell',
    category: 'top',
    maison: 'The Row',
    fabric: 'Double Crêpe de Chine',
    defaultColorKey: 'obsidian',
    allowedColors: ['obsidian', 'ivory', 'oxblood', 'espresso'],
    silhouetteType: 'boatneck',
    lengthProfile: 'cropped',
    note: 'Clean boatneck line sits quietly under sharp tailoring.',
  },

  // BOTTOMS
  {
    id: 'bot-wide-trouser',
    name: 'High-Rise Pleated Wide Trousers',
    category: 'bottom',
    maison: 'The Row',
    fabric: '310gsm Fluid Tropical Wool',
    defaultColorKey: 'ivory',
    allowedColors: ['ivory', 'obsidian', 'camel', 'charcoal', 'espresso'],
    silhouetteType: 'wide-trouser',
    lengthProfile: 'long',
    note: '31 cm front rise creates a long, unbroken 2/3 lower silhouette.',
  },
  {
    id: 'bot-cigarette',
    name: 'Tailored Cigarette Trousers',
    category: 'bottom',
    maison: 'Saint Laurent',
    fabric: 'High-Twist Worsted Wool',
    defaultColorKey: 'obsidian',
    allowedColors: ['obsidian', 'charcoal', 'ivory', 'oxblood'],
    silhouetteType: 'cigarette',
    lengthProfile: 'long',
    note: 'Precision tapered leg ideal beneath sweeping 2/3 overcoats.',
  },
  {
    id: 'bot-column-skirt',
    name: 'Mid-Calf Wool Column Skirt',
    category: 'bottom',
    maison: 'Maison Margiela',
    fabric: 'Compact Merino Double-Knit',
    defaultColorKey: 'charcoal',
    allowedColors: ['charcoal', 'obsidian', 'ivory', 'oxblood'],
    silhouetteType: 'column-skirt',
    lengthProfile: 'mid',
    note: 'Minimalist vertical sheath with crisp architectural hem.',
  },

  // FOOTWEAR
  {
    id: 'foot-pointed-boot',
    name: 'Sculpted Pointed Ankle Boots',
    category: 'footwear',
    maison: 'Saint Laurent',
    fabric: 'Supple Nappa Calfskin',
    defaultColorKey: 'obsidian',
    allowedColors: ['obsidian', 'oxblood', 'espresso'],
    silhouetteType: 'boot',
    lengthProfile: 'none',
    note: 'Elongated toe extends the trouser line seamlessly.',
  },
  {
    id: 'foot-loafer',
    name: 'Box-Calfskin Minimalist Loafers',
    category: 'footwear',
    maison: 'The Row',
    fabric: 'Vegetable-Tanned Calfskin',
    defaultColorKey: 'oxblood',
    allowedColors: ['oxblood', 'obsidian', 'espresso'],
    silhouetteType: 'loafer',
    lengthProfile: 'none',
    note: 'Refined low vamp grounds wide-leg wool trousers.',
  },
  {
    id: 'foot-tabi',
    name: 'Architectural Split-Toe Boots',
    category: 'footwear',
    maison: 'Maison Margiela',
    fabric: 'Soft Glove Calfskin',
    defaultColorKey: 'obsidian',
    allowedColors: ['obsidian', 'ivory', 'oxblood'],
    silhouetteType: 'tabi',
    lengthProfile: 'none',
    note: 'Subtle sculptural punctuation for minimalist columns.',
  },

  // ACCESSORIES
  {
    id: 'acc-clutch',
    name: 'Intrecciato Woven Clutch',
    category: 'accessory',
    maison: 'Bottega Veneta',
    fabric: 'Hand-Woven Lambskin',
    defaultColorKey: 'oxblood',
    allowedColors: ['oxblood', 'obsidian', 'espresso', 'camel'],
    silhouetteType: 'clutch',
    lengthProfile: 'none',
    note: 'Tactile diagonal weave adds quiet focal depth.',
  },
  {
    id: 'acc-tote',
    name: 'Structured Atelier Top-Handle',
    category: 'accessory',
    maison: 'The Row',
    fabric: 'Matte Saddle Calfskin',
    defaultColorKey: 'oxblood',
    allowedColors: ['oxblood', 'obsidian', 'espresso', 'ivory'],
    silhouetteType: 'top-handle',
    lengthProfile: 'none',
    note: 'Zero visible hardware; pure architectural gusset geometry.',
  },
  {
    id: 'acc-belt',
    name: 'Slim Sculpted Leather Belt',
    category: 'accessory',
    maison: 'Alexander McQueen',
    fabric: 'Box Calf & Brushed Brass',
    defaultColorKey: 'oxblood',
    allowedColors: ['oxblood', 'obsidian', 'espresso'],
    silhouetteType: 'belt',
    lengthProfile: 'none',
    note: 'Marks the exact 1/3 waistline with razor clarity.',
  },
];

export interface OutfitState {
  outerwearId: string;
  outerwearColor: keyof typeof GARMENT_COLORS;
  topId: string;
  topColor: keyof typeof GARMENT_COLORS;
  bottomId: string;
  bottomColor: keyof typeof GARMENT_COLORS;
  footwearId: string;
  footwearColor: keyof typeof GARMENT_COLORS;
  accessoryId: string;
  accessoryColor: keyof typeof GARMENT_COLORS;
  tucked: boolean;
}

export interface OutfitPreset {
  id: string;
  name: string;
  subtitle: string;
  outfit: OutfitState;
}

export const OUTFIT_PRESETS: Record<string, OutfitPreset> = {
  'parisian-column': {
    id: 'parisian-column',
    name: 'Rive Gauche 1/3–2/3',
    subtitle: 'Cropped obsidian spencer over flowing ivory wool',
    outfit: {
      outerwearId: 'out-spencer',
      outerwearColor: 'obsidian',
      topId: 'top-shell',
      topColor: 'obsidian',
      bottomId: 'bot-wide-trouser',
      bottomColor: 'ivory',
      footwearId: 'foot-pointed-boot',
      footwearColor: 'obsidian',
      accessoryId: 'acc-clutch',
      accessoryColor: 'oxblood',
      tucked: true,
    },
  },
  'milanese-drape': {
    id: 'milanese-drape',
    name: 'Milanese 2/3 Camel Drape',
    subtitle: 'Iconic camel overcoat with ivory tailoring & oxblood leather',
    outfit: {
      outerwearId: 'out-camel-coat',
      outerwearColor: 'camel',
      topId: 'top-turtleneck',
      topColor: 'ivory',
      bottomId: 'bot-wide-trouser',
      bottomColor: 'ivory',
      footwearId: 'foot-loafer',
      footwearColor: 'oxblood',
      accessoryId: 'acc-tote',
      accessoryColor: 'oxblood',
      tucked: true,
    },
  },
  'nocturnal-smoking': {
    id: 'nocturnal-smoking',
    name: 'Le Smoking Monochrome',
    subtitle: 'Obsidian tuxedo tailoring with crisp ivory silk',
    outfit: {
      outerwearId: 'out-smoking',
      outerwearColor: 'obsidian',
      topId: 'top-poplin',
      topColor: 'ivory',
      bottomId: 'bot-cigarette',
      bottomColor: 'obsidian',
      footwearId: 'foot-pointed-boot',
      footwearColor: 'obsidian',
      accessoryId: 'acc-clutch',
      accessoryColor: 'oxblood',
      tucked: true,
    },
  },
  'vicenza-craft': {
    id: 'vicenza-craft',
    name: 'Vicenza Tactile Neutral',
    subtitle: 'Tonal cashmere & woven oxblood leatherwork',
    outfit: {
      outerwearId: 'out-none',
      outerwearColor: 'ivory',
      topId: 'top-turtleneck',
      topColor: 'camel',
      bottomId: 'bot-wide-trouser',
      bottomColor: 'espresso',
      footwearId: 'foot-loafer',
      footwearColor: 'oxblood',
      accessoryId: 'acc-clutch',
      accessoryColor: 'oxblood',
      tucked: true,
    },
  },
  'atelier-deconstruct': {
    id: 'atelier-deconstruct',
    name: 'Atelier Blanc Study',
    subtitle: 'Deconstructed ivory wool over stark charcoal column',
    outfit: {
      outerwearId: 'out-margiela-coat',
      outerwearColor: 'ivory',
      topId: 'top-turtleneck',
      topColor: 'charcoal',
      bottomId: 'bot-cigarette',
      bottomColor: 'obsidian',
      footwearId: 'foot-tabi',
      footwearColor: 'obsidian',
      accessoryId: 'acc-tote',
      accessoryColor: 'obsidian',
      tucked: true,
    },
  },
  'savile-sculptor': {
    id: 'savile-sculptor',
    name: 'Savile Row Oxblood Contrast',
    subtitle: 'Cinched oxblood spencer with obsidian tailored column',
    outfit: {
      outerwearId: 'out-spencer',
      outerwearColor: 'oxblood',
      topId: 'top-poplin',
      topColor: 'ivory',
      bottomId: 'bot-cigarette',
      bottomColor: 'obsidian',
      footwearId: 'foot-pointed-boot',
      footwearColor: 'obsidian',
      accessoryId: 'acc-belt',
      accessoryColor: 'oxblood',
      tucked: true,
    },
  },
};

export interface ProportionAnalysis {
  topRatio: number;
  bottomRatio: number;
  classification: string;
  verdict: string;
  critique: string;
}

export function analyzeOutfitProportion(outfit: OutfitState): ProportionAnalysis {
  const outerwear = FITTING_WARDROBE.find((g) => g.id === outfit.outerwearId);
  const bottom = FITTING_WARDROBE.find((g) => g.id === outfit.bottomId);
  const top = FITTING_WARDROBE.find((g) => g.id === outfit.topId);

  const isMonochrome =
    (outfit.outerwearId !== 'out-none'
      ? outfit.outerwearColor === outfit.bottomColor
      : outfit.topColor === outfit.bottomColor);

  if (outerwear && outerwear.lengthProfile === 'long') {
    const isNarrowBottom = bottom?.silhouetteType === 'cigarette' || bottom?.silhouetteType === 'column-skirt';
    return {
      topRatio: 66,
      bottomRatio: 34,
      classification: '2/3 — 1/3 Architectural Drape',
      verdict: isNarrowBottom ? 'Ideal Sculptural Balance' : 'Fluid Editorial Volume',
      critique: isNarrowBottom
        ? 'Sweeping mid-calf outerwear dominates the upper two-thirds while the tailored lower silhouette grounds the look cleanly.'
        : 'Generous coat drape paired with fluid wide trousers creates relaxed Milanese volume; keep the inner top tucked to preserve waist clarity.',
    };
  }

  if (outerwear && outerwear.lengthProfile === 'cropped') {
    return {
      topRatio: 33,
      bottomRatio: 67,
      classification: '1/3 — 2/3 Golden Elongation',
      verdict: 'Optimal Quiet Luxury Proportion',
      critique:
        'The cropped spencer terminates precisely at the upper third, allowing the high-waisted lower column to elongate the silhouette effortlessly.',
    };
  }

  if (outerwear && outerwear.lengthProfile === 'mid') {
    if (isMonochrome) {
      return {
        topRatio: 45,
        bottomRatio: 55,
        classification: 'Monochrome Tailored Column',
        verdict: 'Harmonized Tonal Elongation',
        critique:
          'Even with a hip-length blazer, matching blazer and trouser tones erase the mid-hip horizontal break so the eye reads a continuous vertical line.',
      };
    }
    return {
      topRatio: outfit.tucked ? 42 : 50,
      bottomRatio: outfit.tucked ? 58 : 50,
      classification: outfit.tucked ? '42 / 58 — Open-Blazer Elongation' : '50 / 50 — Equal Split',
      verdict: outfit.tucked ? 'Refined Layered Balance' : 'Consider Tucking Inner Top',
      critique: outfit.tucked
        ? 'Keeping the inner top tucked beneath an open hip-length blazer restores an upper-third focal point inside the lapel frame.'
        : 'An untucked top under a hip-length blazer divides the frame evenly. Toggle "Tuck Top" or switch to monochrome trousers to restore elongation.',
    };
  }

  // No outerwear
  if (outfit.tucked || top?.lengthProfile === 'cropped') {
    return {
      topRatio: 34,
      bottomRatio: 66,
      classification: '1/3 — 2/3 Pure Minimalism',
      verdict: 'Crisp Architectural Ratio',
      critique:
        'Clean waist definition at the upper third maximizes leg length and lets textile quality carry the entire composition.',
    };
  }

  return {
    topRatio: 48,
    bottomRatio: 52,
    classification: '50 / 50 — Relaxed Untucked Split',
    verdict: isMonochrome ? 'Tonal Column Ease' : 'Tuck or Add Cropped Layer',
    critique: isMonochrome
      ? 'Tonal continuity softens the equal split into an unhurried, gallery-calm silhouette.'
      : 'Contrasting top and bottom hemmed at mid-hip cuts height visually. Toggle "Tuck Top" or add a slim belt to shift into a 1/3–2/3 ratio.',
  };
}
