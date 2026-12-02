/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(function () {
  'use strict';

  var stage = document.querySelector('[data-animated-logo-stage]');
  if (!stage) return;

  var tiltEl = stage.querySelector('[data-logo-tilt]');
  var spotlightEl = stage.querySelector('[data-logo-spotlight]');
  var svgEl = stage.querySelector('[data-minomeet-logo]');
  var barsLayer = svgEl ? svgEl.querySelector('.logo-layer-bars') : null;
  if (!tiltEl || !svgEl) return;

  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Trigger entrance assembly animation immediately on load (or instantly if reduced motion).
  if (reducedMotion) {
    stage.classList.add('is-assembled');
    return;
  }

  var enterTimer = window.setTimeout(function () {
    stage.classList.add('is-assembled');
  }, 60);

  if (!finePointer) {
    // Touch/mobile devices get the clean CSS assembly + simplified idle pulse without cursor tracking.
    return;
  }

  var targetX = 0;
  var targetY = 0;
  var currentX = 0;
  var currentY = 0;
  var spotX = 50;
  var spotY = 50;
  var currentSpotX = 50;
  var currentSpotY = 50;
  var isHovering = false;
  var isInView = true;
  var rafId = 0;

  var MAX_TILT = 11; // degrees
  var MAX_SHIFT = 7; // px parallax for inner bars
  var SPRING = 0.06;

  function applyTransform() {
    var rx = (-currentY * MAX_TILT).toFixed(3);
    var ry = (currentX * MAX_TILT).toFixed(3);
    var tz = isHovering ? '10px' : '0px';
    tiltEl.style.transform =
      'perspective(900px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateZ(' + tz + ')';

    if (barsLayer) {
      var bx = (currentX * MAX_SHIFT).toFixed(2);
      var by = (currentY * MAX_SHIFT).toFixed(2);
      barsLayer.style.transform = 'translate3d(' + bx + 'px, ' + by + 'px, 0)';
    }

    if (spotlightEl) {
      spotlightEl.style.background =
        'radial-gradient(240px circle at ' +
        currentSpotX.toFixed(1) + '% ' +
        currentSpotY.toFixed(1) + '%, rgba(96, 165, 250, 0.28), transparent 72%)';
    }
  }

  function tick() {
    rafId = 0;
    if (!isInView) return;

    currentX += (targetX - currentX) * SPRING;
    currentY += (targetY - currentY) * SPRING;
    currentSpotX += (spotX - currentSpotX) * SPRING;
    currentSpotY += (spotY - currentSpotY) * SPRING;

    applyTransform();

    var settled =
      Math.abs(targetX - currentX) < 0.002 &&
      Math.abs(targetY - currentY) < 0.002 &&
      Math.abs(spotX - currentSpotX) < 0.1 &&
      Math.abs(spotY - currentSpotY) < 0.1;

    if (!settled || isHovering) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      currentX = targetX;
      currentY = targetY;
      currentSpotX = spotX;
      currentSpotY = spotY;
      applyTransform();
    }
  }

  function schedule() {
    if (!rafId && isInView) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function onPointerMove(e) {
    if (!isInView) return;
    var rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    var ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    targetX = Math.max(-1, Math.min(1, nx));
    targetY = Math.max(-1, Math.min(1, ny));
    spotX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    spotY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    if (!isHovering) {
      isHovering = true;
      stage.classList.add('is-hovered');
    }
    schedule();
  }

  function onPointerLeave() {
    isHovering = false;
    stage.classList.remove('is-hovered');
    targetX = 0;
    targetY = 0;
    spotX = 50;
    spotY = 50;
    schedule();
  }

  stage.addEventListener('pointermove', onPointerMove, { passive: true });
  stage.addEventListener('pointerleave', onPointerLeave, { passive: true });
  window.addEventListener('blur', onPointerLeave);

  var observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        isInView = entry.isIntersecting;
        stage.classList.toggle('is-offscreen', !isInView);
        if (!isInView && rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      });
    }, { threshold: 0.05 });
    observer.observe(stage);
  }

  function cleanup() {
    window.clearTimeout(enterTimer);
    if (rafId) window.cancelAnimationFrame(rafId);
    stage.removeEventListener('pointermove', onPointerMove);
    stage.removeEventListener('pointerleave', onPointerLeave);
    window.removeEventListener('blur', onPointerLeave);
    if (observer) observer.disconnect();
  }

  window.addEventListener('pagehide', cleanup, { once: true });
})();
