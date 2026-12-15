(function () {
  'use strict';

  var DATA = window.THE_EDIT_DATA;
  if (!DATA) {
    return;
  }

  var STORAGE_KEYS = {
    CAPSULE_OWNED: 'the_edit_capsule_owned_v1',
    STYLE_DNA: 'the_edit_style_dna_v1',
    SAVED_LOOKBOOK: 'the_edit_saved_lookbook_v1',
  };

  var VALID_ROUTES = {
    editorial: true,
    guides: true,
    archives: true,
    'style-dna': true,
    'fitting-room': true,
  };

  var appRoot = document.getElementById('app-root');
  var modalRoot = document.getElementById('modal-root');
  var mobileMenuBtn = document.getElementById('mobile-menu-btn');
  var mobileDrawer = document.getElementById('mobile-drawer');
  var footerYear = document.getElementById('footer-year');

  function safeLoadJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      var parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function safeSaveJSON(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (_err) {
      // Ignore storage quota / private-browsing errors cleanly
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cloneOutfit(outfit) {
    return {
      outerwear: {
        itemId: outfit.outerwear.itemId,
        colorId: outfit.outerwear.colorId,
        finishId: outfit.outerwear.finishId || 'wool',
      },
      top: {
        itemId: outfit.top.itemId,
        colorId: outfit.top.colorId,
        finishId: outfit.top.finishId || 'cashmere',
      },
      bottom: {
        itemId: outfit.bottom.itemId,
        colorId: outfit.bottom.colorId,
        finishId: outfit.bottom.finishId || 'wool',
      },
      footwear: {
        itemId: outfit.footwear.itemId,
        colorId: outfit.footwear.colorId,
        finishId: outfit.footwear.finishId || 'leather',
      },
      accessory: {
        itemId: outfit.accessory.itemId,
        colorId: outfit.accessory.colorId,
        finishId: outfit.accessory.finishId || 'leather',
      },
      tucked: Boolean(outfit.tucked),
    };
  }

  function createFallbackSvgDataUri(title) {
    var safeTitle = escapeHtml(title || 'THE EDIT ARCHIVE');
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800">' +
      '<rect width="600" height="800" fill="#F4F1EA"/>' +
      '<rect x="28" y="28" width="544" height="744" fill="none" stroke="#C9C1B4" stroke-width="1"/>' +
      '<line x1="28" y1="680" x2="572" y2="680" stroke="#C9C1B4" stroke-width="1"/>' +
      '<text x="300" y="390" text-anchor="middle" font-family="Georgia,serif" font-size="22" letter-spacing="4" fill="#111111">' +
      safeTitle +
      '</text>' +
      '<text x="300" y="725" text-anchor="middle" font-family="sans-serif" font-size="11" letter-spacing="3" fill="#6B0F1A">THE EDIT ARCHIVAL PLATE</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  window.THE_EDIT_HANDLE_IMG_ERROR = function (imgEl, title) {
    if (!imgEl || imgEl.dataset.fallbackApplied === 'true') {
      return;
    }
    imgEl.dataset.fallbackApplied = 'true';
    imgEl.src = createFallbackSvgDataUri(title);
  };

  function getDefaultOwnedIds() {
    return ['cap-1', 'cap-4', 'cap-7', 'cap-10'];
  }

  function getInitialRoute() {
    var hash = window.location.hash.replace(/^#\/?/, '').trim();
    return VALID_ROUTES[hash] ? hash : 'editorial';
  }

  var state = {
    route: getInitialRoute(),
    activeArticleId: null,
    activeMaisonId: null,
    guidesTab: 'proportion',
    proportionModeId: 'one-third-two-thirds',
    showProportionOverlay: true,
    capsuleCategory: 'All',
    ownedCapsuleIds: safeLoadJSON(STORAGE_KEYS.CAPSULE_OWNED, getDefaultOwnedIds()),
    archiveCity: 'All',
    quizStep: 0,
    quizAnswers: {},
    savedStyleDnaId: safeLoadJSON(STORAGE_KEYS.STYLE_DNA, null),
    fittingCategory: 'outerwear',
    showFittingGrid: true,
    stageBackdrop: 'travertine',
    fittingZoom: 'full',
    activePresetId: DATA.OUTFIT_PRESETS[0].id,
    lookTitle: '',
    currentOutfit: cloneOutfit(DATA.OUTFIT_PRESETS[0].outfit),
    savedLookbook: safeLoadJSON(STORAGE_KEYS.SAVED_LOOKBOOK, []),
    lastViewSignature: null,
    animateFittingPhoto: false,
    modalCloseTimer: null,
  };

  function findById(list, id) {
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) {
        return list[i];
      }
    }
    return null;
  }

  function getColorInfo(colorId) {
    return findById(DATA.GARMENT_COLORS, colorId) || DATA.GARMENT_COLORS[0];
  }

  function getWardrobeItem(itemId) {
    return findById(DATA.FITTING_WARDROBE, itemId) || DATA.FITTING_WARDROBE[0];
  }

  function navigateTo(route, options) {
    if (!VALID_ROUTES[route]) {
      route = 'editorial';
    }
    state.route = route;
    if (options && options.guidesTab) {
      state.guidesTab = options.guidesTab;
    }
    if (options && options.presetId) {
      loadPresetById(options.presetId);
    }
    var targetHash = '#/' + route;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      render();
    }
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function loadPresetById(presetId) {
    var preset = findById(DATA.OUTFIT_PRESETS, presetId);
    if (preset) {
      state.activePresetId = preset.id;
      state.currentOutfit = cloneOutfit(preset.outfit);
    }
  }

  function closeMobileDrawer() {
    if (mobileDrawer && mobileMenuBtn) {
      mobileDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function syncNavHighlight() {
    var links = document.querySelectorAll('.nav-link[data-route], .mobile-nav-link[data-route]');
    for (var i = 0; i < links.length; i += 1) {
      var el = links[i];
      if (el.getAttribute('data-route') === state.route) {
        el.classList.add('is-active');
      } else {
        el.classList.remove('is-active');
      }
    }
  }

  /* =========================================================
     Photorealistic Couture Stage & Luxury Swatch Helpers
     ========================================================= */
  function getFinishCode(finishId) {
    if (finishId === 'silk') {
      return 'SILK';
    }
    if (finishId === 'cashmere') {
      return 'CASH';
    }
    if (finishId === 'leather') {
      return 'CALF';
    }
    return 'WOOL';
  }

  function buildGarmentSwatchThumb(piece, colorObj, finishId) {
    if (piece.svgShape === 'none') {
      return (
        '<div class="garment-swatch-thumb" style="background-color:#F4F1EA;">' +
        '<span class="garment-swatch-code">NONE</span>' +
        '</div>'
      );
    }
    return (
      '<div class="garment-swatch-thumb" style="background-color:' +
      colorObj.hex +
      ';">' +
      '<span class="garment-swatch-code">' +
      getFinishCode(finishId) +
      '</span>' +
      '</div>'
    );
  }

  function buildStudioStageMarkup(outfit, analysis, options) {
    var opts = options || {};
    var photo = DATA.resolveStudioPhoto(outfit);
    var backdrop = opts.backdrop || 'travertine';
    var zoomCrop = opts.zoomCrop || 'full';
    var showGrid = Boolean(opts.showGrid);
    var isUpdating = Boolean(opts.isUpdating);

    var zoomClass =
      zoomCrop === 'upper'
        ? 'is-zoom-upper'
        : zoomCrop === 'waist'
          ? 'is-zoom-waist'
          : 'is-zoom-full';
    var gradeClass =
      backdrop === 'noir'
        ? 'is-grade-noir'
        : backdrop === 'milan'
          ? 'is-grade-milan'
          : 'is-grade-travertine';

    var activeTopPct = analysis && analysis.topPercent ? analysis.topPercent : 34;
    var overlayHtml = '';
    if (showGrid) {
      overlayHtml =
        '<div class="ratio-overlay">' +
        '<div class="ratio-line-ref" style="top:34%;"><span class="ratio-tag-ref">1/3 HIGH WAIST</span></div>' +
        '<div class="ratio-line-ref" style="top:50%;"><span class="ratio-tag-ref">1/2 HIP</span></div>' +
        '<div class="ratio-line-break" style="top:' +
        activeTopPct +
        '%;"><span class="ratio-tag-break">' +
        escapeHtml(analysis ? analysis.ratioLabel : '1/3 · 2/3') +
        '</span></div>' +
        '</div>';
    }

    return (
      '<div class="studio-photo-stage">' +
      '<div class="studio-photo-frame">' +
      '<span class="studio-photo-badge">' +
      escapeHtml(photo.lookTag) +
      '</span>' +
      '<img class="studio-photo-img ' +
      zoomClass +
      ' ' +
      gradeClass +
      (isUpdating ? ' is-updating' : '') +
      '" src="' +
      escapeHtml(photo.src) +
      '" alt="' +
      escapeHtml(photo.caption) +
      '" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'ATELIER STUDIO LOOK\')" />' +
      overlayHtml +
      '</div>' +
      '<p class="studio-photo-caption">' +
      escapeHtml(photo.caption) +
      '</p>' +
      '</div>'
    );
  }

  function buildLookbookMiniPhoto(entryOutfit, title) {
    var photo = DATA.resolveStudioPhoto(entryOutfit);
    return (
      '<img class="lookbook-mini-photo" src="' +
      escapeHtml(photo.src) +
      '" alt="' +
      escapeHtml(title) +
      '" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'LOOKBOOK\')" />'
    );
  }

  /* =========================================================
     View 1: Editorial Cover (Full Multi-Band Fashion Magazine)
     ========================================================= */
  function renderEditorialView() {
    var coverArticle = DATA.EDITORIAL_ARTICLES[0];
    var ratioArticle = DATA.EDITORIAL_ARTICLES[1];
    var capsuleArticle = DATA.EDITORIAL_ARTICLES[2];
    var maisonArticle = DATA.EDITORIAL_ARTICLES[3];
    var savedArchetype = state.savedStyleDnaId ? DATA.STYLE_ARCHETYPES[state.savedStyleDnaId] : null;

    var mastheadRight = savedArchetype
      ? '<span>Saved Style DNA: <strong>' +
        escapeHtml(savedArchetype.title) +
        '</strong> · <a href="#/style-dna" class="link-oxblood">Open Dossier</a></span>'
      : '<a href="#/style-dna" class="link-oxblood">Discover Your Style DNA</a>';

    var runwayCardsHtml = '';
    for (var r = 0; r < DATA.SEASONAL_RUNWAY_GALLERY.length; r += 1) {
      var look = DATA.SEASONAL_RUNWAY_GALLERY[r];
      runwayCardsHtml +=
        '<article class="runway-card">' +
        '<div class="runway-card-imgwrap">' +
        '<img src="' +
        escapeHtml(look.image) +
        '" alt="' +
        escapeHtml(look.title) +
        '" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'RUNWAY PLATE\')" />' +
        '</div>' +
        '<div class="runway-card-body">' +
        '<div>' +
        '<p class="section-kicker" style="margin-bottom:8px;">' +
        escapeHtml(look.house.toUpperCase()) +
        '</p>' +
        '<h3 style="font-size:1.35rem;line-height:1.25;">' +
        escapeHtml(look.title) +
        '</h3>' +
        '<p style="margin:10px 0 0 0;font-size:0.86rem;line-height:1.65;color:var(--ink-muted);">' +
        escapeHtml(look.caption) +
        '</p>' +
        '</div>' +
        '<div>' +
        '<button type="button" class="btn-outline" style="width:100%;" data-try-preset="' +
        look.presetId +
        '">Style This Look in Fitting Room</button>' +
        '</div>' +
        '</div>' +
        '</article>';
    }

    return (
      '<section class="section-block">' +
      '<div class="container">' +
      '<div class="masthead-line">' +
      '<div class="masthead-meta">' +
      '<span class="masthead-issue">' +
      escapeHtml(coverArticle.issue) +
      '</span>' +
      '<span>·</span>' +
      '<span>Paris · Milan · New York · London</span>' +
      '</div>' +
      mastheadRight +
      '</div>' +
      '<div class="hero-split">' +
      '<div class="hero-text-col">' +
      '<div>' +
      '<p class="section-kicker">' +
      escapeHtml(coverArticle.department) +
      '</p>' +
      '<h1 class="hero-h1">' +
      escapeHtml(coverArticle.title) +
      '</h1>' +
      '<p class="hero-deck">' +
      escapeHtml(coverArticle.subtitle) +
      '</p>' +
      '<div class="hero-byline">' +
      '<span>By <strong>' +
      escapeHtml(coverArticle.author) +
      '</strong></span>' +
      '<span>·</span>' +
      '<span>' +
      escapeHtml(coverArticle.readTime) +
      '</span>' +
      '</div>' +
      '</div>' +
      '<div class="hero-cta-row">' +
      '<button type="button" class="btn-oxblood" data-open-article="' +
      coverArticle.id +
      '">Read Cover Essay</button>' +
      '<a href="#/fitting-room" class="btn-outline">Enter Fitting Room</a>' +
      '</div>' +
      '</div>' +
      '<div class="hero-media-col">' +
      '<button type="button" class="hero-plate-btn" data-open-article="' +
      coverArticle.id +
      '" aria-label="Open cover essay">' +
      '<img src="' +
      escapeHtml(coverArticle.image) +
      '" alt="' +
      escapeHtml(coverArticle.figureCaption) +
      '" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'COVER PLATE\')" />' +
      '</button>' +
      '<p class="figure-caption">' +
      escapeHtml(coverArticle.figureCaption) +
      '</p>' +
      '</div>' +
      '</div>' +
      '<div class="editorial-manifesto-band reveal-on-scroll">' +
      '<div class="manifesto-grid">' +
      '<div>' +
      '<p class="section-kicker" style="color:#d68a94;margin-bottom:10px;">EDITOR’S LETTER · QUIET LUXURY</p>' +
      '<blockquote class="manifesto-quote">&ldquo;True luxury never announces itself across a room; it rewards the second glance when drape, weight, and proportion align.&rdquo;</blockquote>' +
      '</div>' +
      '<div class="manifesto-metrics">' +
      '<div class="manifesto-stat"><div class="manifesto-stat-label">Silhouette Grammar</div><div class="manifesto-stat-val">1/3 Upper Focus · 2/3 Unbroken Column</div></div>' +
      '<div class="manifesto-stat"><div class="manifesto-stat-label">Textile Standard</div><div class="manifesto-stat-val">580gsm Double-Faced Wool &amp; Charmeuse</div></div>' +
      '<div class="manifesto-stat"><div class="manifesto-stat-label">Seasonal Curations</div><div class="manifesto-stat-val">6 Heritage Houses · 12-Piece Capsule Matrix</div></div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="editorial-tier-row reveal-on-scroll">' +
      renderEditorialFeatureCard(ratioArticle, 'Explore Guides', '#/guides') +
      renderEditorialFeatureCard(capsuleArticle, 'Build Capsule', '#/guides?tab=capsule') +
      '<div class="edition-index-col">' +
      '<div>' +
      '<p class="index-label">IN THIS EDITION</p>' +
      '<ul class="index-list">' +
      '<li><a href="#/guides" class="index-link"><span><span class="index-num tabular-nums">01</span>1/3–2/3 Proportion Lab &amp; Capsule</span><span>&rarr;</span></a></li>' +
      '<li><a href="#/archives" class="index-link"><span><span class="index-num tabular-nums">02</span>Maison Archives (6 Houses)</span><span>&rarr;</span></a></li>' +
      '<li><a href="#/style-dna" class="index-link"><span><span class="index-num tabular-nums">03</span>Style DNA Diagnostic Quiz</span><span>&rarr;</span></a></li>' +
      '<li><a href="#/fitting-room" class="index-link"><span><span class="index-num tabular-nums">04</span>Virtual Atelier Fitting Room</span><span>&rarr;</span></a></li>' +
      '</ul>' +
      '</div>' +
      '<div style="margin-top:24px;">' +
      '<p class="section-kicker" style="margin-bottom:6px;">HOUSE FEATURE</p>' +
      '<button type="button" class="feature-title-btn" style="font-family:var(--font-serif);font-size:1.15rem;line-height:1.35;" data-open-article="' +
      maisonArticle.id +
      '">' +
      escapeHtml(maisonArticle.title) +
      '</button>' +
      '<p style="margin:8px 0 0 0;font-size:0.75rem;color:var(--ink-muted);">' +
      escapeHtml(maisonArticle.author) +
      ' · ' +
      escapeHtml(maisonArticle.readTime) +
      '</p>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="running-banner running-banner--obsidian" aria-label="Maison Runway Dispatch">' +
      '<div class="running-track">' +
      '<div class="running-group">' +
      '<a href="#/fitting-room" class="running-item">AUTUMN / WINTER SALON LOOKBOOK</a>' +
      '<span class="running-sep">·</span>' +
      '<a href="#/archives" class="running-item">PARIS · MILAN · NEW YORK · LONDON ATELIERS</a>' +
      '<span class="running-sep">·</span>' +
      '<a href="#/guides" class="running-item">DOUBLE-FACED CAMEL · GRAIN-DE-POUDRE · INTRECCIATO LEATHER</a>' +
      '<span class="running-sep">·</span>' +
      '<a href="#/style-dna" class="running-item">TAKE THE STYLE DNA ARCHETYPE DIAGNOSTIC</a>' +
      '<span class="running-sep">·</span>' +
      '</div>' +
      '<div class="running-group" aria-hidden="true">' +
      '<a href="#/fitting-room" class="running-item" tabindex="-1">AUTUMN / WINTER SALON LOOKBOOK</a>' +
      '<span class="running-sep">·</span>' +
      '<a href="#/archives" class="running-item" tabindex="-1">PARIS · MILAN · NEW YORK · LONDON ATELIERS</a>' +
      '<span class="running-sep">·</span>' +
      '<a href="#/guides" class="running-item" tabindex="-1">DOUBLE-FACED CAMEL · GRAIN-DE-POUDRE · INTRECCIATO LEATHER</a>' +
      '<span class="running-sep">·</span>' +
      '<a href="#/style-dna" class="running-item" tabindex="-1">TAKE THE STYLE DNA ARCHETYPE DIAGNOSTIC</a>' +
      '<span class="running-sep">·</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="container">' +
      '<div class="runway-gallery-band reveal-on-scroll">' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;">' +
      '<div>' +
      '<p class="section-kicker">SEASONAL RUNWAY FOLIO</p>' +
      '<h2 class="section-title" style="font-size:clamp(1.85rem,3vw,2.5rem);">Tailored Silhouettes in Motion</h2>' +
      '</div>' +
      '<a href="#/fitting-room" class="link-oxblood">Open Full Fitting Room &rarr;</a>' +
      '</div>' +
      '<div class="runway-gallery-grid">' +
      runwayCardsHtml +
      '</div>' +
      '</div>' +
      '<div class="atelier-craft-band reveal-on-scroll">' +
      '<div class="atelier-craft-split">' +
      '<div class="atelier-craft-media">' +
      '<img src="' +
      escapeHtml(DATA.EDITORIAL_IMAGES.fitAccessories) +
      '" alt="Handcrafted luxury leather accessories, loafers, silk foulard, and eyewear on travertine stone" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'ACCESSORIES ATELIER\')" />' +
      '</div>' +
      '<div class="atelier-craft-body">' +
      '<div>' +
      '<p class="section-kicker">OBJECTS &amp; LEATHER CRAFT</p>' +
      '<h2 style="font-size:1.85rem;line-height:1.18;">When Your Initials Are Unspoken</h2>' +
      '<p style="margin:14px 0 0 0;font-size:0.92rem;line-height:1.72;color:var(--ink-body);">Hardware is kept quiet so material grain leads: woven Intrecciato calfskin, hand-lasted oxblood penny loafers, pointed satin slingbacks, and silk neck foulards ground every silhouette in tactile permanence.</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;">' +
      '<a href="#/fitting-room" class="btn-oxblood">Pair Accessories</a>' +
      '<a href="#/archives" class="btn-outline">Explore Houses</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="dna-invitation-band reveal-on-scroll">' +
      '<div style="max-width:60ch;">' +
      '<p class="section-kicker">PERSONAL STYLING DIAGNOSTIC</p>' +
      '<h2 style="font-size:clamp(1.65rem,2.8vw,2.2rem);">' +
      (savedArchetype
        ? 'Saved Profile: ' + escapeHtml(savedArchetype.title)
        : 'Uncover Your Architectural Style DNA') +
      '</h2>' +
      '<p style="margin:10px 0 0 0;font-size:0.92rem;color:var(--ink-muted);">' +
      (savedArchetype
        ? escapeHtml(savedArchetype.mantra)
        : 'Six focused questions map your posture, preferred fabric hand-feel, and golden ratio proportion to a tailored Maison edit.') +
      '</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:12px;">' +
      '<a href="#/style-dna" class="btn-oxblood">' +
      (savedArchetype ? 'Open Your Dossier' : 'Start 6-Question Quiz') +
      '</a>' +
      '<a href="#/guides?tab=capsule" class="btn-outline">View 12-Piece Capsule</a>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  function renderEditorialFeatureCard(article, quickLabel, quickHref) {
    return (
      '<article class="feature-card">' +
      '<div>' +
      '<div class="feature-card-media">' +
      '<img src="' +
      escapeHtml(article.image) +
      '" alt="' +
      escapeHtml(article.title) +
      '" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'FEATURE PLATE\')" />' +
      '</div>' +
      '<div class="feature-meta">' +
      '<span class="feature-dept">' +
      escapeHtml(article.department) +
      '</span>' +
      '<span>·</span>' +
      '<span>' +
      escapeHtml(article.readTime) +
      '</span>' +
      '</div>' +
      '<h2 class="feature-title">' +
      '<button type="button" class="feature-title-btn" data-open-article="' +
      article.id +
      '">' +
      escapeHtml(article.title) +
      '</button>' +
      '</h2>' +
      '<p class="feature-deck">' +
      escapeHtml(article.subtitle) +
      '</p>' +
      '</div>' +
      '<div class="feature-foot">' +
      '<span>' +
      escapeHtml(article.author) +
      '</span>' +
      '<a href="' +
      quickHref +
      '" class="link-oxblood">' +
      escapeHtml(quickLabel) +
      '</a>' +
      '</div>' +
      '</article>'
    );
  }

  /* =========================================================
     View 2: Styling Guides (Proportion Rule + Capsule)
     ========================================================= */
  function renderGuidesView() {
    var isProp = state.guidesTab === 'proportion';
    var activeMode = findById(DATA.PROPORTION_MODES, state.proportionModeId) || DATA.PROPORTION_MODES[0];

    var headerHtml =
      '<div class="section-header-row">' +
      '<div>' +
      '<p class="section-kicker">PRACTICAL ATELIER MANUAL</p>' +
      '<h1 class="section-title">Styling Guides</h1>' +
      '<p class="section-lead">Master architectural silhouette geometry and curate a disciplined twelve-piece wardrobe that layers effortlessly across seasons.</p>' +
      '</div>' +
      '<div class="segmented-bar" role="tablist" aria-label="Styling Guide Sections">' +
      '<button type="button" class="seg-btn ' +
      (isProp ? 'is-active' : '') +
      '" data-guide-tab="proportion">1/3–2/3 Proportion Rule</button>' +
      '<button type="button" class="seg-btn ' +
      (!isProp ? 'is-active' : '') +
      '" data-guide-tab="capsule">12-Piece Capsule Wardrobe</button>' +
      '</div>' +
      '</div>';

    if (isProp) {
      var overlayHtml = '';
      if (state.showProportionOverlay) {
        overlayHtml =
          '<div class="ratio-overlay">' +
          '<div class="ratio-line-ref" style="top:34%;"><span class="ratio-tag-ref">1/3 HIGH WAIST REFERENCE</span></div>' +
          '<div class="ratio-line-ref" style="top:66%;"><span class="ratio-tag-ref">2/3 COAT HEM REFERENCE</span></div>' +
          '<div class="ratio-line-break" id="prop-active-break" style="top:' +
          activeMode.overlayTopPercent +
          '%;"><span class="ratio-tag-break" id="prop-active-break-tag">ACTIVE BREAK · ' +
          escapeHtml(activeMode.ratioLabel) +
          '</span></div>' +
          '</div>';
      }

      var modeButtonsHtml = '';
      for (var i = 0; i < DATA.PROPORTION_MODES.length; i += 1) {
        var mode = DATA.PROPORTION_MODES[i];
        modeButtonsHtml +=
          '<button type="button" class="mode-btn ' +
          (mode.id === activeMode.id ? 'is-active' : '') +
          '" data-prop-mode="' +
          mode.id +
          '">' +
          '<div style="font-size:0.7rem;letter-spacing:0.08em;color:var(--oxblood);font-weight:500;" class="tabular-nums">' +
          escapeHtml(mode.ratioLabel) +
          '</div>' +
          '<div class="mode-btn-title">' +
          escapeHtml(mode.title) +
          '</div>' +
          '</button>';
      }

      return (
        '<section class="section-block">' +
        '<div class="container">' +
        headerHtml +
        '<div class="guide-split">' +
        '<div>' +
        '<div class="proportion-frame">' +
        '<img src="' +
        escapeHtml(DATA.EDITORIAL_IMAGES.proportionGuide) +
        '" alt="Tailoring proportion study showing silhouette ratio breaks" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'PROPORTION STUDY\')" />' +
        overlayHtml +
        '<button type="button" class="overlay-toggle-btn" id="toggle-prop-overlay">' +
        (state.showProportionOverlay ? 'Hide Ratio Lines' : 'Show Ratio Lines') +
        '</button>' +
        '</div>' +
        '<p class="figure-caption">Plate II — Interactive horizontal break analysis overlaid onto cropped bolero &amp; high-rise trouser geometry.</p>' +
        '</div>' +
        '<div class="guide-panel">' +
        '<div>' +
        '<div class="panel-top-meta">' +
        '<span style="color:var(--oxblood);font-weight:500;letter-spacing:0.08em;">SILHOUETTE CALIBRATION</span>' +
        '<span class="tabular-nums" id="prop-share-label" style="color:var(--ink-muted);">TOP ' +
        activeMode.topShare +
        '% · BOTTOM ' +
        activeMode.bottomShare +
        '%</span>' +
        '</div>' +
        '<div class="mode-grid">' +
        modeButtonsHtml +
        '</div>' +
        '<div style="margin-top:24px;">' +
        '<div class="ratio-bar-track">' +
        '<div class="ratio-bar-top" id="prop-bar-top" style="width:' +
        activeMode.topShare +
        '%;"></div>' +
        '<div class="ratio-bar-bottom" id="prop-bar-bottom" style="width:' +
        activeMode.bottomShare +
        '%;"></div>' +
        '</div>' +
        '<h2 id="prop-mode-title" style="margin-top:22px;font-size:1.75rem;">' +
        escapeHtml(activeMode.title) +
        '</h2>' +
        '<p id="prop-mode-summary" style="margin:10px 0 0 0;font-size:0.9375rem;line-height:1.7;color:var(--ink-body);">' +
        escapeHtml(activeMode.summary) +
        '</p>' +
        '</div>' +
        '<dl class="spec-dl">' +
        '<div class="spec-dl-row"><dt>TAILORING SPEC</dt><dd id="prop-spec-tailoring">' +
        escapeHtml(activeMode.tailoringSpec) +
        '</dd></div>' +
        '<div class="spec-dl-row"><dt>FOOTWEAR PAIRING</dt><dd id="prop-spec-shoe">' +
        escapeHtml(activeMode.shoePairing) +
        '</dd></div>' +
        '<div class="spec-dl-row"><dt>IDEAL CONTEXT</dt><dd id="prop-spec-context">' +
        escapeHtml(activeMode.bestFor) +
        '</dd></div>' +
        '</dl>' +
        '</div>' +
        '<div style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px;">' +
        '<button type="button" class="btn-oxblood" id="prop-test-preset-btn" data-try-preset="' +
        activeMode.fittingPresetId +
        '">Test in Fitting Room</button>' +
        '<button type="button" class="btn-outline" data-guide-tab="capsule">View 12-Piece Capsule</button>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</section>'
      );
    }

    // Capsule Wardrobe Tab
    var ownedSet = {};
    for (var o = 0; o < state.ownedCapsuleIds.length; o += 1) {
      ownedSet[state.ownedCapsuleIds[o]] = true;
    }
    var ownedCount = 0;
    for (var c = 0; c < DATA.CAPSULE_ITEMS.length; c += 1) {
      if (ownedSet[DATA.CAPSULE_ITEMS[c].id]) {
        ownedCount += 1;
      }
    }
    var pct = Math.round((ownedCount / DATA.CAPSULE_ITEMS.length) * 100);

    var categories = ['All', 'Outerwear', 'Tailoring & Bottoms', 'Knitwear & Shirting', 'Footwear & Leather'];
    var catButtons = '';
    for (var b = 0; b < categories.length; b += 1) {
      var cat = categories[b];
      catButtons +=
        '<button type="button" class="seg-btn ' +
        (state.capsuleCategory === cat ? 'is-active' : '') +
        '" data-capsule-cat="' +
        escapeHtml(cat) +
        '">' +
        escapeHtml(cat) +
        '</button>';
    }

    var cardsHtml = '';
    for (var k = 0; k < DATA.CAPSULE_ITEMS.length; k += 1) {
      var item = DATA.CAPSULE_ITEMS[k];
      if (state.capsuleCategory !== 'All' && item.category !== state.capsuleCategory) {
        continue;
      }
      var isOwned = Boolean(ownedSet[item.id]);
      cardsHtml +=
        '<article class="capsule-card ' +
        (isOwned ? 'is-owned' : '') +
        '">' +
        '<div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:0.72rem;color:var(--ink-muted);">' +
        '<span style="color:var(--oxblood);letter-spacing:0.08em;">' +
        escapeHtml(item.category.toUpperCase()) +
        '</span>' +
        '<span class="swatch-inline"><span class="swatch-box" style="background:' +
        item.colorHex +
        ';"></span>' +
        escapeHtml(item.shade) +
        '</span>' +
        '</div>' +
        '<h3 style="margin-top:12px;font-size:1.25rem;line-height:1.3;">' +
        escapeHtml(item.name) +
        '</h3>' +
        '<p style="margin:8px 0 0 0;font-size:0.84rem;line-height:1.6;color:var(--ink-muted);">' +
        escapeHtml(item.spec) +
        '</p>' +
        '</div>' +
        '<div style="padding-top:14px;border-top:1px solid var(--border-hairline);display:flex;justify-content:space-between;align-items:center;gap:12px;">' +
        '<span style="font-size:0.72rem;color:var(--ink-muted);">' +
        escapeHtml(item.roles.join(' · ')) +
        '</span>' +
        '<button type="button" class="owned-toggle-btn ' +
        (isOwned ? 'is-owned' : '') +
        '" data-toggle-owned="' +
        item.id +
        '">' +
        '<span class="check-square">' +
        (isOwned ? '&#10003;' : '') +
        '</span>' +
        '<span>' +
        (isOwned ? 'In Wardrobe' : 'Add Piece') +
        '</span>' +
        '</button>' +
        '</div>' +
        '</article>';
    }

    return (
      '<section class="section-block">' +
      '<div class="container">' +
      headerHtml +
      '<div class="capsule-spread">' +
      '<div class="capsule-spread-media">' +
      '<img src="' +
      escapeHtml(DATA.EDITORIAL_IMAGES.capsuleWardrobe) +
      '" alt="Twelve-piece quiet luxury capsule wardrobe editorial flatlay" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'CAPSULE ATELIER\')" />' +
      '</div>' +
      '<div class="capsule-spread-body">' +
      '<div>' +
      '<p class="section-kicker">INTERLOCKING WARDROBE MATRIX</p>' +
      '<h2 style="font-size:1.85rem;">Curated Closet Inventory</h2>' +
      '<p style="margin:10px 0 0 0;font-size:0.92rem;color:var(--ink-body);">Every piece below shares mineral tonal balance and complementary weight—check off garments you already own to track wardrobe readiness.</p>' +
      '</div>' +
      '<div>' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;font-size:0.8rem;">' +
      '<span style="font-weight:500;">CAPSULE COMPLETION</span>' +
      '<span class="tabular-nums" style="color:var(--oxblood);font-weight:600;">' +
      ownedCount +
      ' / ' +
      DATA.CAPSULE_ITEMS.length +
      ' PIECES (' +
      pct +
      '%)</span>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' +
      pct +
      '%;"></div></div>' +
      '<div style="margin-top:20px;display:flex;flex-wrap:wrap;gap:12px;">' +
      '<a href="#/fitting-room" class="btn-oxblood">Style Capsule in Fitting Room</a>' +
      '<button type="button" class="btn-outline" id="reset-capsule-btn">Reset Checklist</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div style="margin-top:32px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;">' +
      '<div class="segmented-bar">' +
      catButtons +
      '</div>' +
      '</div>' +
      '<div class="capsule-grid">' +
      cardsHtml +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* =========================================================
     View 3: Maison Archives
     ========================================================= */
  function renderArchivesView() {
    var cities = ['All', 'Paris', 'Italy', 'New York', 'London'];
    var cityTabs = '';
    for (var i = 0; i < cities.length; i += 1) {
      var city = cities[i];
      cityTabs +=
        '<button type="button" class="seg-btn ' +
        (state.archiveCity === city ? 'is-active' : '') +
        '" data-archive-city="' +
        city +
        '">' +
        (city === 'All' ? 'All Houses' : city) +
        '</button>';
    }

    var cards = '';
    for (var j = 0; j < DATA.MAISON_ARCHIVES.length; j += 1) {
      var m = DATA.MAISON_ARCHIVES[j];
      if (state.archiveCity !== 'All' && m.city !== state.archiveCity) {
        continue;
      }
      cards +=
        '<article class="maison-card">' +
        '<button type="button" class="maison-plate-btn" data-open-maison="' +
        m.id +
        '" aria-label="Read ' +
        escapeHtml(m.name) +
        ' monograph">' +
        '<img src="' +
        escapeHtml(m.image) +
        '" alt="' +
        escapeHtml(m.name) +
        ' archival plate" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'' +
        escapeHtml(m.name.toUpperCase()) +
        '\')" />' +
        '</button>' +
        '<div class="maison-card-body">' +
        '<div>' +
        '<div class="feature-meta">' +
        '<span class="feature-dept">' +
        escapeHtml(m.city.toUpperCase()) +
        '</span>' +
        '<span>·</span>' +
        '<span class="tabular-nums">Est. ' +
        escapeHtml(m.founded) +
        '</span>' +
        '</div>' +
        '<h2 class="maison-card-title">' +
        escapeHtml(m.name) +
        '</h2>' +
        '<p style="margin:10px 0 0 0;font-size:0.875rem;line-height:1.65;color:var(--ink-muted);">' +
        escapeHtml(m.signatureCode) +
        '</p>' +
        '</div>' +
        '<div class="maison-card-foot">' +
        '<button type="button" class="link-oxblood" data-open-maison="' +
        m.id +
        '">Read Monograph</button>' +
        '<button type="button" class="btn-outline" style="padding:7px 14px;min-height:34px;" data-try-preset="' +
        m.fittingPresetId +
        '">Try Silhouette</button>' +
        '</div>' +
        '</div>' +
        '</article>';
    }

    return (
      '<section class="section-block">' +
      '<div class="container">' +
      '<div class="section-header-row">' +
      '<div>' +
      '<p class="section-kicker">PERMANENT HOUSE STUDY</p>' +
      '<h1 class="section-title">Maison Archives</h1>' +
      '<p class="section-lead">Six foundational fashion houses examined through textile discipline, silhouette signature, and enduring archival codes.</p>' +
      '</div>' +
      '<div class="segmented-bar">' +
      cityTabs +
      '</div>' +
      '</div>' +
      '<div class="archives-grid">' +
      cards +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* =========================================================
     View 4: Style DNA Quiz & Saved Dossier
     ========================================================= */
  function renderStyleDnaView() {
    var savedArchetype = state.savedStyleDnaId ? DATA.STYLE_ARCHETYPES[state.savedStyleDnaId] : null;

    if (savedArchetype) {
      var swatchesHtml = '';
      for (var p = 0; p < savedArchetype.palette.length; p += 1) {
        var sw = savedArchetype.palette[p];
        swatchesHtml +=
          '<div class="palette-swatch-card">' +
          '<div class="palette-swatch-fill" style="background:' +
          sw.hex +
          ';"></div>' +
          '<div style="margin-top:8px;font-size:0.75rem;font-weight:500;">' +
          escapeHtml(sw.name) +
          '</div>' +
          '<div style="font-size:0.68rem;color:var(--ink-muted);">' +
          escapeHtml(sw.hex) +
          '</div>' +
          '</div>';
      }

      var rulesHtml = '';
      for (var r = 0; r < savedArchetype.tailoringRules.length; r += 1) {
        rulesHtml +=
          '<li style="margin-top:10px;color:var(--ink-body);font-size:0.9rem;">' +
          escapeHtml(savedArchetype.tailoringRules[r]) +
          '</li>';
      }

      var maisonBtns = '';
      for (var a = 0; a < savedArchetype.alignedMaisonIds.length; a += 1) {
        var maison = findById(DATA.MAISON_ARCHIVES, savedArchetype.alignedMaisonIds[a]);
        if (maison) {
          maisonBtns +=
            '<button type="button" class="btn-outline" style="width:100%;justify-content:space-between;margin-top:8px;" data-open-maison="' +
            maison.id +
            '"><span>' +
            escapeHtml(maison.name) +
            ' (' +
            escapeHtml(maison.city) +
            ')</span><span>&rarr;</span></button>';
        }
      }

      return (
        '<section class="section-block">' +
        '<div class="container">' +
        '<div class="section-header-row">' +
        '<div>' +
        '<p class="section-kicker">PERSONAL STYLING DOSSIER</p>' +
        '<h1 class="section-title">Your Style DNA</h1>' +
        '</div>' +
        '<button type="button" class="btn-outline" id="retake-dna-btn">Retake Diagnostic Quiz</button>' +
        '</div>' +
        '<div class="quiz-box">' +
        '<p class="section-kicker">' +
        escapeHtml(savedArchetype.kicker) +
        '</p>' +
        '<h2 style="font-size:clamp(1.9rem,3.4vw,2.6rem);">' +
        escapeHtml(savedArchetype.title) +
        '</h2>' +
        '<p style="margin:8px 0 0 0;font-family:var(--font-serif);font-style:italic;font-size:1.15rem;color:var(--oxblood);">' +
        escapeHtml(savedArchetype.mantra) +
        '</p>' +
        '<div class="dossier-grid">' +
        '<div>' +
        '<p style="margin:0;font-size:0.95rem;line-height:1.75;color:var(--ink-body);">' +
        escapeHtml(savedArchetype.description) +
        '</p>' +
        '<div style="margin-top:28px;">' +
        '<p class="index-label">CHROMATIC PALETTE</p>' +
        '<div class="palette-grid">' +
        swatchesHtml +
        '</div>' +
        '</div>' +
        '<div style="margin-top:28px;">' +
        '<p class="index-label">TAILORING DIRECTIVES</p>' +
        '<ol style="margin:8px 0 0 18px;padding:0;">' +
        rulesHtml +
        '</ol>' +
        '</div>' +
        '</div>' +
        '<aside class="dossier-sidebar">' +
        '<div>' +
        '<p class="index-label">SIGNATURE PROPORTION</p>' +
        '<p style="margin:0;font-family:var(--font-serif);font-size:1.25rem;">' +
        escapeHtml(savedArchetype.signatureRatio) +
        '</p>' +
        '<div style="margin-top:24px;">' +
        '<p class="index-label">ALIGNED MAISONS</p>' +
        maisonBtns +
        '</div>' +
        '</div>' +
        '<button type="button" class="btn-oxblood" style="width:100%;" data-try-preset="' +
        savedArchetype.fittingPresetId +
        '">Load Signature Look in Fitting Room</button>' +
        '</aside>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</section>'
      );
    }

    // Active Quiz Question
    var totalQ = DATA.STYLE_DNA_QUESTIONS.length;
    var q = DATA.STYLE_DNA_QUESTIONS[state.quizStep] || DATA.STYLE_DNA_QUESTIONS[0];
    var progressPct = Math.round(((state.quizStep + 1) / totalQ) * 100);
    var currentAns = state.quizAnswers[q.id];

    var optsHtml = '';
    for (var x = 0; x < q.options.length; x += 1) {
      var opt = q.options[x];
      var selected = currentAns === opt.archetype;
      optsHtml +=
        '<button type="button" class="quiz-option-btn ' +
        (selected ? 'is-selected' : '') +
        '" data-quiz-answer="' +
        opt.archetype +
        '">' +
        '<div style="font-family:var(--font-serif);font-size:1.2rem;font-weight:500;">' +
        escapeHtml(opt.label) +
        '</div>' +
        '<p style="margin:8px 0 0 0;font-size:0.86rem;line-height:1.55;color:var(--ink-muted);">' +
        escapeHtml(opt.detail) +
        '</p>' +
        '</button>';
    }

    return (
      '<section class="section-block">' +
      '<div class="container">' +
      '<div class="section-header-row">' +
      '<div>' +
      '<p class="section-kicker">SIX-PART DIAGNOSTIC</p>' +
      '<h1 class="section-title">Style DNA Quiz</h1>' +
      '<p class="section-lead">Identify your architectural silhouette archetype, house alignment, and personalized Fitting Room preset.</p>' +
      '</div>' +
      '<span class="tabular-nums" style="font-size:0.8rem;font-weight:500;color:var(--oxblood);">QUESTION ' +
      (state.quizStep + 1) +
      ' OF ' +
      totalQ +
      '</span>' +
      '</div>' +
      '<div class="quiz-box">' +
      '<div class="progress-track" style="margin-bottom:28px;"><div class="progress-fill" style="width:' +
      progressPct +
      '%;"></div></div>' +
      '<h2 style="font-size:1.75rem;line-height:1.25;">' +
      escapeHtml(q.question) +
      '</h2>' +
      '<div class="quiz-options-grid">' +
      optsHtml +
      '</div>' +
      '<div style="margin-top:28px;padding-top:20px;border-top:1px solid var(--border-hairline);display:flex;justify-content:space-between;align-items:center;gap:12px;">' +
      '<button type="button" class="btn-outline" id="quiz-prev-btn" ' +
      (state.quizStep === 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : '') +
      '>Previous Question</button>' +
      '<span style="font-size:0.75rem;color:var(--ink-muted);">Select an option to advance automatically</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* =========================================================
     View 5: Virtual Fitting Room (Interactive Couture Salon)
     ========================================================= */
  function renderFittingRoomView() {
    var outfit = state.currentOutfit;
    var analysis = DATA.analyzeOutfitProportion(outfit);
    var affinity = DATA.computeMaisonAffinity(outfit);
    var savedArchetype = state.savedStyleDnaId ? DATA.STYLE_ARCHETYPES[state.savedStyleDnaId] : null;

    var presetsHtml = '<span style="font-size:0.72rem;color:var(--ink-muted);margin-right:4px;">RUNWAY EDITS:</span>';
    for (var i = 0; i < DATA.OUTFIT_PRESETS.length; i += 1) {
      var p = DATA.OUTFIT_PRESETS[i];
      presetsHtml +=
        '<button type="button" class="preset-btn ' +
        (state.activePresetId === p.id ? 'is-active' : '') +
        '" data-load-preset="' +
        p.id +
        '" title="' +
        escapeHtml(p.note) +
        '">' +
        escapeHtml(p.name) +
        '</button>';
    }

    var categories = [
      { id: 'outerwear', label: 'Outerwear' },
      { id: 'top', label: 'Tops & Knits' },
      { id: 'bottom', label: 'Trousers & Skirts' },
      { id: 'footwear', label: 'Footwear' },
      { id: 'accessory', label: 'Accessories' },
    ];
    var catBarHtml = '';
    for (var c = 0; c < categories.length; c += 1) {
      var cat = categories[c];
      catBarHtml +=
        '<button type="button" class="seg-btn ' +
        (state.fittingCategory === cat.id ? 'is-active' : '') +
        '" data-fit-cat="' +
        cat.id +
        '">' +
        cat.label +
        '</button>';
    }

    var currentSelection = outfit[state.fittingCategory];
    var activeColorObj = getColorInfo(currentSelection.colorId);
    var activeFinish = currentSelection.finishId || 'wool';
    var garmentGridHtml = '';
    for (var w = 0; w < DATA.FITTING_WARDROBE.length; w += 1) {
      var piece = DATA.FITTING_WARDROBE[w];
      if (piece.category !== state.fittingCategory) {
        continue;
      }
      var isSelected = piece.id === currentSelection.itemId;
      var previewCol = isSelected ? activeColorObj : getColorInfo(piece.defaultColorId);
      var previewFin = isSelected ? activeFinish : 'wool';
      garmentGridHtml +=
        '<button type="button" class="garment-card-btn ' +
        (isSelected ? 'is-selected' : '') +
        '" data-select-garment="' +
        piece.id +
        '">' +
        buildGarmentSwatchThumb(piece, previewCol, previewFin) +
        '<div>' +
        '<div style="font-family:var(--font-serif);font-size:1rem;font-weight:500;line-height:1.25;">' +
        escapeHtml(piece.name) +
        '</div>' +
        '<div style="margin-top:5px;font-size:0.74rem;line-height:1.4;color:var(--ink-muted);">' +
        escapeHtml(piece.silhouette) +
        '</div>' +
        '</div>' +
        '</button>';
    }

    var colorDisabled = currentSelection.itemId === 'outer-none' || currentSelection.itemId === 'acc-none';
    var colorChipsHtml = '';
    for (var g = 0; g < DATA.GARMENT_COLORS.length; g += 1) {
      var col = DATA.GARMENT_COLORS[g];
      var colActive = col.id === currentSelection.colorId;
      colorChipsHtml +=
        '<button type="button" class="color-chip-btn ' +
        (colActive ? 'is-active' : '') +
        '" data-select-color="' +
        col.id +
        '" ' +
        (colorDisabled ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : '') +
        '>' +
        '<span class="swatch-box" style="background:' +
        col.hex +
        ';"></span>' +
        '<span>' +
        escapeHtml(col.name) +
        '</span>' +
        '</button>';
    }

    var finishChipsHtml = '';
    for (var f = 0; f < DATA.GARMENT_FINISHES.length; f += 1) {
      var fin = DATA.GARMENT_FINISHES[f];
      finishChipsHtml +=
        '<button type="button" class="color-chip-btn ' +
        (activeFinish === fin.id ? 'is-active' : '') +
        '" data-select-finish="' +
        fin.id +
        '" title="' +
        escapeHtml(fin.note) +
        '" ' +
        (colorDisabled ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : '') +
        '>' +
        escapeHtml(fin.name) +
        '</button>';
    }

    var stageChipsHtml = '';
    for (var sb = 0; sb < DATA.STAGE_BACKDROPS.length; sb += 1) {
      var st = DATA.STAGE_BACKDROPS[sb];
      stageChipsHtml +=
        '<button type="button" class="stage-chip-btn ' +
        (state.stageBackdrop === st.id ? 'is-active' : '') +
        '" data-stage-backdrop="' +
        st.id +
        '">' +
        escapeHtml(st.name) +
        '</button>';
    }

    var zoomOptions = [
      { id: 'full', label: 'Full Look' },
      { id: 'upper', label: 'Collar & Lapel' },
      { id: 'waist', label: 'Waist & Trouser' },
    ];
    var zoomChipsHtml = '';
    for (var z = 0; z < zoomOptions.length; z += 1) {
      var zm = zoomOptions[z];
      zoomChipsHtml +=
        '<button type="button" class="stage-chip-btn ' +
        (state.fittingZoom === zm.id ? 'is-active' : '') +
        '" data-fit-zoom="' +
        zm.id +
        '">' +
        zm.label +
        '</button>';
    }

    var stageClass =
      state.stageBackdrop === 'noir'
        ? 'atelier-canvas is-stage-noir'
        : state.stageBackdrop === 'milan'
          ? 'atelier-canvas is-stage-milan'
          : 'atelier-canvas';

    var outerInfo = getWardrobeItem(outfit.outerwear.itemId);
    var topInfo = getWardrobeItem(outfit.top.itemId);
    var bottomInfo = getWardrobeItem(outfit.bottom.itemId);
    var footInfo = getWardrobeItem(outfit.footwear.itemId);
    var accInfo = getWardrobeItem(outfit.accessory.itemId);

    var lookbookCards = '';
    if (state.savedLookbook.length === 0) {
      lookbookCards =
        '<p style="margin:12px 0 0 0;font-size:0.875rem;color:var(--ink-muted);">Your saved lookbook is empty. Name and save an ensemble above to keep it across sessions.</p>';
    } else {
      lookbookCards = '<div class="lookbook-grid">';
      for (var lb = 0; lb < state.savedLookbook.length; lb += 1) {
        var entry = state.savedLookbook[lb];
        var entryOutfit = cloneOutfit(entry.outfit);
        var swatchHexes = [
          getColorInfo(entryOutfit.outerwear.colorId).hex,
          getColorInfo(entryOutfit.top.colorId).hex,
          getColorInfo(entryOutfit.bottom.colorId).hex,
          getColorInfo(entryOutfit.footwear.colorId).hex,
        ];
        var swRow = '';
        for (var s = 0; s < swatchHexes.length; s += 1) {
          swRow += '<span class="swatch-box" style="background:' + swatchHexes[s] + ';"></span>';
        }

        lookbookCards +=
          '<div class="lookbook-item">' +
          '<div>' +
          '<div class="lookbook-mini-stage">' +
          buildLookbookMiniPhoto(entryOutfit, entry.title) +
          '</div>' +
          '<div style="display:flex;gap:6px;margin-bottom:8px;">' +
          swRow +
          '</div>' +
          '<div style="font-family:var(--font-serif);font-size:1.05rem;font-weight:500;">' +
          escapeHtml(entry.title) +
          '</div>' +
          '<div style="margin-top:4px;font-size:0.72rem;color:var(--ink-muted);">' +
          escapeHtml(entry.ratioLabel) +
          '</div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;">' +
          '<button type="button" class="btn-outline" style="flex:1;padding:7px 10px;min-height:32px;" data-load-saved="' +
          escapeHtml(entry.id) +
          '">Load</button>' +
          '<button type="button" class="link-oxblood" style="font-size:0.72rem;" data-delete-saved="' +
          escapeHtml(entry.id) +
          '">Remove</button>' +
          '</div>' +
          '</div>';
      }
      lookbookCards += '</div>';
    }

    return (
      '<section class="section-block">' +
      '<div class="container">' +
      '<div class="section-header-row">' +
      '<div>' +
      '<p class="section-kicker">INTERACTIVE COUTURE SALON</p>' +
      '<h1 class="section-title">Virtual Fitting Room</h1>' +
      '<p class="section-lead">Preview real tailored outerwear, cashmere knitwear, and leather accessories on studio models, switch lighting tones, and calibrate 1/3–2/3 silhouette breaks.</p>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
      '<button type="button" class="btn-oxblood" id="curate-look-btn">' +
      (savedArchetype ? 'Curate for ' + escapeHtml(savedArchetype.title) : 'Curate Editorial Look') +
      '</button>' +
      '<button type="button" class="btn-obsidian" id="surprise-look-btn">Atelier Mix</button>' +
      '<button type="button" class="btn-outline" id="reset-fitting-btn">Reset</button>' +
      '</div>' +
      '</div>' +
      '<div class="preset-strip">' +
      presetsHtml +
      '</div>' +
      '<div class="fitting-grid">' +
      '<div>' +
      '<div class="' +
      stageClass +
      '">' +
      '<div class="stage-toolbar">' +
      '<div class="stage-pill-group" role="group" aria-label="Salon Lighting Backdrop">' +
      stageChipsHtml +
      '</div>' +
      '<div class="stage-pill-group" role="group" aria-label="Studio Camera Framing">' +
      zoomChipsHtml +
      '</div>' +
      '</div>' +
      buildStudioStageMarkup(outfit, analysis, {
        showGrid: state.showFittingGrid,
        isUpdating: state.animateFittingPhoto,
        backdrop: state.stageBackdrop,
        zoomCrop: state.fittingZoom,
      }) +
      '<div class="atelier-critique-box">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;font-size:0.75rem;">' +
      '<span style="color:var(--oxblood);font-weight:600;letter-spacing:0.06em;">' +
      escapeHtml(analysis.status.toUpperCase()) +
      '</span>' +
      '<span class="tabular-nums" style="color:var(--ink-muted);">' +
      escapeHtml(analysis.ratioLabel) +
      '</span>' +
      '</div>' +
      '<p style="margin:6px 0 0 0;font-size:0.82rem;line-height:1.55;color:var(--ink-body);">' +
      escapeHtml(analysis.critique) +
      '</p>' +
      '<div class="maison-affinity-row">' +
      '<span>Maison Echo: <button type="button" class="link-oxblood" data-open-maison="' +
      affinity.maisonId +
      '">' +
      escapeHtml(affinity.houseName) +
      '</button></span>' +
      '<div class="affinity-meter" aria-hidden="true"><div class="affinity-fill" style="width:' +
      affinity.score +
      '%;"></div></div>' +
      '<span class="tabular-nums" style="font-weight:600;color:var(--oxblood);">' +
      affinity.score +
      '%</span>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<div class="canvas-controls-bar">' +
      '<div class="segmented-bar">' +
      '<button type="button" class="seg-btn ' +
      (outfit.tucked ? 'is-active' : '') +
      '" data-tuck-mode="true">Tucked</button>' +
      '<button type="button" class="seg-btn ' +
      (!outfit.tucked ? 'is-active' : '') +
      '" data-tuck-mode="false">Untucked</button>' +
      '</div>' +
      '<button type="button" class="btn-outline" style="min-height:38px;padding:8px 14px;" id="toggle-fit-grid">' +
      (state.showFittingGrid ? 'Grid: On' : 'Grid: Off') +
      '</button>' +
      '</div>' +
      '</div>' +
      '<div class="wardrobe-console">' +
      '<div>' +
      '<div class="segmented-bar" style="width:100%;">' +
      catBarHtml +
      '</div>' +
      '<div class="garment-grid">' +
      garmentGridHtml +
      '</div>' +
      '<div class="accessories-atelier-card">' +
      '<div class="accessories-atelier-thumb">' +
      '<img src="' +
      escapeHtml(DATA.EDITORIAL_IMAGES.fitAccessories) +
      '" alt="Leather accessories, penny loafers, and silk foulard still life" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'ATELIER ACCESSORIES\')" />' +
      '</div>' +
      '<div>' +
      '<div style="font-size:0.68rem;letter-spacing:0.12em;color:var(--oxblood);font-weight:600;">OBJECTS &amp; LEATHER STUDIO</div>' +
      '<div style="margin-top:4px;font-family:var(--font-serif);font-size:1rem;">Paired Detail: ' +
      escapeHtml(footInfo.name) +
      ' + ' +
      escapeHtml(accInfo.name) +
      '</div>' +
      '<div style="margin-top:4px;font-size:0.75rem;color:var(--ink-muted);">Intrecciato woven calfskin, hand-lasted oxblood leather &amp; silk charmeuse finishes.</div>' +
      '</div>' +
      '</div>' +
      '<div style="margin-top:22px;">' +
      '<p class="index-label">TEXTILE COLORWAY</p>' +
      '<div class="color-row">' +
      colorChipsHtml +
      '</div>' +
      '</div>' +
      '<div style="margin-top:18px;">' +
      '<p class="index-label">FABRIC FINISH</p>' +
      '<div class="color-row">' +
      finishChipsHtml +
      '</div>' +
      '</div>' +
      '<div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--border-hairline);">' +
      '<p class="index-label">ACTIVE ENSEMBLE BREAKDOWN</p>' +
      '<div class="ensemble-dl">' +
      '<div class="ensemble-row"><span>Outerwear</span><strong>' +
      escapeHtml(outerInfo.name) +
      '</strong></div>' +
      '<div class="ensemble-row"><span>Base Top</span><strong>' +
      escapeHtml(topInfo.name) +
      '</strong></div>' +
      '<div class="ensemble-row"><span>Bottom</span><strong>' +
      escapeHtml(bottomInfo.name) +
      '</strong></div>' +
      '<div class="ensemble-row"><span>Footwear</span><strong>' +
      escapeHtml(footInfo.name) +
      '</strong></div>' +
      '<div class="ensemble-row"><span>Finish</span><strong>' +
      escapeHtml(accInfo.name) +
      '</strong></div>' +
      '<div class="ensemble-row"><span>Waist Line</span><strong>' +
      (outfit.tucked ? 'Tucked' : 'Untucked') +
      '</strong></div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '<form class="save-look-bar" id="save-look-form">' +
      '<input type="text" class="text-input" id="look-title-input" maxlength="48" placeholder="Name this ensemble (e.g., Gallery Opening Obsidian)" value="' +
      escapeHtml(state.lookTitle) +
      '" />' +
      '<button type="submit" class="btn-obsidian">Save Look</button>' +
      '</form>' +
      '</div>' +
      '</div>' +
      '<div class="lookbook-panel reveal-on-scroll">' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:12px;">' +
      '<h2 style="font-size:1.35rem;">Saved Atelier Lookbook</h2>' +
      '<span style="font-size:0.75rem;color:var(--ink-muted);" class="tabular-nums">' +
      state.savedLookbook.length +
      ' SAVED ENSEMBLES</span>' +
      '</div>' +
      lookbookCards +
      '</div>' +
      '</div>' +
      '</section>'
    );
  }

  /* =========================================================
     Modals: Editorial Article Reader & Maison Monograph
     ========================================================= */
  function renderModals() {
    if (!modalRoot) {
      return;
    }

    if ((state.activeArticleId || state.activeMaisonId) && state.modalCloseTimer) {
      window.clearTimeout(state.modalCloseTimer);
      state.modalCloseTimer = null;
    }

    if (state.activeArticleId) {
      var art = findById(DATA.EDITORIAL_ARTICLES, state.activeArticleId);
      if (art) {
        var parasHtml = '';
        for (var p = 0; p < art.paragraphs.length; p += 1) {
          parasHtml +=
            '<p class="' +
            (p === 0 ? 'editorial-drop-cap' : '') +
            '" style="margin:0 0 18px 0;font-size:0.98rem;line-height:1.8;color:var(--ink-body);">' +
            escapeHtml(art.paragraphs[p]) +
            '</p>';
        }

        var notesHtml = '';
        for (var n = 0; n < art.marginNotes.length; n += 1) {
          var note = art.marginNotes[n];
          notesHtml +=
            '<div style="padding:16px;background:var(--bg-paper);border:1px solid var(--border-hairline);margin-bottom:14px;">' +
            '<div style="font-size:0.7rem;letter-spacing:0.1em;color:var(--oxblood);font-weight:600;margin-bottom:6px;">' +
            escapeHtml(note.label.toUpperCase()) +
            '</div>' +
            '<p style="margin:0;font-size:0.82rem;line-height:1.6;color:var(--ink-muted);">' +
            escapeHtml(note.text) +
            '</p>' +
            '</div>';
        }

        modalRoot.innerHTML =
          '<div class="modal-backdrop" id="modal-backdrop">' +
          '<div class="modal-card" role="dialog" aria-modal="true" aria-label="' +
          escapeHtml(art.title) +
          '">' +
          '<div class="modal-topbar">' +
          '<span>' +
          escapeHtml(art.department) +
          ' · ' +
          escapeHtml(art.issue) +
          '</span>' +
          '<button type="button" class="modal-close-btn" id="modal-close-btn">Close</button>' +
          '</div>' +
          '<div class="modal-body-pad">' +
          '<h2 style="font-size:clamp(1.8rem,3.4vw,2.5rem);line-height:1.12;">' +
          escapeHtml(art.title) +
          '</h2>' +
          '<p style="margin:12px 0 0 0;font-size:1rem;color:var(--ink-muted);">' +
          escapeHtml(art.subtitle) +
          '</p>' +
          '<div class="hero-byline" style="margin-bottom:24px;"><span>By <strong>' +
          escapeHtml(art.author) +
          '</strong></span><span>·</span><span>' +
          escapeHtml(art.readTime) +
          '</span></div>' +
          '<div style="border:1px solid var(--border-hairline);overflow:hidden;margin-bottom:28px;">' +
          '<img src="' +
          escapeHtml(art.image) +
          '" alt="' +
          escapeHtml(art.figureCaption) +
          '" style="width:100%;max-height:420px;object-fit:cover;" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'EDITORIAL PLATE\')" />' +
          '</div>' +
          '<blockquote class="article-pullquote">&ldquo;' +
          escapeHtml(art.pullQuote) +
          '&rdquo;</blockquote>' +
          '<div class="article-prose-grid">' +
          '<div>' +
          parasHtml +
          '</div>' +
          '<aside>' +
          notesHtml +
          '<button type="button" class="btn-oxblood" style="width:100%;margin-top:8px;" data-switch-to-maison="' +
          art.relatedMaisonId +
          '">Read Related Maison Monograph</button>' +
          '</aside>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>';
        return;
      }
    }

    if (state.activeMaisonId) {
      var m = findById(DATA.MAISON_ARCHIVES, state.activeMaisonId);
      if (m) {
        var metricsHtml = '';
        for (var k = 0; k < m.archivalMetrics.length; k += 1) {
          var met = m.archivalMetrics[k];
          metricsHtml +=
            '<div class="spec-dl-row"><dt>' +
            escapeHtml(met.label.toUpperCase()) +
            '</dt><dd>' +
            escapeHtml(met.value) +
            '</dd></div>';
        }

        modalRoot.innerHTML =
          '<div class="modal-backdrop" id="modal-backdrop">' +
          '<div class="modal-card" role="dialog" aria-modal="true" aria-label="' +
          escapeHtml(m.name) +
          ' Monograph">' +
          '<div class="modal-topbar">' +
          '<span>MAISON MONOGRAPH · ' +
          escapeHtml(m.city.toUpperCase()) +
          ' · EST. ' +
          escapeHtml(m.founded) +
          '</span>' +
          '<button type="button" class="modal-close-btn" id="modal-close-btn">Close</button>' +
          '</div>' +
          '<div class="maison-modal-split">' +
          '<div class="maison-modal-visual">' +
          '<img src="' +
          escapeHtml(m.image) +
          '" alt="' +
          escapeHtml(m.name) +
          ' monograph plate" onerror="window.THE_EDIT_HANDLE_IMG_ERROR(this, \'' +
          escapeHtml(m.name.toUpperCase()) +
          '\')" />' +
          '</div>' +
          '<div class="modal-body-pad">' +
          '<p class="section-kicker">' +
          escapeHtml(m.kicker) +
          '</p>' +
          '<h2 style="font-size:2.2rem;">' +
          escapeHtml(m.name) +
          '</h2>' +
          '<p style="margin:6px 0 0 0;font-size:0.78rem;color:var(--ink-muted);">' +
          escapeHtml(m.atelierAddress) +
          '</p>' +
          '<p style="margin:20px 0 0 0;font-size:0.95rem;line-height:1.75;color:var(--ink-body);">' +
          escapeHtml(m.editorialNote) +
          '</p>' +
          '<div style="margin-top:20px;padding:16px;background:var(--bg-paper);border:1px solid var(--border-hairline);">' +
          '<div style="font-size:0.7rem;letter-spacing:0.08em;color:var(--oxblood);font-weight:600;">KEY ARCHIVAL SILHOUETTE</div>' +
          '<p style="margin:6px 0 0 0;font-size:0.88rem;color:var(--ink);">' +
          escapeHtml(m.keySilhouette) +
          '</p>' +
          '</div>' +
          '<dl class="spec-dl">' +
          metricsHtml +
          '</dl>' +
          '<div style="margin-top:28px;display:flex;flex-wrap:wrap;gap:12px;">' +
          '<button type="button" class="btn-oxblood" data-try-preset="' +
          m.fittingPresetId +
          '">Try Silhouette in Fitting Room</button>' +
          '<button type="button" class="btn-outline" id="modal-secondary-close">Return</button>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '</div>';
        return;
      }
    }

    modalRoot.innerHTML = '';
  }

  function initScrollReveals() {
    var revealEls = document.querySelectorAll('.reveal-on-scroll');
    if (!revealEls.length) {
      return;
    }
    if (!('IntersectionObserver' in window)) {
      for (var i = 0; i < revealEls.length; i += 1) {
        revealEls[i].classList.add('is-in-view');
      }
      return;
    }
    var observer = new window.IntersectionObserver(
      function (entries) {
        for (var j = 0; j < entries.length; j += 1) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add('is-in-view');
            observer.unobserve(entries[j].target);
          }
        }
      },
      { threshold: 0.08 }
    );
    for (var k = 0; k < revealEls.length; k += 1) {
      observer.observe(revealEls[k]);
    }
  }

  function closeModalGracefully() {
    if (!state.activeArticleId && !state.activeMaisonId) {
      return;
    }
    state.activeArticleId = null;
    state.activeMaisonId = null;
    var backdrop = document.getElementById('modal-backdrop');
    if (!backdrop) {
      renderModals();
      return;
    }
    backdrop.classList.add('is-closing');
    if (state.modalCloseTimer) {
      window.clearTimeout(state.modalCloseTimer);
    }
    state.modalCloseTimer = window.setTimeout(function () {
      state.modalCloseTimer = null;
      renderModals();
    }, 190);
  }

  function updateProportionModeInPlace(modeId) {
    var mode = findById(DATA.PROPORTION_MODES, modeId);
    if (!mode) {
      render();
      return;
    }
    var shareLabel = document.getElementById('prop-share-label');
    var barTop = document.getElementById('prop-bar-top');
    var barBottom = document.getElementById('prop-bar-bottom');
    var modeTitle = document.getElementById('prop-mode-title');
    var modeSummary = document.getElementById('prop-mode-summary');
    var specTailoring = document.getElementById('prop-spec-tailoring');
    var specShoe = document.getElementById('prop-spec-shoe');
    var specContext = document.getElementById('prop-spec-context');
    var testBtn = document.getElementById('prop-test-preset-btn');

    if (!barTop || !barBottom || !modeTitle) {
      render();
      return;
    }

    var modeButtons = document.querySelectorAll('.mode-btn[data-prop-mode]');
    for (var i = 0; i < modeButtons.length; i += 1) {
      if (modeButtons[i].getAttribute('data-prop-mode') === mode.id) {
        modeButtons[i].classList.add('is-active');
      } else {
        modeButtons[i].classList.remove('is-active');
      }
    }

    var breakLine = document.getElementById('prop-active-break');
    var breakTag = document.getElementById('prop-active-break-tag');
    if (breakLine && breakTag) {
      breakLine.style.top = mode.overlayTopPercent + '%';
      breakTag.textContent = 'ACTIVE BREAK · ' + mode.ratioLabel;
    }

    if (shareLabel) {
      shareLabel.textContent = 'TOP ' + mode.topShare + '% · BOTTOM ' + mode.bottomShare + '%';
    }
    barTop.style.width = mode.topShare + '%';
    barBottom.style.width = mode.bottomShare + '%';
    modeTitle.textContent = mode.title;
    if (modeSummary) {
      modeSummary.textContent = mode.summary;
    }
    if (specTailoring) {
      specTailoring.textContent = mode.tailoringSpec;
    }
    if (specShoe) {
      specShoe.textContent = mode.shoePairing;
    }
    if (specContext) {
      specContext.textContent = mode.bestFor;
    }
    if (testBtn) {
      testBtn.setAttribute('data-try-preset', mode.fittingPresetId);
    }
  }

  /* =========================================================
     Master Render & Event Delegation
     ========================================================= */
  function render() {
    if (!appRoot) {
      return;
    }

    var viewSignature =
      state.route +
      '|' +
      state.guidesTab +
      '|' +
      state.archiveCity +
      '|' +
      state.quizStep +
      '|' +
      Boolean(state.savedStyleDnaId);
    var shouldAnimateView = viewSignature !== state.lastViewSignature;
    state.lastViewSignature = viewSignature;

    var html = '';
    if (state.route === 'guides') {
      html = renderGuidesView();
    } else if (state.route === 'archives') {
      html = renderArchivesView();
    } else if (state.route === 'style-dna') {
      html = renderStyleDnaView();
    } else if (state.route === 'fitting-room') {
      html = renderFittingRoomView();
    } else {
      html = renderEditorialView();
    }

    appRoot.innerHTML = html;
    if (shouldAnimateView) {
      var sectionEl = appRoot.querySelector('.section-block');
      if (sectionEl) {
        sectionEl.classList.add('is-view-entering');
      }
    }
    state.animateFittingPhoto = false;

    syncNavHighlight();
    renderModals();
    initScrollReveals();
  }

  function computeStyleDnaResult(answers) {
    var counts = { architect: 0, nocturne: 0, tactile: 0, avant: 0 };
    var keys = Object.keys(answers);
    for (var i = 0; i < keys.length; i += 1) {
      var val = answers[keys[i]];
      if (counts[val] !== undefined) {
        counts[val] += 1;
      }
    }
    var best = 'architect';
    var max = -1;
    var candidates = ['architect', 'nocturne', 'tactile', 'avant'];
    for (var c = 0; c < candidates.length; c += 1) {
      var id = candidates[c];
      if (counts[id] > max) {
        max = counts[id];
        best = id;
      }
    }
    return best;
  }

  function handleRouteChange() {
    var rawHash = window.location.hash.replace(/^#\/?/, '');
    var parts = rawHash.split('?');
    var route = parts[0] || 'editorial';
    if (!VALID_ROUTES[route]) {
      route = 'editorial';
    }
    if (parts[1] && parts[1].indexOf('tab=capsule') !== -1) {
      state.guidesTab = 'capsule';
    }
    state.route = route;
    render();
  }

  document.addEventListener('click', function (ev) {
    var target = ev.target;
    if (!target || !target.closest) {
      return;
    }

    // Modal backdrop & close buttons
    if (target.id === 'modal-backdrop' || target.id === 'modal-close-btn' || target.id === 'modal-secondary-close') {
      closeModalGracefully();
      return;
    }

    // Open Article Modal
    var articleBtn = target.closest('[data-open-article]');
    if (articleBtn) {
      state.activeArticleId = articleBtn.getAttribute('data-open-article');
      state.activeMaisonId = null;
      renderModals();
      return;
    }

    // Switch from Article Modal to Maison Monograph
    var switchMaisonBtn = target.closest('[data-switch-to-maison]');
    if (switchMaisonBtn) {
      state.activeArticleId = null;
      state.activeMaisonId = switchMaisonBtn.getAttribute('data-switch-to-maison');
      renderModals();
      return;
    }

    // Open Maison Monograph Modal
    var maisonBtn = target.closest('[data-open-maison]');
    if (maisonBtn) {
      state.activeMaisonId = maisonBtn.getAttribute('data-open-maison');
      state.activeArticleId = null;
      renderModals();
      return;
    }

    // Try Preset in Fitting Room (from Guides, Archives, Dossier, or Monograph Modal)
    var tryPresetBtn = target.closest('[data-try-preset]');
    if (tryPresetBtn) {
      var presetId = tryPresetBtn.getAttribute('data-try-preset');
      state.activeArticleId = null;
      state.activeMaisonId = null;
      navigateTo('fitting-room', { presetId: presetId });
      return;
    }

    // Guides Tabs & Proportion Modes
    var guideTabBtn = target.closest('[data-guide-tab]');
    if (guideTabBtn) {
      state.guidesTab = guideTabBtn.getAttribute('data-guide-tab');
      render();
      return;
    }

    var propModeBtn = target.closest('[data-prop-mode]');
    if (propModeBtn) {
      state.proportionModeId = propModeBtn.getAttribute('data-prop-mode');
      updateProportionModeInPlace(state.proportionModeId);
      return;
    }

    if (target.id === 'toggle-prop-overlay') {
      state.showProportionOverlay = !state.showProportionOverlay;
      render();
      return;
    }

    // Capsule Category & Checklist
    var capCatBtn = target.closest('[data-capsule-cat]');
    if (capCatBtn) {
      state.capsuleCategory = capCatBtn.getAttribute('data-capsule-cat');
      render();
      return;
    }

    var toggleOwnedBtn = target.closest('[data-toggle-owned]');
    if (toggleOwnedBtn) {
      var itemId = toggleOwnedBtn.getAttribute('data-toggle-owned');
      var idx = state.ownedCapsuleIds.indexOf(itemId);
      if (idx === -1) {
        state.ownedCapsuleIds.push(itemId);
      } else {
        state.ownedCapsuleIds.splice(idx, 1);
      }
      safeSaveJSON(STORAGE_KEYS.CAPSULE_OWNED, state.ownedCapsuleIds);
      render();
      return;
    }

    if (target.id === 'reset-capsule-btn') {
      state.ownedCapsuleIds = getDefaultOwnedIds();
      safeSaveJSON(STORAGE_KEYS.CAPSULE_OWNED, state.ownedCapsuleIds);
      render();
      return;
    }

    // Archives City Filter
    var archiveCityBtn = target.closest('[data-archive-city]');
    if (archiveCityBtn) {
      state.archiveCity = archiveCityBtn.getAttribute('data-archive-city');
      render();
      return;
    }

    // Style DNA Quiz Actions
    var quizOptBtn = target.closest('[data-quiz-answer]');
    if (quizOptBtn) {
      var currentQ = DATA.STYLE_DNA_QUESTIONS[state.quizStep];
      if (currentQ) {
        state.quizAnswers[currentQ.id] = quizOptBtn.getAttribute('data-quiz-answer');
        if (state.quizStep < DATA.STYLE_DNA_QUESTIONS.length - 1) {
          state.quizStep += 1;
        } else {
          var dnaId = computeStyleDnaResult(state.quizAnswers);
          state.savedStyleDnaId = dnaId;
          safeSaveJSON(STORAGE_KEYS.STYLE_DNA, dnaId);
        }
        render();
      }
      return;
    }

    if (target.id === 'quiz-prev-btn') {
      if (state.quizStep > 0) {
        state.quizStep -= 1;
        render();
      }
      return;
    }

    if (target.id === 'retake-dna-btn') {
      state.savedStyleDnaId = null;
      state.quizStep = 0;
      state.quizAnswers = {};
      safeSaveJSON(STORAGE_KEYS.STYLE_DNA, null);
      render();
      return;
    }

    // Fitting Room Interactions
    var stageBackdropBtn = target.closest('[data-stage-backdrop]');
    if (stageBackdropBtn) {
      state.stageBackdrop = stageBackdropBtn.getAttribute('data-stage-backdrop');
      render();
      return;
    }

    var fitZoomBtn = target.closest('[data-fit-zoom]');
    if (fitZoomBtn) {
      state.fittingZoom = fitZoomBtn.getAttribute('data-fit-zoom') || 'full';
      render();
      return;
    }

    var loadPresetBtn = target.closest('[data-load-preset]');
    if (loadPresetBtn) {
      loadPresetById(loadPresetBtn.getAttribute('data-load-preset'));
      state.animateFittingPhoto = true;
      render();
      return;
    }

    if (target.id === 'curate-look-btn') {
      var archetype = state.savedStyleDnaId ? DATA.STYLE_ARCHETYPES[state.savedStyleDnaId] : null;
      if (archetype) {
        loadPresetById(archetype.fittingPresetId);
      } else {
        var randIndex = Math.floor(Math.random() * DATA.OUTFIT_PRESETS.length);
        loadPresetById(DATA.OUTFIT_PRESETS[randIndex].id);
      }
      state.animateFittingPhoto = true;
      render();
      return;
    }

    if (target.id === 'surprise-look-btn') {
      var pickFromCat = function (cat) {
        var pool = [];
        for (var q = 0; q < DATA.FITTING_WARDROBE.length; q += 1) {
          if (DATA.FITTING_WARDROBE[q].category === cat) {
            pool.push(DATA.FITTING_WARDROBE[q]);
          }
        }
        return pool[Math.floor(Math.random() * pool.length)];
      };
      var randColor = function () {
        return DATA.GARMENT_COLORS[Math.floor(Math.random() * DATA.GARMENT_COLORS.length)].id;
      };
      var randFinish = function () {
        return DATA.GARMENT_FINISHES[Math.floor(Math.random() * DATA.GARMENT_FINISHES.length)].id;
      };
      state.activePresetId = null;
      state.currentOutfit = {
        outerwear: { itemId: pickFromCat('outerwear').id, colorId: randColor(), finishId: randFinish() },
        top: { itemId: pickFromCat('top').id, colorId: randColor(), finishId: randFinish() },
        bottom: { itemId: pickFromCat('bottom').id, colorId: randColor(), finishId: randFinish() },
        footwear: { itemId: pickFromCat('footwear').id, colorId: randColor(), finishId: 'leather' },
        accessory: { itemId: pickFromCat('accessory').id, colorId: randColor(), finishId: randFinish() },
        tucked: Math.random() > 0.25,
      };
      state.animateFittingPhoto = true;
      render();
      return;
    }

    if (target.id === 'reset-fitting-btn') {
      loadPresetById(DATA.OUTFIT_PRESETS[0].id);
      state.animateFittingPhoto = true;
      render();
      return;
    }

    var tuckBtn = target.closest('[data-tuck-mode]');
    if (tuckBtn) {
      state.activePresetId = null;
      state.currentOutfit.tucked = tuckBtn.getAttribute('data-tuck-mode') === 'true';
      state.animateFittingPhoto = true;
      render();
      return;
    }

    if (target.id === 'toggle-fit-grid') {
      state.showFittingGrid = !state.showFittingGrid;
      render();
      return;
    }

    var fitCatBtn = target.closest('[data-fit-cat]');
    if (fitCatBtn) {
      state.fittingCategory = fitCatBtn.getAttribute('data-fit-cat');
      render();
      return;
    }

    var garmentBtn = target.closest('[data-select-garment]');
    if (garmentBtn) {
      var selectedId = garmentBtn.getAttribute('data-select-garment');
      var itemObj = getWardrobeItem(selectedId);
      if (itemObj) {
        state.activePresetId = null;
        state.currentOutfit[state.fittingCategory].itemId = itemObj.id;
        state.currentOutfit[state.fittingCategory].colorId = itemObj.defaultColorId;
        state.animateFittingPhoto = true;
        render();
      }
      return;
    }

    var colorBtn = target.closest('[data-select-color]');
    if (colorBtn && !colorBtn.disabled) {
      state.activePresetId = null;
      state.currentOutfit[state.fittingCategory].colorId = colorBtn.getAttribute('data-select-color');
      state.animateFittingPhoto = true;
      render();
      return;
    }

    var finishBtn = target.closest('[data-select-finish]');
    if (finishBtn && !finishBtn.disabled) {
      state.activePresetId = null;
      state.currentOutfit[state.fittingCategory].finishId = finishBtn.getAttribute('data-select-finish');
      state.animateFittingPhoto = true;
      render();
      return;
    }

    var loadSavedBtn = target.closest('[data-load-saved]');
    if (loadSavedBtn) {
      var savedId = loadSavedBtn.getAttribute('data-load-saved');
      var foundSaved = findById(state.savedLookbook, savedId);
      if (foundSaved) {
        state.activePresetId = null;
        state.currentOutfit = cloneOutfit(foundSaved.outfit);
        state.animateFittingPhoto = true;
        render();
      }
      return;
    }

    var deleteSavedBtn = target.closest('[data-delete-saved]');
    if (deleteSavedBtn) {
      var delId = deleteSavedBtn.getAttribute('data-delete-saved');
      var nextList = [];
      for (var d = 0; d < state.savedLookbook.length; d += 1) {
        if (state.savedLookbook[d].id !== delId) {
          nextList.push(state.savedLookbook[d]);
        }
      }
      state.savedLookbook = nextList;
      safeSaveJSON(STORAGE_KEYS.SAVED_LOOKBOOK, state.savedLookbook);
      render();
      return;
    }

    // Close mobile drawer when clicking any drawer link
    if (target.closest('.mobile-nav-link') || target.closest('.mobile-cta')) {
      closeMobileDrawer();
    }
  });

  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'look-title-input') {
      state.lookTitle = ev.target.value;
    }
  });

  document.addEventListener('submit', function (ev) {
    if (ev.target && ev.target.id === 'save-look-form') {
      ev.preventDefault();
      var analysis = DATA.analyzeOutfitProportion(state.currentOutfit);
      var trimmed = (state.lookTitle || '').trim();
      var title = trimmed || 'Atelier Ensemble #' + (state.savedLookbook.length + 1);
      var newEntry = {
        id: 'look-' + Date.now(),
        title: title,
        ratioLabel: analysis.ratioLabel,
        outfit: cloneOutfit(state.currentOutfit),
      };
      state.savedLookbook.unshift(newEntry);
      state.lookTitle = '';
      safeSaveJSON(STORAGE_KEYS.SAVED_LOOKBOOK, state.savedLookbook);
      render();
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      if (state.activeArticleId || state.activeMaisonId) {
        closeModalGracefully();
      }
      closeMobileDrawer();
    }
  });

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', function () {
      var nextHidden = !mobileDrawer.hidden;
      mobileDrawer.hidden = nextHidden;
      mobileMenuBtn.setAttribute('aria-expanded', nextHidden ? 'false' : 'true');
    });
  }

  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }

  window.addEventListener('hashchange', handleRouteChange);
  handleRouteChange();
})();
