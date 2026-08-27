(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Overlay header scroll state ---- */
  var siteHeader = document.getElementById('siteHeader');
  if (siteHeader && siteHeader.classList.contains('site-header--overlay')) {
    var setScrolled = function () {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    setScrolled();
    window.addEventListener('scroll', setScrolled, { passive: true });
  }

  /* ---- Mobile nav toggle ---- */
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  var revealEls = document.querySelectorAll('.reveal');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---- Signature swatch strip ---- */
  var swatchVars = ['--sw-1', '--sw-2', '--sw-3', '--sw-4', '--sw-5', '--sw-6', '--sw-7', '--sw-8', '--sw-9', '--sw-10', '--sw-11', '--sw-12'];

  function buildSwatchStrip(container, count) {
    if (!container) return;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var chip = document.createElement('span');
      chip.className = 'swatch-strip__chip';
      chip.style.background = 'var(' + swatchVars[i % swatchVars.length] + ')';
      frag.appendChild(chip);
    }
    container.appendChild(frag);
  }

  buildSwatchStrip(document.getElementById('heroSwatches'), 12);
  buildSwatchStrip(document.getElementById('colourStrip'), 24);
  buildSwatchStrip(document.getElementById('servicesSwatch'), 16);

  var finalStrip = document.getElementById('finalStrip');
  if (finalStrip) {
    swatchVars.forEach(function (v) {
      var span = document.createElement('span');
      span.style.background = 'var(' + v + ')';
      finalStrip.appendChild(span);
    });
  }

  /* ---- Count-up stats ---- */
  var counters = document.querySelectorAll('[data-count-to]');
  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count-to'), 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (prefersReducedMotion) {
      el.textContent = target + suffix;
      return;
    }
    var duration = 1200;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var progress = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  if (counters.length && 'IntersectionObserver' in window) {
    var countIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          countIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { countIo.observe(el); });
  } else {
    counters.forEach(function (el) { animateCount(el); });
  }

  /* ---- Industries carousel ---- */
  var indCarousel = document.getElementById('indCarousel');
  if (indCarousel) {
    var indTrack = document.getElementById('indTrack');
    var indCards = Array.prototype.slice.call(indTrack.querySelectorAll('.ind-card'));
    var indPrev = document.getElementById('indPrev');
    var indNext = document.getElementById('indNext');
    var indCount = indCards.length;
    var indActive = Math.floor(indCount / 2);
    var indTimer = null;

    function indStep() {
      var w = indCarousel.clientWidth;
      if (w < 560) return 118;
      if (w < 900) return 155;
      return 210;
    }

    function indRender() {
      var s = indStep();
      indCards.forEach(function (card, i) {
        var delta = i - indActive;
        if (delta > indCount / 2) delta -= indCount;
        if (delta < -indCount / 2) delta += indCount;
        var dist = Math.abs(delta);
        var scale = Math.max(0.52, 1 - dist * 0.2);
        var opacity = dist > 3 ? 0 : Math.max(0.3, 1 - dist * 0.3);
        card.style.transform = 'translate(-50%, -50%) translateX(' + (delta * s) + 'px) scale(' + scale + ')';
        card.style.opacity = String(opacity);
        card.style.zIndex = String(100 - dist);
        card.style.pointerEvents = dist > 3 ? 'none' : 'auto';
        card.classList.toggle('ind-card--active', i === indActive);
        card.setAttribute('aria-current', i === indActive ? 'true' : 'false');
      });
    }

    function indGoTo(i) {
      indActive = ((i % indCount) + indCount) % indCount;
      indRender();
    }

    function indStopAuto() { if (indTimer) { clearInterval(indTimer); indTimer = null; } }
    function indStartAuto() {
      if (prefersReducedMotion) return;
      indStopAuto();
      indTimer = setInterval(function () { indGoTo(indActive + 1); }, 4200);
    }
    function indResetAuto() { indStopAuto(); indStartAuto(); }

    indPrev.addEventListener('click', function () { indGoTo(indActive - 1); indResetAuto(); });
    indNext.addEventListener('click', function () { indGoTo(indActive + 1); indResetAuto(); });
    indCards.forEach(function (card, i) {
      card.addEventListener('click', function () { indGoTo(i); indResetAuto(); });
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          indGoTo(i);
          indResetAuto();
        }
      });
    });
    indCarousel.addEventListener('mouseenter', indStopAuto);
    indCarousel.addEventListener('mouseleave', indStartAuto);

    var indResizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(indResizeTimer);
      indResizeTimer = setTimeout(indRender, 100);
    });

    indRender();
    indStartAuto();
  }

  /* ---- Shared product card builder (finder grid + related products) ---- */
  function buildProductCard(p, index) {
    var card = document.createElement('article');
    card.className = 'finder-card';
    card.dataset.color = p.color;
    card.dataset.gloss = p.gloss;
    card.dataset.finish = p.finish;
    card.dataset.type = p.type;
    card.dataset.functional = (p.functional || []).join(' ');
    card.dataset.tgic = p.tgic || '';
    card.dataset.name = p.name;
    card.dataset.code = p.code;
    card.dataset.order = index;
    var detailHref = 'product-detail.html?code=' + encodeURIComponent(p.code);
    card.innerHTML =
      '<div class="finder-card__swatch" style="background:' + p.swatch + ';"><span class="finder-card__chem">' + p.chem + '</span></div>' +
      '<div class="finder-card__body">' +
        '<span class="finder-card__code">' + p.code + '</span>' +
        '<h3 class="finder-card__name">' + p.name + '</h3>' +
        '<div class="finder-card__meta"><span class="finder-card__tag">' + p.glossLabel + '</span><span class="finder-card__tag">' + p.finishLabel + '</span></div>' +
        '<div class="finder-card__actions">' +
          '<a href="' + detailHref + '" class="btn btn--ghost btn--sm">View</a>' +
          '<a href="contact.html?intent=sample&amp;product=' + encodeURIComponent(p.code) + '" class="btn btn--primary btn--sm">Sample</a>' +
        '</div>' +
      '</div>';
    card.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      window.location.href = detailHref;
    });
    return card;
  }

  /* ---- Find Products — filter sidebar + grid ---- */
  var finderGrid = document.getElementById('finderGrid');
  if (finderGrid && window.QEMTEX_PRODUCTS) {
    window.QEMTEX_PRODUCTS.forEach(function (p, i) {
      finderGrid.appendChild(buildProductCard(p, i));
    });
  }
  if (finderGrid) {
    var finderCards = Array.prototype.slice.call(finderGrid.querySelectorAll('.finder-card'));

    var finderChecks = Array.prototype.slice.call(document.querySelectorAll('.finder-sidebar input[type="checkbox"]'));
    var finderCount = document.getElementById('finderCount');
    var finderEmpty = document.getElementById('finderEmpty');
    var finderChips = document.getElementById('finderChips');

    /* Static per-option counts, computed once against the full catalogue */
    finderChecks.forEach(function (cb) {
      var group = cb.getAttribute('data-group');
      var value = cb.value;
      var n = finderCards.filter(function (card) {
        if (group === 'functional') {
          return (card.dataset.functional || '').split(' ').indexOf(value) !== -1;
        }
        return card.dataset[group] === value;
      }).length;
      var countEl = cb.closest('.filter-check').querySelector('.filter-check__count');
      if (countEl) countEl.textContent = n;
    });

    function renderChips() {
      var checked = finderChecks.filter(function (cb) { return cb.checked; });
      finderChips.innerHTML = '';
      finderChips.hidden = checked.length === 0;
      checked.forEach(function (cb) {
        var chip = document.createElement('span');
        chip.className = 'finder-chip';
        var label = document.createElement('span');
        label.textContent = cb.getAttribute('data-label');
        chip.appendChild(label);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', 'Remove ' + cb.getAttribute('data-label') + ' filter');
        btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
        btn.addEventListener('click', function () { cb.checked = false; applyFinderFilters(); });
        chip.appendChild(btn);
        finderChips.appendChild(chip);
      });
    }

    function applyFinderFilters() {
      var groups = {};
      finderChecks.forEach(function (cb) {
        if (!cb.checked) return;
        var group = cb.getAttribute('data-group');
        (groups[group] = groups[group] || []).push(cb.value);
      });

      var visible = 0;
      finderCards.forEach(function (card) {
        var match = Object.keys(groups).every(function (g) {
          var vals = groups[g];
          if (g === 'functional') {
            var cardVals = (card.dataset.functional || '').split(' ');
            return vals.some(function (v) { return cardVals.indexOf(v) !== -1; });
          }
          return vals.indexOf(card.dataset[g]) !== -1;
        });
        card.hidden = !match;
        if (match) visible++;
      });

      if (finderCount) finderCount.textContent = visible;
      if (finderEmpty) finderEmpty.classList.toggle('is-visible', visible === 0);
      renderChips();
    }

    finderChecks.forEach(function (cb) { cb.addEventListener('change', applyFinderFilters); });

    /* Pre-apply filters passed in the URL, e.g. find-products.html?type=epoxy or ?functional=super-durable */
    var finderUrlParams = new URLSearchParams(window.location.search);
    var finderParamGroups = ['color', 'gloss', 'finish', 'type', 'functional', 'tgic'];
    var finderHasUrlFilters = false;
    finderParamGroups.forEach(function (group) {
      var raw = finderUrlParams.get(group);
      if (!raw) return;
      raw.split(',').forEach(function (value) {
        var match = finderChecks.filter(function (cb) {
          return cb.getAttribute('data-group') === group && cb.value === value.trim();
        })[0];
        if (match) {
          match.checked = true;
          finderHasUrlFilters = true;
        }
      });
    });
    if (finderHasUrlFilters) applyFinderFilters();

    var finderClearAll = document.getElementById('finderClearAll');
    if (finderClearAll) {
      finderClearAll.addEventListener('click', function () {
        finderChecks.forEach(function (cb) { cb.checked = false; });
        applyFinderFilters();
      });
    }

    /* Collapsible filter groups */
    document.querySelectorAll('.filter-group__title').forEach(function (btn) {
      btn.addEventListener('click', function () {
        btn.closest('.filter-group').classList.toggle('is-collapsed');
      });
    });

    /* Sort */
    var finderSort = document.getElementById('finderSort');
    if (finderSort) {
      finderSort.addEventListener('change', function () {
        var val = finderSort.value;
        var arr = finderCards.slice();
        if (val === 'name-asc') {
          arr.sort(function (a, b) { return a.dataset.name.localeCompare(b.dataset.name); });
        } else if (val === 'name-desc') {
          arr.sort(function (a, b) { return b.dataset.name.localeCompare(a.dataset.name); });
        } else {
          arr.sort(function (a, b) { return a.dataset.order - b.dataset.order; });
        }
        arr.forEach(function (card) { finderGrid.appendChild(card); });
      });
    }

    /* Mobile filter drawer */
    var finderSidebar = document.getElementById('finderSidebar');
    var finderScrim = document.getElementById('finderScrim');
    var finderToggle = document.getElementById('finderFilterToggle');
    var finderClose = document.getElementById('finderSidebarClose');
    function openFinderSidebar() {
      finderSidebar.classList.add('is-open');
      finderScrim.classList.add('is-open');
    }
    function closeFinderSidebar() {
      finderSidebar.classList.remove('is-open');
      finderScrim.classList.remove('is-open');
    }
    if (finderToggle) finderToggle.addEventListener('click', openFinderSidebar);
    if (finderClose) finderClose.addEventListener('click', closeFinderSidebar);
    if (finderScrim) finderScrim.addEventListener('click', closeFinderSidebar);
  }

  /* ---- Product detail page ---- */
  var productDetail = document.getElementById('productDetail');
  if (productDetail && window.QEMTEX_PRODUCTS) {
    var pdParams = new URLSearchParams(window.location.search);
    var pdCodeParam = pdParams.get('code');
    var product = window.QEMTEX_FIND_PRODUCT ? window.QEMTEX_FIND_PRODUCT(pdCodeParam) : null;
    var pdNotFound = document.getElementById('pdNotFound');

    if (!product) {
      document.title = 'Product Not Found — Qemtex Powder Coatings';
      if (pdNotFound) pdNotFound.hidden = false;
    } else {
      document.title = product.name + ' — Qemtex Powder Coatings';

      var pdBreadcrumbName = document.getElementById('pdBreadcrumbName');
      if (pdBreadcrumbName) pdBreadcrumbName.textContent = product.name;

      document.getElementById('pdSwatch').style.background = product.swatch;
      document.getElementById('pdCode').textContent = product.code;
      document.getElementById('pdName').textContent = product.name;
      document.getElementById('pdDesc').textContent = product.description;

      var tagValues = [product.chemName, product.glossLabel, product.finishLabel]
        .concat(product.functionalLabels || [])
        .concat(product.tgicLabel ? [product.tgicLabel] : [])
        .filter(Boolean);
      document.getElementById('pdTags').innerHTML = tagValues.map(function (t) {
        return '<span class="finder-card__tag">' + t + '</span>';
      }).join('');

      document.getElementById('pdFeatures').innerHTML = (product.features || []).map(function (f) {
        return '<li><svg width="16" height="16" aria-hidden="true"><use href="#icon-check"/></svg><span>' + f + '</span></li>';
      }).join('');

      var pdSampleLink = document.getElementById('pdSampleLink');
      var pdQuoteLink = document.getElementById('pdQuoteLink');
      if (pdSampleLink) pdSampleLink.href = 'contact.html?intent=sample&product=' + encodeURIComponent(product.code);
      if (pdQuoteLink) pdQuoteLink.href = 'contact.html?intent=quote&product=' + encodeURIComponent(product.code);

      var glossRange = window.QEMTEX_GLOSS_RANGE ? window.QEMTEX_GLOSS_RANGE(product.gloss) : '';
      var specRows = [
        ['Chemistry', product.chemName],
        ['Gloss Level', product.glossLabel + (glossRange ? ' (' + glossRange + ')' : '')],
        ['Finish', product.finishLabel],
        ['TGIC Content', product.tgicLabel || 'Not applicable'],
        ['Packaging', '20 kg / 25 kg box, minimum order one box']
      ];
      document.getElementById('pdSpecTable').innerHTML = specRows.map(function (row) {
        return '<tr><th>' + row[0] + '</th><td>' + row[1] + '</td></tr>';
      }).join('');

      var docNames = ['Safety Data Sheet', 'Application Guide', 'Technical Data Sheet'];
      document.getElementById('pdDocuments').innerHTML = docNames.map(function (d) {
        return '<li class="doc-item"><span class="doc-item__label">' + d + '</span>' +
          '<a class="doc-item__link" href="contact.html?intent=quote&doc=' + encodeURIComponent(d) + '&product=' + encodeURIComponent(product.code) + '">Request via email</a></li>';
      }).join('');

      var pdChemLink = document.getElementById('pdChemLink');
      if (pdChemLink) { pdChemLink.href = product.link; pdChemLink.textContent = product.linkLabel; }

      productDetail.hidden = false;

      var related = window.QEMTEX_PRODUCTS.filter(function (p) {
        return p.code !== product.code && p.type === product.type;
      }).slice(0, 4);
      if (!related.length) {
        related = window.QEMTEX_PRODUCTS.filter(function (p) { return p.code !== product.code; }).slice(0, 4);
      }
      var pdRelatedWrap = document.getElementById('pdRelatedWrap');
      var pdRelated = document.getElementById('pdRelated');
      if (related.length && pdRelated) {
        related.forEach(function (p, i) { pdRelated.appendChild(buildProductCard(p, i)); });
        pdRelatedWrap.hidden = false;
      }
    }
  }

  /* ---- Colour orbit — radial picker with live preview + 3D coated Q ---- */
  var colorOrbit = document.getElementById('colorOrbit');
  if (colorOrbit) {
    var orbitDots = Array.prototype.slice.call(colorOrbit.querySelectorAll('.orbit-dot'));
    var previewSwatch = document.getElementById('previewSwatch');
    var previewName = document.getElementById('previewName');
    var previewHint = document.getElementById('previewHint');
    var previewCta = document.getElementById('previewCta');

    var qHub = document.getElementById('qHub');
    var qModel = document.getElementById('qModel');
    var qColorTimer = null;
    var qSprayTimer = null;
    var qActiveFamily = null;
    var qModelReady = false;
    var qPendingColor = null;

    function hexToRgba(hex) {
      hex = hex.replace('#', '');
      if (hex.length === 3) hex = hex.split('').map(function (c) { return c + c; }).join('');
      return [
        parseInt(hex.substring(0, 2), 16) / 255,
        parseInt(hex.substring(2, 4), 16) / 255,
        parseInt(hex.substring(4, 6), 16) / 255,
        1
      ];
    }

    function recolorModel(hex) {
      if (!qModel || !qModel.model) return;
      var rgba = hexToRgba(hex);
      qModel.model.materials.forEach(function (mat) {
        if (mat.pbrMetallicRoughness) mat.pbrMetallicRoughness.setBaseColorFactor(rgba);
      });
    }

    if (qModel) {
      qModel.addEventListener('load', function () {
        qModelReady = true;
        if (qPendingColor) {
          recolorModel(qPendingColor);
          qPendingColor = null;
        }
      });
    }

    function spawnSprayParticles(hex) {
      for (var i = 0; i < 16; i++) {
        (function () {
          var p = document.createElement('span');
          p.className = 'spray-particle';
          var sx = 34 + (Math.random() * 16 - 8);
          var sy = 26 + (Math.random() * 16 - 8);
          p.style.setProperty('--sx', sx + 'px');
          p.style.setProperty('--sy', sy + 'px');
          p.style.background = hex;
          p.style.animationDelay = Math.round(Math.random() * 200) + 'ms';
          qHub.appendChild(p);
          p.addEventListener('animationend', function () { p.remove(); });
        })();
      }
    }

    function coatQ(hex, family, name) {
      if (!qHub || !qModel) return;
      clearTimeout(qColorTimer);
      clearTimeout(qSprayTimer);

      qActiveFamily = family;
      qHub.classList.add('is-spraying');
      spawnSprayParticles(hex);

      qColorTimer = setTimeout(function () {
        if (qModelReady) recolorModel(hex); else qPendingColor = hex;
        qHub.classList.add('is-coated');
        qHub.setAttribute('tabindex', '0');
        qHub.setAttribute('role', 'button');
        qHub.setAttribute('aria-label', 'Q coated in ' + name + ' — click to search matching products');
      }, 260);

      qSprayTimer = setTimeout(function () {
        qHub.classList.remove('is-spraying');
      }, 900);
    }

    function goToQFamily() {
      if (qActiveFamily) window.location.href = 'find-products.html?color=' + encodeURIComponent(qActiveFamily);
    }

    if (qHub) {
      qHub.addEventListener('click', function () {
        if (qHub.classList.contains('is-coated')) goToQFamily();
      });
      qHub.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && qHub.classList.contains('is-coated')) {
          e.preventDefault();
          goToQFamily();
        }
      });
    }

    orbitDots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        orbitDots.forEach(function (d) { d.classList.remove('is-active'); });
        dot.classList.add('is-active');
        var name = dot.getAttribute('data-name');
        var family = dot.getAttribute('data-family');
        var hex = dot.getAttribute('data-hex') || dot.style.background;
        if (previewSwatch) previewSwatch.style.background = dot.style.background;
        if (previewName) previewName.textContent = name;
        if (previewHint) previewHint.textContent = 'Every ' + name.toLowerCase() + ' shade we produce is available as a powder coating — see the full range.';
        if (previewCta) {
          previewCta.href = 'find-products.html?color=' + encodeURIComponent(family);
          previewCta.hidden = false;
        }
        coatQ(hex, family, name);
      });
    });
  }

  /* ---- Downloads page — category filter + search ---- */
  var downloadsList = document.getElementById('downloadsList');
  if (downloadsList && window.QEMTEX_DOCUMENTS) {
    var dlCategoryFilter = document.getElementById('dlCategoryFilter');
    var dlCategories = window.QEMTEX_DOC_CATEGORIES || [];
    var dlCategoryLabel = {};
    dlCategories.forEach(function (c) { dlCategoryLabel[c.key] = c.label; });

    if (dlCategoryFilter) {
      var allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = 'family-filter__btn';
      allBtn.setAttribute('data-category', 'all');
      allBtn.setAttribute('aria-pressed', 'true');
      allBtn.textContent = 'All';
      dlCategoryFilter.appendChild(allBtn);

      dlCategories.forEach(function (c) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'family-filter__btn';
        btn.setAttribute('data-category', c.key);
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = c.label;
        dlCategoryFilter.appendChild(btn);
      });
    }

    window.QEMTEX_DOCUMENTS.forEach(function (doc) {
      var li = document.createElement('li');
      li.className = 'doc-item';
      li.dataset.category = doc.category;
      li.dataset.name = doc.name.toLowerCase();
      li.innerHTML =
        '<div class="doc-item__main">' +
          '<span class="doc-item__icon"><svg width="18" height="18" aria-hidden="true"><use href="#icon-file"/></svg></span>' +
          '<span class="doc-item__text"><span class="doc-item__label">' + doc.name + '</span>' +
          '<span class="doc-item__meta">' + (dlCategoryLabel[doc.category] || '') + ' &middot; PDF</span></span>' +
        '</div>' +
        '<a class="doc-item__link" href="contact.html?intent=quote&amp;doc=' + encodeURIComponent(doc.name) + '">Request via email</a>';
      downloadsList.appendChild(li);
    });

    var dlRows = Array.prototype.slice.call(downloadsList.querySelectorAll('.doc-item'));
    var dlCount = document.getElementById('dlCount');
    var dlEmpty = document.getElementById('dlEmpty');
    var dlSearch = document.getElementById('dlSearch');
    var dlActiveCategory = 'all';

    function applyDownloadsFilter() {
      var term = (dlSearch && dlSearch.value || '').trim().toLowerCase();
      var visible = 0;
      dlRows.forEach(function (row) {
        var matchCategory = dlActiveCategory === 'all' || row.dataset.category === dlActiveCategory;
        var matchTerm = !term || row.dataset.name.indexOf(term) !== -1;
        var show = matchCategory && matchTerm;
        row.hidden = !show;
        if (show) visible++;
      });
      if (dlCount) dlCount.textContent = visible;
      if (dlEmpty) dlEmpty.classList.toggle('is-visible', visible === 0);
    }

    if (dlCategoryFilter) {
      dlCategoryFilter.addEventListener('click', function (e) {
        var btn = e.target.closest('.family-filter__btn');
        if (!btn) return;
        Array.prototype.slice.call(dlCategoryFilter.querySelectorAll('.family-filter__btn')).forEach(function (b) {
          b.setAttribute('aria-pressed', 'false');
        });
        btn.setAttribute('aria-pressed', 'true');
        dlActiveCategory = btn.getAttribute('data-category');
        applyDownloadsFilter();
      });
    }
    if (dlSearch) dlSearch.addEventListener('input', applyDownloadsFilter);

    applyDownloadsFilter();
  }

  /* ---- Contact page — prefill from query params + mock submit ---- */
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    var cfSubject = document.getElementById('cfSubject');
    var cfMessage = document.getElementById('cfMessage');
    var cfParams = new URLSearchParams(window.location.search);
    var cfIntent = cfParams.get('intent');
    var cfProduct = cfParams.get('product');
    var cfDoc = cfParams.get('doc');
    var cfMessageLines = [];

    if (cfDoc) {
      cfSubject.value = 'document';
      cfMessageLines.push('I would like to request: ' + cfDoc);
    } else if (cfIntent === 'sample') {
      cfSubject.value = 'sample';
    } else if (cfIntent === 'quote') {
      cfSubject.value = 'quote';
    }
    if (cfProduct) cfMessageLines.push('Product reference: ' + cfProduct);
    if (cfMessageLines.length) cfMessage.value = cfMessageLines.join('\n');

    var formSuccess = document.getElementById('formSuccess');
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      contactForm.hidden = true;
      if (formSuccess) formSuccess.classList.add('is-visible');
    });
  }
})();
