/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(function () {
  'use strict';
  var root = document.documentElement;
  var theme = 'light';
  try {
    var saved = localStorage.getItem('minomeet-theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch (error) {}
  root.setAttribute('data-theme', theme);
  root.classList.add('script-ready');
  window.setTimeout(function () {
    if (!window.__siteReady) root.classList.remove('script-ready', 'motion-ready');
  }, 4000);
})();
