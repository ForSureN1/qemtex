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
})();
