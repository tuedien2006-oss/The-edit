(function () {
  'use strict';

  var EDITORIAL_IMAGES = {
    hero: './images/hero/cover-colonnade.jpg',
    proportionGuide: './images/guides/proportion-staircase.jpg',
    capsuleWardrobe: './images/guides/capsule-atelier.jpg',
    saintLaurent: './images/maisons/saint-laurent.jpg',
    maxMara: './images/maisons/max-mara.jpg',
    maisonMargiela: './images/maisons/maison-margiela.jpg',
    theRow: './images/fitting/look-row-monolith.jpg',
    bottegaVeneta: './images/fitting/accessories-atelier.jpg',
    alexanderMcQueen: './images/fitting/look-bolero-ivory.jpg',
    fitBoleroIvory: './images/fitting/look-bolero-ivory.jpg',
    fitYslTuxedo: './images/fitting/look-ysl-tuxedo.jpg',
    fitMaxMaraCamel: './images/fitting/look-maxmara-camel.jpg',
    fitRowMonolith: './images/fitting/look-row-monolith.jpg',
    fitCapeOxblood: './images/fitting/look-cape-oxblood.jpg',
    fitAccessories: './images/fitting/accessories-atelier.jpg',
  };

  var EDITORIAL_ARTICLES = [
    {
      id: 'architecture-of-restraint',
      department: 'COVER ESSAY',
      title: 'The Architecture of Restraint: Why Quiet Luxury Endures',
      subtitle:
        'When ornament falls away, seam placement, shoulder tension, and unlined cashmere become the entire vocabulary of presence.',
      author: 'Claire Beaumont',
      readTime: '7 min read',
      issue: 'Issue No. 14 · Autumn / Winter',
      image: EDITORIAL_IMAGES.hero,
      figureCaption:
        'Plate I — Deep oxblood double-faced wool cape over ivory pleated trousers beneath the Palais-Royal colonnade, Paris.',
      pullQuote:
        'True luxury never announces itself across a room; it rewards the second glance when drape, weight, and proportion align.',
      relatedMaisonId: 'the-row',
      paragraphs: [
        'Every decade produces a brief rebellion against visual noise, yet quiet luxury endures not as a passing aesthetic mood, but as an exacting discipline of construction. Strip a garment of hardware, contrasting topstitching, and external branding, and the atelier has nowhere to hide. A sleeve pitch off by four millimeters or an under-pressed lapel edge immediately betrays itself.',
        'Across Paris, Milan, and New York, the most persuasive collections of the season rely on three quiet instruments: negative space around the collarbone, unbroken vertical leg lines, and mineral-toned textiles milled from long-staple camel hair, virgin wool, and matte silk crepe. Rather than competing for attention, the silhouette frames the wearer.',
        'At its finest, restraint feels tactile rather than austere. An oxblood wool cape thrown over chalk-ivory tailoring creates contrast without spectacle—anchoring the eye in deep tonal richness while leaving movement effortless from morning appointments to evening gallery openings.',
      ],
      marginNotes: [
        {
          label: 'Material Benchmark',
          text: 'Double-faced 580gsm virgin wool eliminates bulky lining seams while preserving crisp architectural fall.',
        },
        {
          label: 'Tonal Anchor',
          text: 'Replacing optic white with warm chalk ivory softens high-contrast pairings alongside obsidian or burgundy.',
        },
        {
          label: 'House Reference',
          text: 'See The Row & Max Mara in the Maison Archives for unlined outer-layer construction studies.',
        },
      ],
    },
    {
      id: 'golden-ratio-dressing',
      department: 'PROPORTION LAB',
      title: 'Mastering the 1/3 to 2/3 Silhouette Rule',
      subtitle:
        'How shifting the visual waistline upward by five centimeters transforms stature, posture, and everyday tailoring.',
      author: 'Julien Moreau',
      readTime: '5 min read',
      issue: 'Issue No. 14 · Tailoring Craft',
      image: EDITORIAL_IMAGES.proportionGuide,
      figureCaption:
        'Plate II — Cropped obsidian bolero jacket stacked cleanly over high-rise ivory palazzo trousers on travertine stone.',
      pullQuote:
        'Divide the body in halves and you look static; divide it into one-third and two-thirds and the eye reads continuous upward motion.',
      relatedMaisonId: 'saint-laurent',
      paragraphs: [
        'Proportion is the silent grammar behind every memorable outfit. Long before color harmony or accessory pairing comes into play, the eye registers where a garment divides the torso from the leg. A jacket hem ending right at mid-hip cuts the frame into two equal 50/50 blocks, subtly compressing height.',
        'By raising the visual break into the upper third—either through a cropped outer layer, a clean French tuck, or a high-waisted trouser waist—the lower two-thirds become an uninterrupted column. Even with flat leather loafers or low kitten heels, the silhouette lengthens immediately.',
        'The inverse formula, 2/3 over 1/3, offers an equally deliberate alternative when anchored by an enveloping wool coat that terminates below the knee, revealing a calibrated narrow column of tailored ankle and boot below.',
      ],
      marginNotes: [
        {
          label: 'Golden Break',
          text: 'Aim for top visual mass at 33–36% of total body height above the trouser waistband.',
        },
        {
          label: 'Monochrome Column',
          text: 'Keeping shoes in the same tonal family as wide trousers extends the 2/3 leg line further.',
        },
      ],
    },
    {
      id: 'twelve-piece-capsule',
      department: 'WARDROBE SYSTEM',
      title: 'The Twelve-Piece Atelier Capsule',
      subtitle:
        'An interlocking wardrobe matrix of twelve disciplined garments capable of thirty-six unhurried combinations.',
      author: 'Elena Visconti',
      readTime: '6 min read',
      issue: 'Issue No. 14 · Living Archive',
      image: EDITORIAL_IMAGES.capsuleWardrobe,
      figureCaption:
        'Plate III — Backstage stone table arrangement: brushed cashmere knitwear, crisp ivory poplin, and structured leather goods.',
      pullQuote:
        'A cohesive wardrobe is not built from isolated statement pieces, but from garments that speak the same tonal and structural language.',
      relatedMaisonId: 'bottega-veneta',
      paragraphs: [
        'Decision fatigue disappears the moment every coat, shirt, trouser, and shoe in a closet shares a unified color temperature and drape weight. Instead of assembling outfits from scratch each morning, a twelve-piece capsule allows any upper layer to land seamlessly over any lower column.',
        'The framework pairs two decisive coats—one sweeping camel wrap and one razor-sharp obsidian blazer—with three fluid tops, three foundational trousers and skirts, two pairs of handcrafted Italian leather shoes, and two structural leather accessories.',
        'Notice that novelty is intentionally replaced by texture contrast: crisp cotton poplin under brushed cashmere, matte wool gabardine beside glazed calfskin, and sculptural silver hardware catching low evening light.',
      ],
      marginNotes: [
        {
          label: 'Color Discipline',
          text: 'Obsidian, warm ivory, espresso, camel, and a single oxblood accent form a complete tonal circuit.',
        },
        {
          label: 'Interactive Checklist',
          text: 'Track your personal wardrobe gaps directly inside Styling Guides -> 12-Piece Capsule.',
        },
      ],
    },
    {
      id: 'paris-noir-atelier',
      department: 'HOUSE MONOGRAPH',
      title: 'Le Smoking & The Nocturne Tailoring Lineage',
      subtitle:
        'From Rive Gauche velvet evening lapels to contemporary razor-edged menswear wool cut for fluid movement.',
      author: 'Henriette Delacroix',
      readTime: '6 min read',
      issue: 'Issue No. 14 · Archival Study',
      image: EDITORIAL_IMAGES.saintLaurent,
      figureCaption:
        'Plate IV — Architectural grain-de-poudre tuxedo jacket with satin peak lapels against Paris zinc rooftops at dusk.',
      pullQuote:
        'Borrowing from masculine evening codes was never imitation—it was an act of sharpening stillness into power.',
      relatedMaisonId: 'saint-laurent',
      paragraphs: [
        'When wool grain-de-poudre meets narrow silk satin lapels under twilight air, tailoring stops behaving like office uniform and becomes nocturnal armor. Sharp shoulder roping creates geometry; liquid silk charmeuse underneath restores ease.',
        'Modern ateliers continue refining that dialogue: lengthening the blazer sleeve half a centimeter past the wrist bone, hollowing the waist without pinching, and letting wide trousers puddle softly over pointed leather.',
      ],
      marginNotes: [
        {
          label: 'Key Textile',
          text: 'Grain-de-poudre virgin wool resists creasing while holding a razor-clean lapel roll.',
        },
      ],
    },
  ];

  var PROPORTION_MODES = [
    {
      id: 'one-third-two-thirds',
      ratioLabel: '1/3 · 2/3',
      title: '1/3 Top · 2/3 Bottom',
      overlayTopPercent: 34,
      topShare: 34,
      bottomShare: 66,
      summary:
        'The foundational lengthening ratio. A cropped outer layer or tucked blouse anchors the upper third so high-rise trousers or skirts command the remaining two-thirds.',
      tailoringSpec: 'Cropped jacket hem ending 2cm above iliac crest; trouser rise 31–33cm.',
      shoePairing: 'Pointed leather pump or sleek almond-toe boot tucked cleanly beneath trouser hem.',
      bestFor: 'Day-to-evening tailoring, petite-to-tall elongation, crisp architectural balance.',
      fittingPresetId: 'cropped-column',
    },
    {
      id: 'two-thirds-one-third',
      ratioLabel: '2/3 · 1/3',
      title: '2/3 Coat · 1/3 Lower Line',
      overlayTopPercent: 66,
      topShare: 66,
      bottomShare: 34,
      summary:
        'Enveloping longline drama. An ankle-grazing coat or elongated tunic commands the upper two-thirds, framed by a clean vertical lower third of boots and ankle line.',
      tailoringSpec: 'Coat hem hitting mid-calf (2/3 vertical drop) with belted or unfastened vertical lapel.',
      shoePairing: 'Sculpted knee-high or shaft leather boot with zero gap at the hemline.',
      bestFor: 'Winter cashmere dressing, Milanese wrap coats, dramatic gallery silhouettes.',
      fittingPresetId: 'maxmara-camel',
    },
    {
      id: 'half-half',
      ratioLabel: '1/2 · 1/2',
      title: '1/2 · 1/2 Symmetrical Split',
      overlayTopPercent: 50,
      topShare: 50,
      bottomShare: 50,
      summary:
        'Equidistant horizontal division across mid-hip. Can appear visually static unless deliberately offset with tonal monochrome textiles or elevated heel height.',
      tailoringSpec: 'Classic mid-hip blazer over mid-rise straight trousers without waist definition.',
      shoePairing: 'Monochrome shoe matching trouser shade to soften the horizontal midpoint break.',
      bestFor: 'Relaxed studio uniforms when rendered head-to-toe in a single unbroken tone.',
      fittingPresetId: 'therow-monolith',
    },
  ];

  var CAPSULE_ITEMS = [
    {
      id: 'cap-1',
      category: 'Outerwear',
      name: 'Double-Faced Camel Wrap Coat',
      spec: 'Unlined 600gsm brushed camel hair · mid-calf architectural sweep',
      shade: 'Camel',
      colorHex: '#C19A6B',
      roles: ['2/3 longline anchor', 'Weekend & travel drape'],
    },
    {
      id: 'cap-2',
      category: 'Outerwear',
      name: 'Single-Breasted Grain-de-Poudre Blazer',
      spec: 'Structured roped shoulder · matte horn button closure',
      shade: 'Obsidian',
      colorHex: '#141414',
      roles: ['Evening tailoring', 'Over-shoulder cape layer'],
    },
    {
      id: 'cap-3',
      category: 'Outerwear',
      name: 'Cropped Wool Bolero Jacket',
      spec: 'Box-cut upper-third hem · concealed placket',
      shade: 'Oxblood',
      colorHex: '#6B0F1A',
      roles: ['1/3 proportion builder', 'Tonal accent layer'],
    },
    {
      id: 'cap-4',
      category: 'Tailoring & Bottoms',
      name: 'High-Rise Wide Palazzo Trouser',
      spec: 'Double front pleat · fluid wool gabardine puddle hem',
      shade: 'Ivory Chalk',
      colorHex: '#F3EFE6',
      roles: ['2/3 elongating column', 'Day-to-dinner foundation'],
    },
    {
      id: 'cap-5',
      category: 'Tailoring & Bottoms',
      name: 'Tailored Cigarette Wool Trouser',
      spec: 'Sharp center crease · cropped ankle slit',
      shade: 'Obsidian',
      colorHex: '#141414',
      roles: ['Parisian evening uniform', 'Loafer pairing'],
    },
    {
      id: 'cap-6',
      category: 'Tailoring & Bottoms',
      name: 'Bias-Cut Satin Midi Skirt',
      spec: 'Heavy hammered silk charmeuse · fluid movement',
      shade: 'Espresso',
      colorHex: '#3A261D',
      roles: ['Texture contrast', 'Knitwear pairing'],
    },
    {
      id: 'cap-7',
      category: 'Knitwear & Shirting',
      name: 'Fine-Gauge Cashmere Turtleneck',
      spec: '18-gauge Italian spun cashmere · second-skin rib neck',
      shade: 'Obsidian',
      colorHex: '#141414',
      roles: ['Tucked 1/3 base', 'Under-coat insulator'],
    },
    {
      id: 'cap-8',
      category: 'Knitwear & Shirting',
      name: 'Oversized Poplin Atelier Shirt',
      spec: 'Crisp Swiss long-staple cotton · elongated French cuff',
      shade: 'Ivory Silk',
      colorHex: '#FAF8F2',
      roles: ['Layered collar detail', 'Half-tuck ease'],
    },
    {
      id: 'cap-9',
      category: 'Knitwear & Shirting',
      name: 'Draped Silk Charmeuse Tank',
      spec: 'High architectural bateau neckline · matte finish',
      shade: 'Oxblood',
      colorHex: '#6B0F1A',
      roles: ['Under-blazer glow', 'Evening monochrome'],
    },
    {
      id: 'cap-10',
      category: 'Footwear & Leather',
      name: 'Pointed Calfskin Slingback Pump',
      spec: '45mm sculptural heel · elongated toe box',
      shade: 'Obsidian',
      colorHex: '#141414',
      roles: ['Trouser hem balance', 'Formal polish'],
    },
    {
      id: 'cap-11',
      category: 'Footwear & Leather',
      name: 'Hand-Lasted Penny Loafer',
      spec: 'Supple box calf · stacked leather welt sole',
      shade: 'Oxblood',
      colorHex: '#6B0F1A',
      roles: ['Editorial daytime ease', 'Menswear counterpoint'],
    },
    {
      id: 'cap-12',
      category: 'Footwear & Leather',
      name: 'Intrecciato Top-Handle Clutch',
      spec: 'Unbranded woven nappa leather · sculptural clasp',
      shade: 'Espresso',
      colorHex: '#3A261D',
      roles: ['Logo-free focal point', 'Artisanal texture'],
    },
  ];

  var MAISON_ARCHIVES = [
    {
      id: 'saint-laurent',
      name: 'Saint Laurent',
      city: 'Paris',
      founded: '1961',
      atelierAddress: '24 Rue de l’Université, 75007 Paris',
      image: EDITORIAL_IMAGES.saintLaurent,
      kicker: 'RIVE GAUCHE NOCTURNE',
      signatureCode: 'Razor-edged Le Smoking tailoring, satin peak lapels, and dramatic dark proportions.',
      keySilhouette: 'Sharp-shouldered tuxedo jacket over high-waisted cigarette or fluid wool trousers.',
      editorialNote:
        'Saint Laurent defined modern feminine authority by translating bespoke men’s evening tailoring into fluid obsidian wool—unapologetically nocturnal yet stripped of excess ornament.',
      archivalMetrics: [
        { label: 'Core Textile', value: 'Grain-de-poudre wool & silk satin' },
        { label: 'Primary Palette', value: 'Obsidian, Chalk, Deep Oxblood' },
        { label: 'Signature Break', value: 'Elongated 2/3 jacket over narrow column' },
      ],
      fittingPresetId: 'ysl-nocturne',
    },
    {
      id: 'max-mara',
      name: 'Max Mara',
      city: 'Italy',
      founded: '1951',
      atelierAddress: 'Via Giulia Maramotti 4, Reggio Emilia',
      image: EDITORIAL_IMAGES.maxMara,
      kicker: 'MILANESE CASHMERE MONOLITH',
      signatureCode: 'Unlined double-faced camel coats, tonal caramel layering, and calm utilitarian poise.',
      keySilhouette: 'Sweeping kimono-sleeve wrap coat tied softly over monochrome cashmere.',
      editorialNote:
        'Born in Reggio Emilia with industrial precision and couture cloth, Max Mara turned everyday outerwear into quiet luxury architecture—proof that pure coat volume carries an entire look.',
      archivalMetrics: [
        { label: 'Core Textile', value: 'Double-faced camel hair & virgin wool' },
        { label: 'Primary Palette', value: 'Warm Camel, Ivory, Espresso' },
        { label: 'Signature Break', value: 'Enveloping 2/3 longline sweep' },
      ],
      fittingPresetId: 'maxmara-camel',
    },
    {
      id: 'the-row',
      name: 'The Row',
      city: 'New York',
      founded: '2006',
      atelierAddress: '609 Greenwich Street, New York',
      image: EDITORIAL_IMAGES.theRow,
      kicker: 'QUIET MONOLITHIC DRAPE',
      signatureCode: 'Minimalist restraint, invisible construction seams, and generous unhurried volume.',
      keySilhouette: 'Fluid ankle-skimming coat layered over floor-grazing pleated trousers.',
      editorialNote:
        'Named after Savile Row yet unmistakably New York, The Row treats restraint as luxury’s ultimate flex—relying on fabric weight, muted earth shades, and calm negative space.',
      archivalMetrics: [
        { label: 'Core Textile', value: 'Brushed cashmere & Japanese gabardine' },
        { label: 'Primary Palette', value: 'Chalk Ivory, Charcoal, Obsidian' },
        { label: 'Signature Break', value: 'Unbroken tonal column' },
      ],
      fittingPresetId: 'therow-monolith',
    },
    {
      id: 'bottega-veneta',
      name: 'Bottega Veneta',
      city: 'Italy',
      founded: '1966',
      atelierAddress: 'Palazzo San Fedele, Milan',
      image: EDITORIAL_IMAGES.bottegaVeneta,
      kicker: 'ARTISANAL INTRECCIATO CRAFT',
      signatureCode: 'Logo-free leather weaving, sculptural knitwear, and rich tactile depth.',
      keySilhouette: 'Textured leather outer layer balanced against architectural A-line or wide tailoring.',
      editorialNote:
        'True to its founding motto—“When your own initials are enough”—Bottega Veneta replaces hardware with hand-woven leather geometry and saturated oxblood and espresso tones.',
      archivalMetrics: [
        { label: 'Core Textile', value: 'Intrecciato nappa & heavy bouclé' },
        { label: 'Primary Palette', value: 'Oxblood, Espresso, Fondant, Cream' },
        { label: 'Signature Break', value: 'Tactile 1/3 upper focus' },
      ],
      fittingPresetId: 'bottega-tactile',
    },
    {
      id: 'maison-margiela',
      name: 'Maison Margiela',
      city: 'Paris',
      founded: '1988',
      atelierAddress: '163 Rue Saint-Maur, 75011 Paris',
      image: EDITORIAL_IMAGES.maisonMargiela,
      kicker: 'DECONSTRUCTED GALLERY FORM',
      signatureCode: 'Exposed white basting, architectural asymmetry, and gallery-ready avant-garde poise.',
      keySilhouette: 'Deconstructed trench or tailored coat worn with split-toe Tabi silhouette.',
      editorialNote:
        'Margiela treats garment anatomy with intellectual curiosity—turning lining, seam allowances, and raw canvas into deliberate poetry without sacrificing couture wearability.',
      archivalMetrics: [
        { label: 'Core Textile', value: 'Crisp cotton gabardine & chalk wool' },
        { label: 'Primary Palette', value: 'Gallery Chalk, Slate, Raw Obsidian' },
        { label: 'Signature Break', value: 'Sculpted asymmetric layer' },
      ],
      fittingPresetId: 'margiela-atelier',
    },
    {
      id: 'alexander-mcqueen',
      name: 'Alexander McQueen',
      city: 'London',
      founded: '1992',
      atelierAddress: '27 Old Bond Street, London',
      image: EDITORIAL_IMAGES.alexanderMcQueen,
      kicker: 'SAVILE ROW DRAMATICS',
      signatureCode: 'Anatomical bodice sculpting, razor-sharp waist definition, and romantic gothic rigor.',
      keySilhouette: 'Corseted or nipped-waist tailored blazer opening onto sweeping palazzo lines.',
      editorialNote:
        'Trained on Savile Row before turning tailoring inward into sculpture, McQueen delivers unmatched spine and shoulder tension—anchoring the waist to elevate the entire posture.',
      archivalMetrics: [
        { label: 'Core Textile', value: 'Barathea wool & silk faille' },
        { label: 'Primary Palette', value: 'Obsidian, Deep Oxblood, Ivory' },
        { label: 'Signature Break', value: 'Sculpted 1/3 waisted upper line' },
      ],
      fittingPresetId: 'cropped-column',
    },
  ];

  var STYLE_DNA_QUESTIONS = [
    {
      id: 'q1',
      question: 'Which architectural impression best describes your ideal entrance?',
      options: [
        {
          label: 'Calm Monolith',
          detail: 'Unbroken monochrome wool and soft floor-skimming drape.',
          archetype: 'architect',
        },
        {
          label: 'Nocturnal Razor',
          detail: 'Sharp Savile shoulder pads, dark satin lapels, and evening polish.',
          archetype: 'nocturne',
        },
        {
          label: 'Tactile Warmth',
          detail: 'Woven leather, rich camel cashmere, and quiet earth pigments.',
          archetype: 'tactile',
        },
        {
          label: 'Gallery Form',
          detail: 'Asymmetric cuts, raw edge tailoring, and intellectual contrast.',
          archetype: 'avant',
        },
      ],
    },
    {
      id: 'q2',
      question: 'How do you prefer to handle proportion on a daily basis?',
      options: [
        {
          label: 'Clean 1/3 · 2/3 Column',
          detail: 'Cropped jacket or tucked knit above high-waisted trousers.',
          archetype: 'architect',
        },
        {
          label: 'Dramatic 2/3 Long Coat',
          detail: 'Enveloping coat sweep with sleek boots anchoring the hem.',
          archetype: 'nocturne',
        },
        {
          label: 'Relaxed Layering',
          detail: 'Softly belted cashmere coat over supple wide silhouettes.',
          archetype: 'tactile',
        },
        {
          label: 'Unexpected Asymmetric Break',
          detail: 'Longline shirting under structured cropped outer layers.',
          archetype: 'avant',
        },
      ],
    },
    {
      id: 'q3',
      question: 'Select the textile dialogue that draws your hand first on a garment rack:',
      options: [
        {
          label: 'Matte Japanese Wool Gabardine',
          detail: 'Dry hand-feel that holds clean vertical pleats.',
          archetype: 'architect',
        },
        {
          label: 'Grain-de-Poudre & Silk Satin',
          detail: 'Deep evening black against subtle sheen.',
          archetype: 'nocturne',
        },
        {
          label: 'Double-Faced Cashmere & Woven Calf',
          detail: 'Supple warmth and tactile artisanal grain.',
          archetype: 'tactile',
        },
        {
          label: 'Crisp Chalk Poplin & Raw Canvas',
          detail: 'Sculptural stiffness with tailored basting stitch accents.',
          archetype: 'avant',
        },
      ],
    },
    {
      id: 'q4',
      question: 'Which chromatic anchor belongs at the center of your wardrobe?',
      options: [
        {
          label: 'Warm Chalk Ivory & Charcoal',
          detail: 'Serene daylight neutrals with whisper-soft contrast.',
          archetype: 'architect',
        },
        {
          label: 'Pure Obsidian & Oxblood',
          detail: 'High-contrast depth sharpened by burgundy accent pieces.',
          archetype: 'nocturne',
        },
        {
          label: 'Camel, Espresso & Cream',
          detail: 'Milanese warmth grounded in natural mineral shades.',
          archetype: 'tactile',
        },
        {
          label: 'Optic Paper, Slate & Ink',
          detail: 'Gallery-toned neutrals built for graphic contrast.',
          archetype: 'avant',
        },
      ],
    },
    {
      id: 'q5',
      question: 'What role should footwear play in finishing an ensemble?',
      options: [
        {
          label: 'Whisper-Minimal Loafers',
          detail: 'Barely-there leather that disappears into the trouser hem.',
          archetype: 'architect',
        },
        {
          label: 'Sculpted Pointed Pumps',
          detail: 'Knife-sharp toe extending the stride.',
          archetype: 'nocturne',
        },
        {
          label: 'Supple Architectural Ankle Boots',
          detail: 'Rounded leather craftsmanship built for movement.',
          archetype: 'tactile',
        },
        {
          label: 'Avant-Garde Split-Toe Boots',
          detail: 'Distinctive silhouette signature visible beneath tailored cuffs.',
          archetype: 'avant',
        },
      ],
    },
    {
      id: 'q6',
      question: 'At 6:30 PM on a gallery evening, what single piece completes the look?',
      options: [
        {
          label: 'An Unbranded Slim Silk Belt',
          detail: 'Subtle waist calibration with concealed clasp.',
          archetype: 'architect',
        },
        {
          label: 'A Satin-Lapel Jacket Over Bare Collarbones',
          detail: 'Instant evening pivot without changing trousers.',
          archetype: 'nocturne',
        },
        {
          label: 'An Intrecciato Woven Leather Clutch',
          detail: 'Tactile luxury felt in the hand.',
          archetype: 'tactile',
        },
        {
          label: 'A Sculptural Silver Bangle Over Long Sleeve',
          detail: 'Single deliberate metallic note against ivory fabric.',
          archetype: 'avant',
        },
      ],
    },
  ];

  var STYLE_ARCHETYPES = {
    architect: {
      id: 'architect',
      kicker: 'QUIET ARCHITECTURAL MINIMALIST',
      title: 'The Quiet Architect',
      mantra: 'Purity of line, unhurried drape, and tonal calm.',
      description:
        'Your eye naturally edits out clutter in favor of negative space, crisp 1/3–2/3 vertical elongation, and whisper-quiet tailoring. You look most compelling when fabric quality carries the entire silhouette.',
      signatureRatio: '1/3 Top · 2/3 Palazzo Column',
      palette: [
        { name: 'Chalk Ivory', hex: '#F3EFE6' },
        { name: 'Obsidian', hex: '#141414' },
        { name: 'Warm Slate', hex: '#4A4B4E' },
        { name: 'Camel Silk', hex: '#C19A6B' },
      ],
      tailoringRules: [
        'Anchor trousers at the true high waist to keep the lower two-thirds unbroken.',
        'Prioritize double-faced unlined wool and matte silk crepe over heavy hardware.',
        'Match leather footwear closely to trouser depth to extend leg geometry.',
      ],
      alignedMaisonIds: ['the-row', 'max-mara'],
      fittingPresetId: 'therow-monolith',
    },
    nocturne: {
      id: 'nocturne',
      kicker: 'RIVE GAUCHE TAILOR',
      title: 'The Nocturne Tailor',
      mantra: 'Sharp shoulders, dark silk, and decisive evening discipline.',
      description:
        'Rooted in Parisian evening codes, you gravitate toward sculptural blazers, deep obsidian palettes, and controlled flashes of oxblood. Precision fit at the shoulder and waist gives every outfit quiet authority.',
      signatureRatio: 'Crisp Waist Break · Pointed Toe',
      palette: [
        { name: 'Obsidian', hex: '#0D0D0D' },
        { name: 'Deep Oxblood', hex: '#6B0F1A' },
        { name: 'Ivory Silk', hex: '#FAF8F2' },
        { name: 'Espresso', hex: '#3A261D' },
      ],
      tailoringRules: [
        'Keep shoulder seams sharp and clean; let inner silk layers soften the neckline.',
        'Use a single oxblood knit or leather loafer against black tailoring for depth.',
        'Preserve a slim lapel-to-hem vertical line by leaving blazers unbuttoned in motion.',
      ],
      alignedMaisonIds: ['saint-laurent', 'alexander-mcqueen'],
      fittingPresetId: 'ysl-nocturne',
    },
    tactile: {
      id: 'tactile',
      kicker: 'MILANESE SENSORY COLLECTOR',
      title: 'The Tactile Collector',
      mantra: 'Rich cashmere weight, woven leather, and earth-toned warmth.',
      description:
        'Luxury for you is sensory and lasting. Enveloping camel wrap coats, buttery woven nappa clutches, and tonal layering in espresso and warm cream allow you to move effortlessly without rigidity.',
      signatureRatio: '2/3 Wrap Coat · 1/3 Boot Line',
      palette: [
        { name: 'Warm Camel', hex: '#C19A6B' },
        { name: 'Espresso', hex: '#3A261D' },
        { name: 'Chalk Cream', hex: '#F3EFE6' },
        { name: 'Burgundy', hex: '#6B0F1A' },
      ],
      tailoringRules: [
        'Pair smooth silk or poplin shirts beside brushed camel hair and woven calfskin.',
        'Cinch wrap coats slightly above the natural waist to preserve 1/3–2/3 harmony.',
        'Choose architectural leather accessories free of external logos.',
      ],
      alignedMaisonIds: ['max-mara', 'bottega-veneta'],
      fittingPresetId: 'maxmara-camel',
    },
    avant: {
      id: 'avant',
      kicker: 'GALLERY CONCEPTUALIST',
      title: 'The Gallery Formalist',
      mantra: 'Constructive tension, crisp poplin contrast, and considered asymmetry.',
      description:
        'You treat dressing as spatial composition. Deconstructed lapels, layered collar lines, and distinctive footwear create thoughtful friction inside an otherwise disciplined monochrome frame.',
      signatureRatio: 'Asymmetric Layer · Architectural Hem',
      palette: [
        { name: 'Gallery Chalk', hex: '#FAF8F2' },
        { name: 'Slate Charcoal', hex: '#4A4B4E' },
        { name: 'Obsidian', hex: '#141414' },
        { name: 'Oxblood Accent', hex: '#6B0F1A' },
      ],
      tailoringRules: [
        'Let one crisp structural collar or cuff peek deliberately beyond outerwear hems.',
        'Pair heavy wool trousers with sculptural footwear silhouettes.',
        'Limit color count to two mineral tones plus one deliberate oxblood or metallic anchor.',
      ],
      alignedMaisonIds: ['maison-margiela', 'alexander-mcqueen'],
      fittingPresetId: 'margiela-atelier',
    },
  };

  var GARMENT_COLORS = [
    { id: 'obsidian', name: 'Obsidian', hex: '#171717', stroke: '#333333' },
    { id: 'ivory', name: 'Ivory Silk', hex: '#F3EFE6', stroke: '#CFC7BA' },
    { id: 'oxblood', name: 'Oxblood', hex: '#6B0F1A', stroke: '#4A0810' },
    { id: 'camel', name: 'Camel', hex: '#C19A6B', stroke: '#9B764A' },
    { id: 'espresso', name: 'Espresso', hex: '#3A261D', stroke: '#231610' },
    { id: 'slate', name: 'Slate Charcoal', hex: '#4A4B4E', stroke: '#2F3033' },
  ];

  var GARMENT_FINISHES = [
    { id: 'wool', name: 'Virgin Wool', note: 'Matte architectural fall' },
    { id: 'silk', name: 'Silk Satin', note: 'Liquid bias-cut highlight' },
    { id: 'cashmere', name: 'Cashmere', note: 'Brushed warm nap' },
    { id: 'leather', name: 'Calfskin', note: 'Supple glazed finish' },
  ];

  var STAGE_BACKDROPS = [
    { id: 'travertine', name: 'Palais Salon', sub: 'Travertine Daylight' },
    { id: 'noir', name: 'Rive Gauche', sub: 'Noir Runway' },
    { id: 'milan', name: 'Milan Atelier', sub: 'Golden Dusk' },
  ];

  var FITTING_WARDROBE = [
    // Outerwear
    {
      id: 'outer-none',
      category: 'outerwear',
      name: 'No Outer Layer',
      silhouette: 'Clean knit or shirting silhouette',
      proportionHint: 'Reveals natural top/bottom waist break',
      defaultColorId: 'obsidian',
      svgShape: 'none',
    },
    {
      id: 'outer-bolero',
      category: 'outerwear',
      name: 'Cropped Architectural Bolero',
      silhouette: 'Upper-third cropped jacket ending at high waist',
      proportionHint: 'Establishes sharp 1/3 top ratio',
      defaultColorId: 'oxblood',
      svgShape: 'bolero',
    },
    {
      id: 'outer-tuxedo',
      category: 'outerwear',
      name: 'Rive Gauche Smoking Blazer',
      silhouette: 'Roped shoulders with peak satin lapel',
      proportionHint: 'Structured hip-skimming tailoring',
      defaultColorId: 'obsidian',
      svgShape: 'blazer',
    },
    {
      id: 'outer-wrap-coat',
      category: 'outerwear',
      name: 'Double-Faced Long Wrap Coat',
      silhouette: 'Sweeping mid-calf coat with soft lapel fold',
      proportionHint: 'Creates dramatic 2/3 outer coat column',
      defaultColorId: 'camel',
      svgShape: 'coat',
    },
    {
      id: 'outer-cape',
      category: 'outerwear',
      name: 'Palais-Royal Wool Cape',
      silhouette: 'Sweeping shoulder-draped cape with deep arm slits',
      proportionHint: 'Sculptural pyramidal quiet luxury volume',
      defaultColorId: 'oxblood',
      svgShape: 'cape',
    },
    // Tops
    {
      id: 'top-cashmere',
      category: 'top',
      name: 'Fine Cashmere Turtleneck',
      silhouette: 'Sculpted mock/high collar second-skin knit',
      proportionHint: 'Ideal base for 1/3 tucked geometry',
      defaultColorId: 'obsidian',
      svgShape: 'turtleneck',
    },
    {
      id: 'top-poplin',
      category: 'top',
      name: 'Atelier Poplin Shirt',
      silhouette: 'Crisp collar with elongated sleeves',
      proportionHint: 'Tucks cleanly or hangs with relaxed ease',
      defaultColorId: 'ivory',
      svgShape: 'poplin',
    },
    {
      id: 'top-silk-camisole',
      category: 'top',
      name: 'High-Neck Silk Charmeuse Tank',
      silhouette: 'Clean sleeveless architectural bateau top',
      proportionHint: 'Minimalist collarbone framing',
      defaultColorId: 'ivory',
      svgShape: 'silk-top',
    },
    // Bottoms
    {
      id: 'bottom-palazzo',
      category: 'bottom',
      name: 'High-Rise Palazzo Trouser',
      silhouette: 'Wide pleated leg from true high waist to floor',
      proportionHint: 'Maximum 2/3 leg elongation',
      defaultColorId: 'ivory',
      svgShape: 'palazzo',
    },
    {
      id: 'bottom-cigarette',
      category: 'bottom',
      name: 'Tailored Cigarette Trouser',
      silhouette: 'Slim vertical crease finishing cleanly at ankle',
      proportionHint: 'Sharp tailored precision',
      defaultColorId: 'obsidian',
      svgShape: 'cigarette',
    },
    {
      id: 'bottom-midi-skirt',
      category: 'bottom',
      name: 'Bias-Cut Satin Midi Skirt',
      silhouette: 'Fluid mid-calf drape skimming the hip',
      proportionHint: 'Softens structured outerwear',
      defaultColorId: 'espresso',
      svgShape: 'midi-skirt',
    },
    {
      id: 'bottom-column-skirt',
      category: 'bottom',
      name: 'Architectural Wool Column Skirt',
      silhouette: 'Straight floor-grazing vertical skirt with front slit',
      proportionHint: 'Sculptural minimalist line',
      defaultColorId: 'slate',
      svgShape: 'column-skirt',
    },
    {
      id: 'bottom-culotte',
      category: 'bottom',
      name: 'Pleated Wide Midi Culotte',
      silhouette: 'Structured calf-grazing wide skirt-trouser',
      proportionHint: 'Exposes sculpted ankle boot shaft',
      defaultColorId: 'obsidian',
      svgShape: 'culotte',
    },
    // Footwear
    {
      id: 'foot-pump',
      category: 'footwear',
      name: 'Pointed Leather Slingback',
      silhouette: 'Elongated knife toe beneath trouser hem',
      proportionHint: 'Extends vertical leg line',
      defaultColorId: 'obsidian',
      svgShape: 'pump',
    },
    {
      id: 'foot-loafer',
      category: 'footwear',
      name: 'Hand-Lasted Penny Loafer',
      silhouette: 'Low menswear profile in polished calfskin',
      proportionHint: 'Grounds daytime tailoring',
      defaultColorId: 'oxblood',
      svgShape: 'loafer',
    },
    {
      id: 'foot-boot',
      category: 'footwear',
      name: 'Sculpted Shaft Ankle Boot',
      silhouette: 'Sleek fitted leather boot',
      proportionHint: 'Anchors 2/3 coat & midi silhouettes',
      defaultColorId: 'espresso',
      svgShape: 'boot',
    },
    // Accessories
    {
      id: 'acc-none',
      category: 'accessory',
      name: 'Unadorned Line',
      silhouette: 'Zero accessories for pure negative space',
      proportionHint: 'Let lapel and waist speak alone',
      defaultColorId: 'obsidian',
      svgShape: 'none',
    },
    {
      id: 'acc-belt',
      category: 'accessory',
      name: 'Slim Architectural Waist Belt',
      silhouette: 'Minimalist leather band defining high waist break',
      proportionHint: 'Reinforces 1/3–2/3 focal seam',
      defaultColorId: 'oxblood',
      svgShape: 'belt',
    },
    {
      id: 'acc-clutch',
      category: 'accessory',
      name: 'Intrecciato Top Clutch',
      silhouette: 'Unbranded woven leather folio carried at hip',
      proportionHint: 'Adds artisanal texture contrast',
      defaultColorId: 'espresso',
      svgShape: 'clutch',
    },
    {
      id: 'acc-foulard',
      category: 'accessory',
      name: 'Draped Silk Neck Foulard',
      silhouette: 'Fluid silk scarf trailing cleanly along chest line',
      proportionHint: 'Draws vertical eye line upward',
      defaultColorId: 'oxblood',
      svgShape: 'foulard',
    },
    {
      id: 'acc-sunglasses',
      category: 'accessory',
      name: 'Acetate Editorial Shades',
      silhouette: 'Sharp geometric frame with slim gold temple bar',
      proportionHint: 'Instant Rive Gauche runway poise',
      defaultColorId: 'obsidian',
      svgShape: 'sunglasses',
    },
  ];

  var OUTFIT_PRESETS = [
    {
      id: 'cropped-column',
      name: '1/3 · 2/3 Golden Column',
      note: 'Cropped Oxblood bolero + Ivory palazzo trouser for seamless leg length.',
      outfit: {
        outerwear: { itemId: 'outer-bolero', colorId: 'oxblood' },
        top: { itemId: 'top-cashmere', colorId: 'obsidian' },
        bottom: { itemId: 'bottom-palazzo', colorId: 'ivory' },
        footwear: { itemId: 'foot-pump', colorId: 'obsidian' },
        accessory: { itemId: 'acc-belt', colorId: 'obsidian' },
        tucked: true,
      },
    },
    {
      id: 'ysl-nocturne',
      name: 'Rive Gauche Nocturne',
      note: 'Sharp Obsidian Smoking blazer over Ivory charmeuse & Cigarette trouser.',
      outfit: {
        outerwear: { itemId: 'outer-tuxedo', colorId: 'obsidian' },
        top: { itemId: 'top-silk-camisole', colorId: 'ivory' },
        bottom: { itemId: 'bottom-cigarette', colorId: 'obsidian' },
        footwear: { itemId: 'foot-pump', colorId: 'obsidian' },
        accessory: { itemId: 'acc-clutch', colorId: 'oxblood' },
        tucked: true,
      },
    },
    {
      id: 'maxmara-camel',
      name: 'Milanese Camel Sweep',
      note: '2/3 double-faced Camel wrap coat cascading over Espresso & Ivory knitwear.',
      outfit: {
        outerwear: { itemId: 'outer-wrap-coat', colorId: 'camel' },
        top: { itemId: 'top-cashmere', colorId: 'ivory' },
        bottom: { itemId: 'bottom-midi-skirt', colorId: 'espresso' },
        footwear: { itemId: 'foot-boot', colorId: 'espresso' },
        accessory: { itemId: 'acc-belt', colorId: 'camel' },
        tucked: true,
      },
    },
    {
      id: 'therow-monolith',
      name: 'The Row Quiet Column',
      note: 'Head-to-toe tonal restraint in Chalk Ivory and Slate Charcoal.',
      outfit: {
        outerwear: { itemId: 'outer-wrap-coat', colorId: 'ivory' },
        top: { itemId: 'top-poplin', colorId: 'ivory' },
        bottom: { itemId: 'bottom-column-skirt', colorId: 'slate' },
        footwear: { itemId: 'foot-loafer', colorId: 'obsidian' },
        accessory: { itemId: 'acc-none', colorId: 'obsidian' },
        tucked: true,
      },
    },
    {
      id: 'bottega-tactile',
      name: 'Bottega Tactile Edit',
      note: 'Espresso silk drape anchored by Oxblood loafers and woven clutch.',
      outfit: {
        outerwear: { itemId: 'outer-none', colorId: 'obsidian' },
        top: { itemId: 'top-cashmere', colorId: 'oxblood' },
        bottom: { itemId: 'bottom-palazzo', colorId: 'camel' },
        footwear: { itemId: 'foot-loafer', colorId: 'espresso' },
        accessory: { itemId: 'acc-clutch', colorId: 'espresso' },
        tucked: true,
      },
    },
    {
      id: 'margiela-atelier',
      name: 'Margiela Gallery Crisp',
      note: 'Untucked poplin layered beneath tailored Slate wool architecture.',
      outfit: {
        outerwear: { itemId: 'outer-tuxedo', colorId: 'slate' },
        top: { itemId: 'top-poplin', colorId: 'ivory' },
        bottom: { itemId: 'bottom-cigarette', colorId: 'obsidian' },
        footwear: { itemId: 'foot-boot', colorId: 'obsidian' },
        accessory: { itemId: 'acc-none', colorId: 'obsidian' },
        tucked: false,
      },
    },
  ];

  function analyzeOutfitProportion(outfit) {
    var hasCoat = outfit.outerwear.itemId === 'outer-wrap-coat' || outfit.outerwear.itemId === 'outer-cape';
    var hasBolero = outfit.outerwear.itemId === 'outer-bolero';
    var hasBlazer = outfit.outerwear.itemId === 'outer-tuxedo';
    var isTucked = Boolean(outfit.tucked);

    if (outfit.outerwear.itemId === 'outer-cape') {
      return {
        ratioLabel: '2/3 · 1/3 Cape Drape',
        topPercent: 64,
        bottomPercent: 36,
        status: 'Sculptural Cape Sweep',
        critique:
          'The sweeping wool cape builds architectural width at the shoulder before tapering effortlessly over narrow tailored legs or pleated trousers.',
      };
    }

    if (hasCoat) {
      return {
        ratioLabel: '2/3 · 1/3 Coat Sweep',
        topPercent: 66,
        bottomPercent: 34,
        status: 'Optimal Longline',
        critique:
          'The mid-calf coat commands the upper two-thirds with enveloping quiet luxury, allowing the lower skirt or trouser hem and boots to anchor cleanly.',
      };
    }

    if (hasBolero || (isTucked && !hasBlazer)) {
      return {
        ratioLabel: '1/3 · 2/3 Golden Ratio',
        topPercent: 34,
        bottomPercent: 66,
        status: 'Optimal 1/3–2/3',
        critique:
          'The eye reads an unbroken 2/3 lower column from high waist to shoe tip—maximizing vertical poise and architectural balance.',
      };
    }

    if (hasBlazer && isTucked) {
      return {
        ratioLabel: '2/5 · 3/5 Tailored Balance',
        topPercent: 40,
        bottomPercent: 60,
        status: 'Tailored Harmony',
        critique:
          'Even with a hip-skimming blazer, the clean high-tucked inner layer maintains a sculpted waist point underneath the open lapel.',
      };
    }

    return {
      ratioLabel: '1/2 · 1/2 Relaxed Split',
      topPercent: 50,
      bottomPercent: 50,
      status: 'Relaxed Studio Split',
      critique:
        'An untucked upper hem creates an even 50/50 split across the hip. Try switching to Tucked, adding a Waist Belt, or selecting the Cropped Bolero to shift back into 1/3–2/3 proportion.',
    };
  }

  function computeMaisonAffinity(outfit) {
    var scores = {
      'saint-laurent': 68,
      'max-mara': 66,
      'the-row': 68,
      'bottega-veneta': 64,
      'maison-margiela': 62,
      'alexander-mcqueen': 64,
    };

    if (outfit.outerwear.itemId === 'outer-tuxedo') {
      scores['saint-laurent'] += 18;
      scores['alexander-mcqueen'] += 10;
    } else if (outfit.outerwear.itemId === 'outer-wrap-coat') {
      scores['max-mara'] += 20;
      scores['the-row'] += 12;
    } else if (outfit.outerwear.itemId === 'outer-bolero') {
      scores['alexander-mcqueen'] += 18;
      scores['the-row'] += 8;
    } else if (outfit.outerwear.itemId === 'outer-cape') {
      scores['the-row'] += 16;
      scores['max-mara'] += 14;
    }

    if (outfit.outerwear.colorId === 'camel' || outfit.bottom.colorId === 'camel') {
      scores['max-mara'] += 10;
    }
    if (outfit.outerwear.colorId === 'obsidian' && outfit.bottom.colorId === 'obsidian') {
      scores['saint-laurent'] += 10;
    }
    if (outfit.bottom.colorId === 'ivory' || outfit.top.colorId === 'ivory') {
      scores['the-row'] += 8;
    }
    if (outfit.accessory.itemId === 'acc-clutch' || outfit.top.colorId === 'oxblood') {
      scores['bottega-veneta'] += 15;
    }
    if (!outfit.tucked && outfit.top.itemId === 'top-poplin') {
      scores['maison-margiela'] += 22;
    }
    if (outfit.accessory.itemId === 'acc-sunglasses') {
      scores['saint-laurent'] += 8;
    }

    var bestId = 'the-row';
    var bestScore = 0;
    var keys = Object.keys(scores);
    for (var i = 0; i < keys.length; i += 1) {
      if (scores[keys[i]] > bestScore) {
        bestScore = scores[keys[i]];
        bestId = keys[i];
      }
    }
    var capped = bestScore > 98 ? 98 : bestScore;
    var houseNames = {
      'saint-laurent': 'Saint Laurent',
      'max-mara': 'Max Mara',
      'the-row': 'The Row',
      'bottega-veneta': 'Bottega Veneta',
      'maison-margiela': 'Maison Margiela',
      'alexander-mcqueen': 'Alexander McQueen',
    };
    return {
      maisonId: bestId,
      houseName: houseNames[bestId] || 'The Row',
      score: capped,
    };
  }

  var SEASONAL_RUNWAY_GALLERY = [
    {
      id: 'gallery-bolero',
      title: '1/3 · 2/3 Golden Column',
      house: 'Parisian Atelier Study',
      caption: 'Cropped oxblood wool bolero layered over obsidian cashmere and chalk-ivory palazzo tailoring.',
      image: EDITORIAL_IMAGES.fitBoleroIvory,
      presetId: 'cropped-column',
    },
    {
      id: 'gallery-camel',
      title: 'Milanese Cashmere Sweep',
      house: 'Max Mara Archive Mood',
      caption: 'Double-faced camel wrap coat belted softly above espresso silk charmeuse and leather boots.',
      image: EDITORIAL_IMAGES.fitMaxMaraCamel,
      presetId: 'maxmara-camel',
    },
    {
      id: 'gallery-nocturne',
      title: 'Rive Gauche Le Smoking',
      house: 'Saint Laurent Heritage',
      caption: 'Satin-lapel obsidian tuxedo paired with slim cigarette wool trousers, clutch, and dark acetate eyewear.',
      image: EDITORIAL_IMAGES.fitYslTuxedo,
      presetId: 'ysl-nocturne',
    },
  ];

  function resolveStudioPhoto(outfit) {
    var outerId = outfit && outfit.outerwear ? outfit.outerwear.itemId : 'outer-bolero';
    var outerCol = outfit && outfit.outerwear ? outfit.outerwear.colorId : 'oxblood';
    var bottomId = outfit && outfit.bottom ? outfit.bottom.itemId : 'bottom-palazzo';
    var accId = outfit && outfit.accessory ? outfit.accessory.itemId : 'acc-belt';

    if (outerId === 'outer-cape' || accId === 'acc-foulard') {
      return {
        src: EDITORIAL_IMAGES.fitCapeOxblood,
        lookTag: 'PALAIS-ROYAL CAPE & FOULARD STUDY',
        caption: 'Sculptural oxblood cape coat over wide camel tailoring, silk neck foulard, and woven calfskin clutch.',
      };
    }

    if (outerId === 'outer-tuxedo' || accId === 'acc-sunglasses') {
      if (outerCol === 'slate' || !outfit.tucked) {
        return {
          src: EDITORIAL_IMAGES.maisonMargiela,
          lookTag: 'ATELIER DECONSTRUCTED TAILORING',
          caption: 'Gallery-weight tailoring layered over crisp poplin shirting in sculptural proportion.',
        };
      }
      return {
        src: EDITORIAL_IMAGES.fitYslTuxedo,
        lookTag: 'RIVE GAUCHE NOCTURNE SILHOUETTE',
        caption: 'Razor-edged satin-lapel smoking blazer, cigarette trousers, acetate eyewear, and burgundy clutch.',
      };
    }

    if (outerId === 'outer-wrap-coat') {
      if (outerCol === 'ivory' || bottomId === 'bottom-column-skirt') {
        return {
          src: EDITORIAL_IMAGES.fitRowMonolith,
          lookTag: 'CHALK & CHARCOAL GALLERY MONOLITH',
          caption: 'Unlined ivory wool long coat draped over crisp poplin, charcoal column skirt, and penny loafers.',
        };
      }
      return {
        src: EDITORIAL_IMAGES.fitMaxMaraCamel,
        lookTag: 'MILANESE DOUBLE-FACED WRAP STUDY',
        caption: 'Enveloping camel cashmere coat belted over ivory knitwear, espresso midi silk, and riding boots.',
      };
    }

    if (outerId === 'outer-none' && bottomId === 'bottom-midi-skirt') {
      return {
        src: EDITORIAL_IMAGES.fitMaxMaraCamel,
        lookTag: 'MILANESE TONAL SILK & KNITWEAR',
        caption: 'Softly layered cashmere over dark espresso bias-cut silk and calfskin boots.',
      };
    }

    if (bottomId === 'bottom-column-skirt') {
      return {
        src: EDITORIAL_IMAGES.fitRowMonolith,
        lookTag: 'MINIMALIST GALLERY COLUMN',
        caption: 'Architectural chalk coat and dark wool skirt grounded in black box-calf loafers.',
      };
    }

    return {
      src: EDITORIAL_IMAGES.fitBoleroIvory,
      lookTag: 'GOLDEN RATIO 1/3 · 2/3 TAILORING',
      caption: 'Cropped burgundy wool jacket over black cashmere and fluid ivory palazzo trousers with pointed slingbacks.',
    };
  }

  window.THE_EDIT_DATA = {
    EDITORIAL_IMAGES: EDITORIAL_IMAGES,
    EDITORIAL_ARTICLES: EDITORIAL_ARTICLES,
    PROPORTION_MODES: PROPORTION_MODES,
    CAPSULE_ITEMS: CAPSULE_ITEMS,
    MAISON_ARCHIVES: MAISON_ARCHIVES,
    STYLE_DNA_QUESTIONS: STYLE_DNA_QUESTIONS,
    STYLE_ARCHETYPES: STYLE_ARCHETYPES,
    GARMENT_COLORS: GARMENT_COLORS,
    GARMENT_FINISHES: GARMENT_FINISHES,
    STAGE_BACKDROPS: STAGE_BACKDROPS,
    FITTING_WARDROBE: FITTING_WARDROBE,
    OUTFIT_PRESETS: OUTFIT_PRESETS,
    SEASONAL_RUNWAY_GALLERY: SEASONAL_RUNWAY_GALLERY,
    analyzeOutfitProportion: analyzeOutfitProportion,
    computeMaisonAffinity: computeMaisonAffinity,
    resolveStudioPhoto: resolveStudioPhoto,
  };
})();
